
import { CreateRentalDTO, ICarRepository, IRentalRepository, Rental } from '../../types';
import { RentalEntity } from '../../domain/entities/Rental';

export class CreateRentalUseCase {
  constructor(
    private carRepository: ICarRepository,
    private rentalRepository: IRentalRepository,
    private onLog?: (log: any) => void
  ) {}

  private log(layer: 'Domínio' | 'Aplicação' | 'Infraestrutura', message: string, type: 'info' | 'success' | 'error' = 'info') {
    this.onLog?.({
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      layer,
      message,
      type
    });
  }

  async execute({ userId, carId, expectedReturnDate }: CreateRentalDTO): Promise<Rental> {
    this.log('Aplicação', `Iniciando solicitação de aluguel para Usuário: ${userId} e Carro: ${carId}`);

    
    const car = await this.carRepository.findById(carId);
    if (!car) {
      this.log('Aplicação', 'Veículo não encontrado', 'error');
      throw new Error("O veículo selecionado não existe!");
    }

    const carUnavailable = await this.rentalRepository.findOpenByCar(carId);
    if (carUnavailable) {
      this.log('Domínio', 'Falha na Validação: Veículo já possui um aluguel em aberto', 'error');
      throw new Error("Este veículo já está alugado!");
    }

    
    const userHasOpenRental = await this.rentalRepository.findOpenByUser(userId);
    if (userHasOpenRental) {
      this.log('Domínio', 'Falha na Validação: Usuário já possui um aluguel em aberto', 'error');
      throw new Error("Já existe um aluguel em andamento para este usuário!");
    }

    
    const startDate = new Date();
    const isDurationValid = RentalEntity.validateDuration(startDate, expectedReturnDate);
    
    if (!isDurationValid) {
      this.log('Domínio', 'Falha na Validação: Duração do aluguel deve ser de no mínimo 24 horas', 'error');
      throw new Error("Horário de retorno inválido! A duração mínima é de 24 horas.");
    }

    this.log('Domínio', 'Todas as regras de negócio validadas com sucesso', 'success');

    
    const rental = new RentalEntity({
      carId,
      userId,
      expectedReturnDate,
    });

    const createdRental = await this.rentalRepository.create(rental);
    this.log('Infraestrutura', 'Aluguel persistido no repositório', 'info');

    
    await this.carRepository.updateAvailability(carId, false);
    this.log('Infraestrutura', 'Disponibilidade do veículo atualizada para indisponível', 'info');

    this.log('Aplicação', 'Aluguel criado com sucesso', 'success');
    return createdRental;
  }
}


import { InMemoryCarRepository, InMemoryRentalRepository } from '../repositories/InMemoryRepositories';
import { CreateRentalUseCase } from '../../application/useCases/CreateRentalUseCase';

export class Container {
  private static instance: Container;
  
  public carRepo = new InMemoryCarRepository();
  public rentalRepo = new InMemoryRentalRepository();
  
  private constructor() {}

  static getInstance(): Container {
    if (!Container.instance) {
      Container.instance = new Container();
    }
    return Container.instance;
  }

  getCreateRentalUseCase(onLog?: (log: any) => void): CreateRentalUseCase {
    return new CreateRentalUseCase(this.carRepo, this.rentalRepo, onLog);
  }
}



export interface Car {
  id: string;
  name: string;
  description: string;
  dailyRate: number;
  available: boolean;
  licensePlate: string;
  category: string;
}

export interface Rental {
  id: string;
  carId: string;
  userId: string;
  startDate: Date;
  endDate?: Date;
  expectedReturnDate: Date;
  total?: number;
}

export interface ICarRepository {
  findById(id: string): Promise<Car | null>;
  listAvailable(): Promise<Car[]>;
  updateAvailability(id: string, available: boolean): Promise<void>;
  create(car: Car): Promise<void>;
}
export interface IRentalRepository {
  findOpenByCar(carId: string): Promise<Rental | null>;
  findOpenByUser(userId: string): Promise<Rental | null>;
  create(rental: Rental): Promise<Rental>;
}

export interface CreateRentalDTO {
  userId: string;
  carId: string;
  expectedReturnDate: Date;
}

export interface ArchitectureLog {
  id: string;
  timestamp: Date;
  layer: 'Domínio' | 'Aplicação' | 'Infraestrutura' | 'Adaptador';
  message: string;
  type: 'info' | 'success' | 'error';
}

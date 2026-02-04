
import { Car, ICarRepository, IRentalRepository, Rental } from '../../types';

export class InMemoryCarRepository implements ICarRepository {
  public cars: Car[] = [
    { id: '1', name: 'Tesla Model S', category: 'Elétrico', dailyRate: 150, available: true, licensePlate: 'ELC-0001', description: 'Sedan elétrico premium' },
    { id: '2', name: 'Porsche 911', category: 'Esportivo', dailyRate: 350, available: true, licensePlate: 'SPD-9110', description: 'Carro esportivo clássico de alta performance' },
    { id: '3', name: 'Range Rover', category: 'SUV', dailyRate: 200, available: true, licensePlate: 'SUV-7777', description: 'Veículo de luxo todo-terreno' },
    { id: '4', name: 'Audi RS6', category: 'Station Wagon', dailyRate: 280, available: true, licensePlate: 'AUD-0006', description: 'Wagon familiar de altíssimo desempenho' },
  ];

  async findById(id: string): Promise<Car | null> {
    return this.cars.find(car => car.id === id) || null;
  }

  async listAvailable(): Promise<Car[]> {
    return this.cars.filter(car => car.available);
  }

  async updateAvailability(id: string, available: boolean): Promise<void> {
    const index = this.cars.findIndex(car => car.id === id);
    if (index !== -1) {
      this.cars[index].available = available;
    }
  }

  async create(car: Car): Promise<void> {
    this.cars.push(car);
  }
}

export class InMemoryRentalRepository implements IRentalRepository {
  public rentals: Rental[] = [];

  async findOpenByCar(carId: string): Promise<Rental | null> {
    return this.rentals.find(r => r.carId === carId && !r.endDate) || null;
  }

  async findOpenByUser(userId: string): Promise<Rental | null> {
    return this.rentals.find(r => r.userId === userId && !r.endDate) || null;
  }

  async create(rental: Rental): Promise<Rental> {
    this.rentals.push(rental);
    return rental;
  }
}


import { Rental as IRental } from '../../types';

export class RentalEntity implements IRental {
  id: string;
  carId: string;
  userId: string;
  startDate: Date;
  endDate?: Date;
  expectedReturnDate: Date;
  total?: number;

  constructor(data: Omit<IRental, 'id' | 'startDate'>) {
    this.id = Math.random().toString(36).substr(2, 9);
    this.carId = data.carId;
    this.userId = data.userId;
    this.startDate = new Date();
    this.expectedReturnDate = data.expectedReturnDate;
    this.endDate = data.endDate;
    this.total = data.total;
  }

  static validateDuration(startDate: Date, expectedReturnDate: Date): boolean {
    const minimumDuration = 24 * 60 * 60 * 1000;
    const duration = expectedReturnDate.getTime() - startDate.getTime();
    return duration >= minimumDuration;
  }
}

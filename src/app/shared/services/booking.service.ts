import { Injectable, signal } from '@angular/core';
import { Booking } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly state = signal<Booking[]>([
    {
      id: 1,
      code: 'BK-1001',
      route: 'City A - City B',
      date: '2026-03-16',
      passengerName: 'Rahul Verma',
      status: 'Confirmed'
    },
    {
      id: 2,
      code: 'BK-1002',
      route: 'City B - City C',
      date: '2026-03-17',
      passengerName: 'Priya Singh',
      status: 'Pending'
    }
  ]);

  list(): Booking[] {
    return this.state();
  }

  get(id: number): Booking | undefined {
    return this.state().find((b) => b.id === id);
  }

  create(payload: Omit<Booking, 'id'>): void {
    const current = this.state();
    const id = current.length ? Math.max(...current.map((b) => b.id)) + 1 : 1;
    this.state.set([...current, { ...payload, id }]);
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): void {
    this.state.update((items) => items.map((b) => (b.id === id ? { ...b, ...changes } : b)));
  }

  delete(id: number): void {
    this.state.update((items) => items.filter((b) => b.id !== id));
  }
}


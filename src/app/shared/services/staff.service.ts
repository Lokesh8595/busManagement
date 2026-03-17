import { Injectable, signal } from '@angular/core';
import { Staff, Passenger } from '../models/staff.model';

@Injectable({ providedIn: 'root' })
export class StaffService {
  private readonly staffState = signal<Staff[]>([
    { id: 1, name: 'Ravi Kumar', role: 'Driver', email: 'ravi@example.com', mobile: '9876543210' },
    { id: 2, name: 'Anita Sharma', role: 'Conductor', email: 'anita@example.com', mobile: '9876501234' }
  ]);

  private readonly passengerState = signal<Passenger[]>([
    { id: 1, name: 'Rahul Verma', email: 'rahul@example.com', mobile: '9999911111' },
    { id: 2, name: 'Priya Singh', email: 'priya@example.com', mobile: '9999922222' }
  ]);

  listStaff(): Staff[] {
    return this.staffState();
  }

  getStaff(id: number): Staff | undefined {
    return this.staffState().find((s) => s.id === id);
  }

  createStaff(payload: Omit<Staff, 'id'>): void {
    const current = this.staffState();
    const id = current.length ? Math.max(...current.map((s) => s.id)) + 1 : 1;
    this.staffState.set([...current, { ...payload, id }]);
  }

  updateStaff(id: number, changes: Partial<Omit<Staff, 'id'>>): void {
    this.staffState.update((items) => items.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  }

  deleteStaff(id: number): void {
    this.staffState.update((items) => items.filter((s) => s.id !== id));
  }

  listPassengers(): Passenger[] {
    return this.passengerState();
  }

  getPassenger(id: number): Passenger | undefined {
    return this.passengerState().find((p) => p.id === id);
  }

  createPassenger(payload: Omit<Passenger, 'id'>): void {
    const current = this.passengerState();
    const id = current.length ? Math.max(...current.map((p) => p.id)) + 1 : 1;
    this.passengerState.set([...current, { ...payload, id }]);
  }

  updatePassenger(id: number, changes: Partial<Omit<Passenger, 'id'>>): void {
    this.passengerState.update((items) => items.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  }

  deletePassenger(id: number): void {
    this.passengerState.update((items) => items.filter((p) => p.id !== id));
  }
}


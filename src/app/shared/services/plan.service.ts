import { Injectable, signal } from '@angular/core';
import { Plan } from '../models/plan.model';

@Injectable({ providedIn: 'root' })
export class PlanService {
  private readonly state = signal<Plan[]>([
    { id: 1, name: 'Daily Commuter', description: 'Unlimited daily rides', price: 1999, active: true },
    { id: 2, name: 'Weekly Pass', description: '7-day bus pass', price: 799, active: true }
  ]);

  list(): Plan[] {
    return this.state();
  }

  get(id: number): Plan | undefined {
    return this.state().find((p) => p.id === id);
  }

  create(payload: Omit<Plan, 'id'>): void {
    const current = this.state();
    const id = current.length ? Math.max(...current.map((p) => p.id)) + 1 : 1;
    this.state.set([...current, { ...payload, id }]);
  }

  update(id: number, changes: Partial<Omit<Plan, 'id'>>): void {
    this.state.update((items) => items.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  }

  delete(id: number): void {
    this.state.update((items) => items.filter((p) => p.id !== id));
  }
}


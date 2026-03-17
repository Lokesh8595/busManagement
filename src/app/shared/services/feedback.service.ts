import { Injectable, signal } from '@angular/core';
import { Feedback } from '../models/feedback.model';

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private readonly state = signal<Feedback[]>([
    {
      id: 1,
      passengerName: 'Rahul Verma',
      message: 'Very comfortable ride and on-time service.',
      rating: 5,
      createdAt: '2026-03-15T09:30:00Z'
    },
    {
      id: 2,
      passengerName: 'Priya Singh',
      message: 'Good service but bus was slightly delayed.',
      rating: 4,
      createdAt: '2026-03-14T17:10:00Z'
    }
  ]);

  list(): Feedback[] {
    return this.state();
  }

  get(id: number): Feedback | undefined {
    return this.state().find((f) => f.id === id);
  }

  create(payload: Omit<Feedback, 'id'>): void {
    const current = this.state();
    const id = current.length ? Math.max(...current.map((f) => f.id)) + 1 : 1;
    this.state.set([...current, { ...payload, id }]);
  }

  update(id: number, changes: Partial<Omit<Feedback, 'id'>>): void {
    this.state.update((items) => items.map((f) => (f.id === id ? { ...f, ...changes } : f)));
  }

  delete(id: number): void {
    this.state.update((items) => items.filter((f) => f.id !== id));
  }
}


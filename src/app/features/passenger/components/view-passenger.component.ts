import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { StaffService } from '../../../shared/services/staff.service';
import { ButtonModule } from 'primeng/button';
import { Passenger } from '../../../shared/models/staff.model';

@Component({
  selector: 'app-view-passenger',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './view-passenger.component.html'
})
export class ViewPassengerComponent {
  private readonly staffService = inject(StaffService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  passenger: Passenger | null = null;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.passenger = this.staffService.getPassenger(id) ?? null;
  }

  back(): void {
    this.router.navigate(['/passenger']);
  }
}


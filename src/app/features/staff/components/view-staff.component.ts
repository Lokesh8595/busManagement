import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { StaffService } from '../../../shared/services/staff.service';
import { ButtonModule } from 'primeng/button';
import { Staff } from '../../../shared/models/staff.model';

@Component({
  selector: 'app-view-staff',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './view-staff.component.html'
})
export class ViewStaffComponent {
  private readonly staffService = inject(StaffService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  staff: Staff | null = null;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.staff = this.staffService.getStaff(id) ?? null;
  }

  back(): void {
    this.router.navigate(['/staff']);
  }
}


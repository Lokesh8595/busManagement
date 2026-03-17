import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PlanService } from '../../../shared/services/plan.service';
import { ButtonModule } from 'primeng/button';
import { Plan } from '../../../shared/models/plan.model';

@Component({
  selector: 'app-view-plan',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './view-plan.component.html'
})
export class ViewPlanComponent {
  private readonly planService = inject(PlanService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  plan: Plan | null = null;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.plan = this.planService.get(id) ?? null;
  }

  back(): void {
    this.router.navigate(['/plan']);
  }
}


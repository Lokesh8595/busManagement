import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { PlanService } from '../../../shared/services/plan.service';
import { PCustomTableComponent, CustomTableColumn } from '../../../shared/components/p-custom-table/p-custom-table.component';

@Component({
  selector: 'app-plan-list',
  standalone: true,
  imports: [CommonModule, ButtonModule, PCustomTableComponent],
  templateUrl: './plan-list.component.html'
})
export class PlanListComponent {
  private readonly planService = inject(PlanService);
  private readonly router = inject(Router);

  columns: CustomTableColumn[] = [
    { field: 'name', header: 'Name' },
    { field: 'description', header: 'Description' },
    { field: 'price', header: 'Price' },
    { field: 'active', header: 'Active' }
  ];

  get tableData() {
    return this.planService.list();
  }

  addPlan(): void {
    this.router.navigate(['plan', 'create']);
  }

  onView(row: any): void {
    this.router.navigate(['plan', row.id, 'view']);
  }

  onEdit(row: any): void {
    this.router.navigate(['plan', row.id, 'edit']);
  }

  onDelete(row: any): void {
    this.planService.delete(row.id);
  }
}


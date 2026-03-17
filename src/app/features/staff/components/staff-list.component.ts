import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StaffService } from '../../../shared/services/staff.service';
import { PCustomTableComponent, CustomTableColumn } from '../../../shared/components/p-custom-table/p-custom-table.component';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-staff-list',
  standalone: true,
  imports: [CommonModule, PCustomTableComponent, ButtonModule],
  templateUrl: './staff-list.component.html'
})
export class StaffListComponent {
  private readonly staffService = inject(StaffService);
  private readonly router = inject(Router);

  columns: CustomTableColumn[] = [
    { field: 'name', header: 'Name' },
    { field: 'role', header: 'Role' },
    { field: 'email', header: 'Email' },
    { field: 'mobile', header: 'Mobile' }
  ];

  get tableData() {
    return this.staffService.listStaff();
  }

  addStaff(): void {
    this.router.navigate(['staff', 'create']);
  }

  onView(row: any): void {
    this.router.navigate(['staff', row.id, 'view']);
  }

  onEdit(row: any): void {
    this.router.navigate(['staff', row.id, 'edit']);
  }

  onDelete(row: any): void {
    this.staffService.deleteStaff(row.id);
  }
}


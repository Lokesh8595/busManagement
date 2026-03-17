import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { StaffService } from '../../../shared/services/staff.service';
import { PCustomTableComponent, CustomTableColumn } from '../../../shared/components/p-custom-table/p-custom-table.component';

@Component({
  selector: 'app-passenger-list',
  standalone: true,
  imports: [CommonModule, ButtonModule, PCustomTableComponent],
  templateUrl: './passenger-list.component.html'
})
export class PassengerListComponent {
  private readonly staffService = inject(StaffService);
  private readonly router = inject(Router);

  columns: CustomTableColumn[] = [
    { field: 'name', header: 'Name' },
    { field: 'email', header: 'Email' },
    { field: 'mobile', header: 'Mobile' }
  ];

  get tableData() {
    return this.staffService.listPassengers();
  }

  addPassenger(): void {
    this.router.navigate(['passenger', 'create']);
  }

  onView(row: any): void {
    this.router.navigate(['passenger', row.id, 'view']);
  }

  onEdit(row: any): void {
    this.router.navigate(['passenger', row.id, 'edit']);
  }

  onDelete(row: any): void {
    this.staffService.deletePassenger(row.id);
  }
}


import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

export interface CustomTableColumn {
  field: string;
  header: string;
}

@Component({
  selector: 'p-custom-table',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule, InputTextModule],
  templateUrl: './p-custom-table.component.html',
  styleUrl: './p-custom-table.component.scss'
})
export class PCustomTableComponent {
  @Input() columns: CustomTableColumn[] = [];
  @Input() data: any[] = [];

  @Output() view = new EventEmitter<any>();
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();

  globalFilter = '';

  get globalFilterFields(): string[] {
    return this.columns.map((c) => c.field);
  }

  onView(row: any): void {
    this.view.emit(row);
  }

  onEdit(row: any): void {
    this.edit.emit(row);
  }

  onDelete(row: any): void {
    this.delete.emit(row);
  }
}


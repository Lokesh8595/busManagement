import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../core/services/layout.service';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MainContentComponent } from './main-content/main-content.component';

@Component({
  selector: 'app-layout-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, SidebarComponent, MainContentComponent],
  templateUrl: './layout-shell.component.html'
})
export class LayoutShellComponent {
  private readonly layout = inject(LayoutService);
  readonly collapsed = computed(() => this.layout.sidebarCollapsed());
}


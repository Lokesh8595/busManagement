import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { SIDEBAR_MENU, SidebarItem } from '../../core/sidebar-menu.config';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, RippleModule],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  readonly items = SIDEBAR_MENU;
  readonly expanded = signal<Record<string, boolean>>({});

  constructor(private readonly router: Router) {}

  toggle(item: SidebarItem): void {
    if (!item.children?.length) {
      if (item.route) {
        this.router.navigateByUrl(item.route);
      }
      return;
    }
    const key = item.label;
    this.expanded.update((e) => ({ ...e, [key]: !e[key] }));
  }

  isActive(item: SidebarItem): boolean {
    if (item.route) {
      return this.router.isActive(item.route, {
        paths: 'exact',
        queryParams: 'ignored',
        matrixParams: 'ignored',
        fragment: 'ignored'
      });
    }
    if (item.children) {
      return item.children.some((c) => (c.route ? this.router.isActive(c.route, { paths: 'subset', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' }) : false));
    }
    return false;
  }

  isExpanded(item: SidebarItem): boolean {
    return this.expanded()[item.label] ?? true;
  }

  navigateChild(child: SidebarItem, event: MouseEvent): void {
    event.stopPropagation();
    if (child.route) {
      this.router.navigateByUrl(child.route);
    }
  }
}


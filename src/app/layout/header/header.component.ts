import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { LayoutService } from '../../core/services/layout.service';
import { APP_NAME } from '../../core/core.constants';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  readonly appName = APP_NAME;
  private readonly layout = inject(LayoutService);
  private readonly auth = inject(AuthService);

  toggleSidebar(): void {
    this.layout.toggleSidebar();
  }

  logout(): void {
    this.auth.logout();
  }
}


import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

interface NavItem { label: string; icon: string; link: string; }

@Component({
  selector: 'app-main-layout',
  standalone: false,
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  sidebarOpen = false;
  readonly nav: NavItem[] = [
    { label: 'Dashboard', icon: 'speedometer2', link: '/dashboard' },
    { label: 'Transactions', icon: 'arrow-left-right', link: '/transactions' },
    { label: 'Accounts', icon: 'bank', link: '/accounts' },
    { label: 'Transfers', icon: 'send', link: '/transfers' },
    { label: 'Categories', icon: 'tags', link: '/categories' },
    { label: 'Budgets', icon: 'pie-chart', link: '/budgets' },
    { label: 'Savings Goals', icon: 'piggy-bank', link: '/savings-goals' },
    { label: 'Recurring', icon: 'arrow-repeat', link: '/recurring' }
  ];

  constructor(public auth: AuthService, private router: Router) {}

  logout(): void {
    this.auth.logout().subscribe(() => this.router.navigate(['/auth/login']));
  }
}

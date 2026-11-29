import { Component } from '@angular/core';

@Component({
  selector: 'app-auth-layout',
  standalone: false,
  template: `
    <div class="min-vh-100 d-flex align-items-center justify-content-center p-3"
         style="background: linear-gradient(135deg, #0b1f2a 0%, #0f766e 100%)">
      <div class="w-100" style="max-width: 420px">
        <div class="text-center text-white mb-4">
          <i class="bi bi-wallet2 display-5"></i>
          <h1 class="h3 mt-2 mb-0">FinTrack</h1>
          <div class="opacity-75">Personal Finance Manager</div>
        </div>
        <div class="card p-4"><router-outlet></router-outlet></div>
      </div>
    </div>`
})
export class AuthLayoutComponent {}

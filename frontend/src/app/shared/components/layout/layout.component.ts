import { Component } from '@angular/core';

@Component({
  selector: 'app-layout',
  template: `
    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #sidenav mode="side" opened class="sidenav">
        <div class="sidebar-header">
          <h2>CRM Pro</h2>
        </div>
        <app-sidebar></app-sidebar>
      </mat-sidenav>
      
      <mat-sidenav-content class="sidenav-content">
        <app-header (toggleSidebar)="sidenav.toggle()"></app-header>
        <main class="main-content">
          <router-outlet (activate)="onActivate()"></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .sidenav-container {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      background-color: var(--color-background);
    }
    .sidenav {
      width: 250px;
      background-color: var(--color-secondary);
      border-right: 1px solid var(--color-border);
    }
    .sidenav-content {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .sidebar-header {
      padding: 16px 24px;
      height: 64px;
      display: flex;
      align-items: center;
      border-bottom: 1px solid var(--color-border);
      flex-shrink: 0;
    }
    .sidebar-header h2 {
      margin: 0;
      color: var(--color-cta);
    }
    .main-content {
      padding: 24px;
      flex: 1;
      overflow-y: auto;
    }
    @media (max-width: 768px) {
      .sidenav { width: 200px; }
      .main-content { padding: 16px; }
    }
  `]
})
export class LayoutComponent {
  onActivate(): void {
    const el = document.querySelector('.main-content');
    if (el) { el.scrollTop = 0; }
  }
}

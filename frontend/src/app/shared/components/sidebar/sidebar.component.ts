import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  template: `
    <mat-nav-list class="sidebar-list">
      <a mat-list-item routerLink="/dashboard" routerLinkActive="active-link">
        <mat-icon matListItemIcon>dashboard</mat-icon>
        <span matListItemTitle>Dashboard</span>
      </a>
      <a mat-list-item routerLink="/leads" routerLinkActive="active-link">
        <mat-icon matListItemIcon>people</mat-icon>
        <span matListItemTitle>Leads</span>
      </a>
      <a mat-list-item routerLink="/lead-types" routerLinkActive="active-link">
        <mat-icon matListItemIcon>category</mat-icon>
        <span matListItemTitle>Lead Types</span>
      </a>
      <a mat-list-item routerLink="/reminders" routerLinkActive="active-link">
        <mat-icon matListItemIcon>alarm</mat-icon>
        <span matListItemTitle>Reminders</span>
      </a>
    </mat-nav-list>
  `,
  styles: [`
    .sidebar-list {
      padding-top: 16px;
    }
    .active-link {
      --mdc-list-list-item-label-text-color: var(--color-cta);
      background-color: rgba(34, 197, 94, 0.1);
      color: var(--color-cta) !important;
    }
    .active-link mat-icon {
      color: var(--color-cta) !important;
    }
    .active-link .mat-mdc-list-item-title {
      color: var(--color-cta) !important;
    }
    a[mat-list-item] {
      color: var(--color-text-muted);
    }
    a[mat-list-item]:hover {
      background-color: rgba(255,255,255,0.05);
      color: var(--color-text);
    }
    [data-theme="light"] a[mat-list-item]:hover {
      background-color: rgba(0,0,0,0.05);
    }
  `]
})
export class SidebarComponent {}

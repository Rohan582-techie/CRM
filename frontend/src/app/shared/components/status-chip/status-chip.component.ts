import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-chip',
  template: `
    <span class="status-chip" [ngClass]="statusClass">
      {{ status | displayStatus }}
    </span>
  `,
  styles: [`
    .status-chip {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .status-new { background-color: rgba(139, 92, 246, 0.2); color: var(--color-new); }
    .status-contacted { background-color: rgba(6, 182, 212, 0.2); color: var(--color-contacted); }
    .status-interested { background-color: rgba(34, 197, 94, 0.2); color: var(--color-interested); }
    .status-follow-up { background-color: rgba(245, 158, 11, 0.2); color: var(--color-follow-up); }
    .status-visit-scheduled { background-color: rgba(236, 72, 153, 0.2); color: var(--color-visit-scheduled); }
    .status-negotiation { background-color: rgba(249, 115, 22, 0.2); color: var(--color-negotiation); }
    .status-closed-won { background-color: rgba(16, 185, 129, 0.2); color: var(--color-closed-won); }
    .status-closed-lost { background-color: rgba(239, 68, 68, 0.2); color: var(--color-closed-lost); }
    .status-not-interested { background-color: rgba(107, 114, 128, 0.2); color: var(--color-not-interested); }
  `]
})
export class StatusChipComponent {
  @Input() status!: string;

  get statusClass(): string {
    if (!this.status) return '';
    return 'status-' + this.status.toLowerCase().replace(/_/g, '-');
  }
}

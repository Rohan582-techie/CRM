import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-priority-chip',
  template: `
    <span class="priority-chip" [ngClass]="priorityClass">
      {{ priority | displayPriority }}
    </span>
  `,
  styles: [`
    .priority-chip {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .priority-hot { background-color: rgba(239, 68, 68, 0.2); color: var(--color-hot); }
    .priority-warm { background-color: rgba(245, 158, 11, 0.2); color: var(--color-warm); }
    .priority-cold { background-color: rgba(59, 130, 246, 0.2); color: var(--color-cold); }
    .priority-not-a-customer { background-color: rgba(107, 114, 128, 0.2); color: var(--color-not-customer); }
  `]
})
export class PriorityChipComponent {
  @Input() priority!: string;

  get priorityClass(): string {
    if (!this.priority) return '';
    return 'priority-' + this.priority.toLowerCase().replace(/_/g, '-');
  }
}

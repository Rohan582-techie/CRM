import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CustomerLead } from '../../core/models/customer-lead.model';
import { ReminderService } from '../../core/services/reminder.service';

@Component({
  selector: 'app-reminders',
  template: `
    <div class="page-header">
      <h1>Reminders</h1>
    </div>

    <div class="loading-state" *ngIf="loading">
      <mat-spinner diameter="40"></mat-spinner>
    </div>

    <div class="reminders-content" *ngIf="!loading">
      
      <!-- Overdue Follow-ups -->
      <mat-card class="mb-4 overdue-card">
        <mat-card-header>
          <mat-card-title class="text-danger">
            <mat-icon class="mr-2">warning</mat-icon> Overdue Follow-ups ({{ overdueLeads.length }})
          </mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="overdueLeads" class="full-width-table" *ngIf="overdueLeads.length">
            <ng-container matColumnDef="customerName">
              <th mat-header-cell *matHeaderCellDef> Customer </th>
              <td mat-cell *matCellDef="let element"> 
                <a [routerLink]="['/leads', element.id]" class="lead-link">{{element.customerName}}</a>
              </td>
            </ng-container>

            <ng-container matColumnDef="mobile">
              <th mat-header-cell *matHeaderCellDef> Mobile </th>
              <td mat-cell *matCellDef="let element"> {{element.mobile}} </td>
            </ng-container>

            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef> Due Date </th>
              <td mat-cell *matCellDef="let element" class="text-danger font-weight-bold"> 
                {{element.nextFollowupDate | date:'mediumDate'}} 
              </td>
            </ng-container>
            
            <ng-container matColumnDef="priority">
              <th mat-header-cell *matHeaderCellDef> Priority </th>
              <td mat-cell *matCellDef="let element"> 
                <app-priority-chip [priority]="element.priority"></app-priority-chip>
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef class="text-right"> Action </th>
              <td mat-cell *matCellDef="let element" class="text-right">
                <button mat-stroked-button color="primary" [routerLink]="['/leads', element.id]" [queryParams]="{tab: 'follow-ups'}">
                  Log Follow-up
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="overdue-row"></tr>
          </table>

          <div *ngIf="!overdueLeads.length" class="empty-state p-3 text-center">
            <mat-icon class="empty-icon text-muted mb-2">check_circle</mat-icon>
            <p>No overdue follow-ups! Great job.</p>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Today's Follow-ups -->
      <mat-card>
        <mat-card-header>
          <mat-card-title>
            <mat-icon class="mr-2 text-primary">today</mat-icon> Today's Follow-ups ({{ todaysLeads.length }})
          </mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="todaysLeads" class="full-width-table" *ngIf="todaysLeads.length">
            <ng-container matColumnDef="customerName">
              <th mat-header-cell *matHeaderCellDef> Customer </th>
              <td mat-cell *matCellDef="let element"> 
                <a [routerLink]="['/leads', element.id]" class="lead-link">{{element.customerName}}</a>
              </td>
            </ng-container>

            <ng-container matColumnDef="mobile">
              <th mat-header-cell *matHeaderCellDef> Mobile </th>
              <td mat-cell *matCellDef="let element"> {{element.mobile}} </td>
            </ng-container>

            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef> Due Date </th>
              <td mat-cell *matCellDef="let element"> 
                {{element.nextFollowupDate | date:'mediumDate'}} 
              </td>
            </ng-container>
            
            <ng-container matColumnDef="priority">
              <th mat-header-cell *matHeaderCellDef> Priority </th>
              <td mat-cell *matCellDef="let element"> 
                <app-priority-chip [priority]="element.priority"></app-priority-chip>
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef class="text-right"> Action </th>
              <td mat-cell *matCellDef="let element" class="text-right">
                <button mat-stroked-button color="primary" [routerLink]="['/leads', element.id]" [queryParams]="{tab: 'follow-ups'}">
                  Log Follow-up
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <div *ngIf="!todaysLeads.length" class="empty-state p-3 text-center">
            <mat-icon class="empty-icon text-muted mb-2">event_available</mat-icon>
            <p>No follow-ups scheduled for today.</p>
          </div>
        </mat-card-content>
      </mat-card>

    </div>
  `,
  styles: [`
    .page-header { margin-bottom: var(--space-lg); }
    .mb-4 { margin-bottom: 24px; }
    .mb-2 { margin-bottom: 8px; }
    .mr-2 { margin-right: 8px; vertical-align: middle; }
    .full-width-table { width: 100%; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
    .text-danger { color: var(--color-hot); }
    .text-primary { color: var(--color-cta); }
    .text-muted { color: var(--color-text-muted); }
    .font-weight-bold { font-weight: 600; }
    
    .lead-link { color: var(--color-cta); text-decoration: none; font-weight: 500; }
    .lead-link:hover { text-decoration: underline; }
    
    .overdue-card { border: 1px solid rgba(239, 68, 68, 0.3); }
    .overdue-row { background-color: rgba(239, 68, 68, 0.02); }
    
    .loading-state {
      display: flex;
      justify-content: center;
      padding: 48px;
    }
  `]
})
export class RemindersComponent implements OnInit {
  todaysLeads: CustomerLead[] = [];
  overdueLeads: CustomerLead[] = [];
  loading = true;
  displayedColumns: string[] = ['customerName', 'mobile', 'date', 'priority', 'actions'];

  constructor(
    private reminderService: ReminderService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    let completed = 0;

    const checkComplete = () => {
      completed++;
      if (completed === 2) this.loading = false;
    };

    this.reminderService.getTodaysFollowups().subscribe({
      next: (data) => {
        this.todaysLeads = data;
        checkComplete();
      },
      error: () => {
        this.toastr.error("Failed to load today's follow-ups");
        checkComplete();
      }
    });

    this.reminderService.getOverdueFollowups().subscribe({
      next: (data) => {
        this.overdueLeads = data;
        checkComplete();
      },
      error: () => {
        this.toastr.error("Failed to load overdue follow-ups");
        checkComplete();
      }
    });
  }
}

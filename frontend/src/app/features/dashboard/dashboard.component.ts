import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { ToastrService } from 'ngx-toastr';
import { DashboardSummary } from '../../core/models/dashboard.model';
import { DashboardService } from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="page-header">
      <h1>Dashboard Overview</h1>
    </div>

    <div class="loading-state" *ngIf="loading">
      <mat-spinner diameter="40"></mat-spinner>
      <p>Loading dashboard data...</p>
    </div>

    <div class="dashboard-content" *ngIf="!loading && summary">
      
      <!-- KPI Cards -->
      <div class="kpi-grid">
        <mat-card class="kpi-card kpi-primary">
          <div class="kpi-icon"><mat-icon>people</mat-icon></div>
          <div class="kpi-details">
            <div class="kpi-title">Total Leads</div>
            <div class="kpi-value">{{ summary.totalLeads }}</div>
            <div class="kpi-subtext">+{{ summary.newLeadsThisMonth }} this month</div>
          </div>
        </mat-card>
        
        <mat-card class="kpi-card kpi-warning">
          <div class="kpi-icon"><mat-icon>today</mat-icon></div>
          <div class="kpi-details">
            <div class="kpi-title">Today's Follow-ups</div>
            <div class="kpi-value">{{ summary.todaysFollowups }}</div>
            <div class="kpi-subtext" *ngIf="summary.overdueFollowups > 0" class="text-danger">
              {{ summary.overdueFollowups }} overdue
            </div>
          </div>
        </mat-card>

        <mat-card class="kpi-card kpi-danger">
          <div class="kpi-icon"><mat-icon>whatshot</mat-icon></div>
          <div class="kpi-details">
            <div class="kpi-title">Hot Leads</div>
            <div class="kpi-value">{{ summary.hotLeads }}</div>
            <div class="kpi-subtext">Warm: {{ summary.warmLeads }}</div>
          </div>
        </mat-card>

        <mat-card class="kpi-card kpi-success">
          <div class="kpi-icon"><mat-icon>emoji_events</mat-icon></div>
          <div class="kpi-details">
            <div class="kpi-title">Closed Won</div>
            <div class="kpi-value">{{ summary.closedWon }}</div>
            <div class="kpi-subtext">Win Rate: {{ summary.winRate }}%</div>
          </div>
        </mat-card>
      </div>

      <!-- Charts Row -->
      <div class="charts-row mt-4">
        <mat-card class="chart-card flex-2">
          <mat-card-header>
            <mat-card-title>Leads Over Time (Last 12 Months)</mat-card-title>
          </mat-card-header>
          <mat-card-content class="chart-container">
            <canvas baseChart
              [data]="lineChartData"
              [options]="lineChartOptions"
              [type]="lineChartType">
            </canvas>
          </mat-card-content>
        </mat-card>

        <mat-card class="chart-card flex-1">
          <mat-card-header>
            <mat-card-title>Leads by Status</mat-card-title>
          </mat-card-header>
          <mat-card-content class="chart-container">
            <canvas baseChart
              [data]="doughnutChartData"
              [options]="doughnutChartOptions"
              [type]="doughnutChartType">
            </canvas>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Upcoming Follow-ups -->
      <div class="mt-4">
        <mat-card>
          <mat-card-header class="mb-3">
            <mat-card-title>Upcoming Follow-ups (Next 7 Days)</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <table mat-table [dataSource]="summary.upcomingFollowUps" class="full-width-table" *ngIf="summary.upcomingFollowUps?.length">
              
              <ng-container matColumnDef="customerName">
                <th mat-header-cell *matHeaderCellDef> Customer </th>
                <td mat-cell *matCellDef="let element"> 
                  <a [routerLink]="['/leads', element.leadId]" class="lead-link">{{element.customerName}}</a>
                </td>
              </ng-container>

              <ng-container matColumnDef="date">
                <th mat-header-cell *matHeaderCellDef> Date </th>
                <td mat-cell *matCellDef="let element"> {{element.nextFollowupDate | date:'mediumDate'}} </td>
              </ng-container>

              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef> Status </th>
                <td mat-cell *matCellDef="let element"> 
                  <app-status-chip [status]="element.status"></app-status-chip>
                </td>
              </ng-container>

              <ng-container matColumnDef="priority">
                <th mat-header-cell *matHeaderCellDef> Priority </th>
                <td mat-cell *matCellDef="let element"> 
                  <app-priority-chip [priority]="element.priority"></app-priority-chip>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="['customerName', 'date', 'status', 'priority']"></tr>
              <tr mat-row *matRowDef="let row; columns: ['customerName', 'date', 'status', 'priority'];"></tr>
            </table>

            <div *ngIf="!summary.upcomingFollowUps?.length" class="empty-state p-4 text-center">
              <mat-icon class="empty-icon text-muted">event_available</mat-icon>
              <p>No follow-ups scheduled for the next 7 days.</p>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

    </div>
  `,
  styles: [`
    .page-header { margin-bottom: var(--space-lg); }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: var(--space-md);
    }
    .kpi-card {
      display: flex;
      flex-direction: row !important;
      align-items: center;
      padding: var(--space-lg);
    }
    .kpi-icon {
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      width: 56px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: var(--space-md);
    }
    [data-theme="light"] .kpi-icon {
      background: rgba(0,0,0,0.05);
    }
    .kpi-icon mat-icon { font-size: 32px; height: 32px; width: 32px; color: var(--color-cta); }
    .kpi-title { color: var(--color-text-muted); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.5px; }
    .kpi-value { font-size: 2rem; font-weight: bold; font-family: 'Fira Code', monospace; line-height: 1.2; }
    .kpi-subtext { font-size: 0.8rem; color: var(--color-text-muted); margin-top: 4px; }
    .text-danger { color: var(--color-hot); font-weight: 500; }
    
    .charts-row {
      display: flex;
      gap: var(--space-md);
      flex-wrap: wrap;
    }
    .flex-2 { flex: 2; min-width: 400px; }
    .flex-1 { flex: 1; min-width: 300px; }
    .chart-container { position: relative; height: 300px; width: 100%; margin-top: 16px; }
    
    .mt-4 { margin-top: 24px; }
    .mb-3 { margin-bottom: 16px; }
    .full-width-table { width: 100%; }
    .lead-link { color: var(--color-cta); text-decoration: none; font-weight: 500; }
    .lead-link:hover { text-decoration: underline; }
    
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 300px;
    }
    .loading-state p { margin-top: 16px; color: var(--color-text-muted); }
  `]
})
export class DashboardComponent implements OnInit {
  summary: DashboardSummary | null = null;
  loading = true;

  // Line Chart (Leads Over Time)
  public lineChartData: ChartConfiguration['data'] = { datasets: [], labels: [] };
  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    elements: {
      line: { tension: 0.4 } // Smooth curves
    },
    scales: {
      y: { beginAtZero: true }
    },
    plugins: {
      legend: { display: false }
    }
  };
  public lineChartType: ChartType = 'line';

  // Doughnut Chart (Leads by Status)
  public doughnutChartData: ChartConfiguration['data'] = { datasets: [], labels: [] };
  public doughnutChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' }
    }
  };
  public doughnutChartType: ChartType = 'doughnut';

  constructor(
    private dashboardService: DashboardService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.dashboardService.getSummary().subscribe({
      next: (data) => {
        this.summary = data;
        this.setupCharts(data);
        this.loading = false;
      },
      error: () => {
        this.toastr.error('Failed to load dashboard data');
        this.loading = false;
      }
    });
  }

  private setupCharts(data: DashboardSummary) {
    // Setup Line Chart
    if (data.leadsOverTime?.length) {
      this.lineChartData = {
        labels: data.leadsOverTime.map(item => item.month),
        datasets: [
          {
            data: data.leadsOverTime.map(item => item.count),
            label: 'New Leads',
            borderColor: '#22C55E', // cta color
            backgroundColor: 'rgba(34, 197, 94, 0.2)',
            fill: true,
          }
        ]
      };
    }

    // Setup Doughnut Chart
    if (data.leadsByStatus?.length) {
      const colors = data.leadsByStatus.map(s => this.getStatusColor(s.status));
      this.doughnutChartData = {
        labels: data.leadsByStatus.map(item => this.formatStatus(item.status)),
        datasets: [
          {
            data: data.leadsByStatus.map(item => item.count),
            backgroundColor: colors,
            borderWidth: 1,
            borderColor: '#0F172A'
          }
        ]
      };
    }
  }

  private formatStatus(status: string): string {
    if (!status) return '';
    return status.replace(/_/g, ' ').replace(/\w\S*/g, txt => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
  }

  private getStatusColor(status: string): string {
    const colorMap: Record<string, string> = {
      'NEW': '#8B5CF6',
      'CONTACTED': '#06B6D4',
      'INTERESTED': '#22C55E',
      'FOLLOW_UP': '#F59E0B',
      'VISIT_SCHEDULED': '#EC4899',
      'NEGOTIATION': '#F97316',
      'CLOSED_WON': '#10B981',
      'CLOSED_LOST': '#EF4444',
      'NOT_INTERESTED': '#6B7280'
    };
    return colorMap[status] || '#94A3B8';
  }
}

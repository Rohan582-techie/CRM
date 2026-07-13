import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
import { ToastrService } from 'ngx-toastr';
import { CustomerLead } from '../../core/models/customer-lead.model';
import { CustomerLeadService } from '../../core/services/customer-lead.service';
import { LeadTypeService } from '../../core/services/lead-type.service';
import { LeadType } from '../../core/models/lead-type.model';
import { LeadStatus } from '../../core/enums/lead-status.enum';
import { Priority } from '../../core/enums/priority.enum';
import { ExcelService } from '../../core/services/excel.service';
import { LeadFormDialogComponent } from './lead-form-dialog.component';

@Component({
  selector: 'app-leads-list',
  template: `
    <div class="page-header d-flex justify-content-between align-items-center">
      <h1>Customer Leads</h1>
      <div>
        <button mat-button color="accent" (click)="exportToExcel()" class="mr-2">
          <mat-icon>download</mat-icon> Export to Excel
        </button>
        <button mat-raised-button color="primary" (click)="openAddDialog()">
          <mat-icon>add</mat-icon> Add Lead
        </button>
      </div>
    </div>

    <!-- Search & Filter Panel -->
    <mat-accordion class="mb-4">
      <mat-expansion-panel>
        <mat-expansion-panel-header>
          <mat-panel-title>
            <mat-icon class="mr-2">search</mat-icon> Search & Filters
          </mat-panel-title>
        </mat-expansion-panel-header>
        
        <form [formGroup]="filterForm" (ngSubmit)="applyFilters()" class="filter-form pt-3">
          <div class="grid-3">
            <mat-form-field appearance="outline">
              <mat-label>Search (Name / Mobile)</mat-label>
              <input matInput formControlName="q">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Lead Type</mat-label>
              <mat-select formControlName="leadTypeId">
                <mat-option [value]="null">All Types</mat-option>
                <mat-option *ngFor="let type of leadTypes" [value]="type.id">{{type.name}}</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Status</mat-label>
              <mat-select formControlName="status">
                <mat-option [value]="null">All Statuses</mat-option>
                <mat-option *ngFor="let s of statuses" [value]="s">{{s | displayStatus}}</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Priority</mat-label>
              <mat-select formControlName="priority">
                <mat-option [value]="null">All Priorities</mat-option>
                <mat-option *ngFor="let p of priorities" [value]="p">{{p | displayPriority}}</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>City</mat-label>
              <input matInput formControlName="city">
            </mat-form-field>

            <div class="d-flex align-items-center justify-content-end gap-md pt-2">
              <button mat-button type="button" (click)="resetFilters()">Reset</button>
              <button mat-raised-button color="primary" type="submit">Apply</button>
            </div>
          </div>
        </form>
      </mat-expansion-panel>
    </mat-accordion>

    <!-- Data Table -->
    <mat-card>
      <div class="table-container">
        <table mat-table [dataSource]="leads" matSort (matSortChange)="onSort($event)" class="full-width-table">
          
          <ng-container matColumnDef="customerName">
            <th mat-header-cell *matHeaderCellDef mat-sort-header> Customer </th>
            <td mat-cell *matCellDef="let element"> 
              <a [routerLink]="[element.id]" class="lead-link">{{element.customerName}}</a>
            </td>
          </ng-container>

          <ng-container matColumnDef="mobile">
            <th mat-header-cell *matHeaderCellDef> Mobile </th>
            <td mat-cell *matCellDef="let element"> {{element.mobile}} </td>
          </ng-container>

          <ng-container matColumnDef="leadTypeName">
            <th mat-header-cell *matHeaderCellDef> Type </th>
            <td mat-cell *matCellDef="let element"> {{element.leadTypeName}} </td>
          </ng-container>

          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef mat-sort-header> Status </th>
            <td mat-cell *matCellDef="let element"> 
              <app-status-chip [status]="element.status"></app-status-chip>
            </td>
          </ng-container>

          <ng-container matColumnDef="priority">
            <th mat-header-cell *matHeaderCellDef mat-sort-header> Priority </th>
            <td mat-cell *matCellDef="let element"> 
              <app-priority-chip [priority]="element.priority"></app-priority-chip>
            </td>
          </ng-container>

          <ng-container matColumnDef="nextFollowupDate">
            <th mat-header-cell *matHeaderCellDef mat-sort-header> Next Follow-up </th>
            <td mat-cell *matCellDef="let element"> 
              {{element.nextFollowupDate ? (element.nextFollowupDate | date:'mediumDate') : 'None'}} 
            </td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef class="text-right"> Actions </th>
            <td mat-cell *matCellDef="let element" class="text-right">
              <a mat-icon-button color="accent" [href]="'https://wa.me/' + element.mobile" target="_blank" matTooltip="WhatsApp">
                <mat-icon>chat</mat-icon>
              </a>
              <button mat-icon-button color="primary" (click)="openEditDialog(element)" matTooltip="Edit">
                <mat-icon>edit</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          
          <tr class="mat-row" *matNoDataRow>
            <td class="mat-cell text-center" colspan="7" style="padding: 24px;">
              No leads found matching your criteria.
            </td>
          </tr>
        </table>
      </div>

      <mat-paginator 
        [length]="totalElements"
        [pageSize]="pageSize"
        [pageSizeOptions]="[10, 20, 50, 100]"
        (page)="onPageChange($event)">
      </mat-paginator>
    </mat-card>
  `,
  styles: [`
    .page-header { margin-bottom: var(--space-lg); }
    .mb-4 { margin-bottom: 24px; }
    .mr-2 { margin-right: 8px; vertical-align: middle; }
    .pt-3 { padding-top: 16px; }
    .pt-2 { padding-top: 8px; }
    .full-width-table { width: 100%; min-width: 800px; }
    .table-container { overflow-x: auto; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
    .lead-link { color: var(--color-cta); text-decoration: none; font-weight: 500; }
    .lead-link:hover { text-decoration: underline; }
    
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 16px;
    }
  `]
})
export class LeadsListComponent implements OnInit {
  leads: CustomerLead[] = [];
  leadTypes: LeadType[] = [];
  
  displayedColumns: string[] = ['customerName', 'mobile', 'leadTypeName', 'status', 'priority', 'nextFollowupDate', 'actions'];
  
  totalElements = 0;
  pageIndex = 0;
  pageSize = 20;
  sortField = 'createdDate';
  sortDirection = 'desc';

  filterForm!: FormGroup;

  statuses = Object.values(LeadStatus);
  priorities = Object.values(Priority);

  constructor(
    private leadService: CustomerLeadService,
    private leadTypeService: LeadTypeService,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private excelService: ExcelService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadLeadTypes();
    this.loadData();
  }

  initForm(): void {
    this.filterForm = this.fb.group({
      q: [null],
      leadTypeId: [null],
      status: [null],
      priority: [null],
      city: [null]
    });
  }

  loadLeadTypes(): void {
    this.leadTypeService.getActive().subscribe((types: LeadType[]) => this.leadTypes = types);
  }

  loadData(): void {
    const filters = this.filterForm.value;
    
    this.leadService.search(filters, this.pageIndex, this.pageSize, this.sortField, this.sortDirection)
      .subscribe({
        next: (response: any) => {
          this.leads = response.content;
          this.totalElements = response.totalElements;
        },
        error: () => this.toastr.error('Failed to load leads')
      });
  }

  applyFilters(): void {
    this.pageIndex = 0; // reset to first page
    this.loadData();
  }

  resetFilters(): void {
    this.filterForm.reset();
    this.pageIndex = 0;
    this.loadData();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  onSort(event: Sort): void {
    this.sortField = event.active;
    this.sortDirection = event.direction || 'desc';
    this.pageIndex = 0;
    this.loadData();
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(LeadFormDialogComponent, {
      width: '600px',
      maxHeight: '90vh',
      data: {}
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadData();
      }
    });
  }

  openEditDialog(lead: CustomerLead): void {
    const dialogRef = this.dialog.open(LeadFormDialogComponent, {
      width: '600px',
      maxHeight: '90vh',
      data: { leadId: lead.id }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadData();
      }
    });
  }

  exportToExcel(): void {
    if (!this.leads || this.leads.length === 0) {
      this.toastr.warning('No data to export');
      return;
    }
    const exportData = this.leads.map(lead => ({
      'Customer Name': lead.customerName,
      'Mobile': lead.mobile,
      'Email': lead.email || '',
      'Type': lead.leadTypeName,
      'Status': lead.status,
      'Priority': lead.priority,
      'Next Follow-up': lead.nextFollowupDate ? new Date(lead.nextFollowupDate).toLocaleDateString() : '',
      'City': lead.city || '',
      'Assigned To': lead.assignedExecutive || ''
    }));
    this.excelService.exportAsExcelFile(exportData, 'CustomerLeads');
  }
}

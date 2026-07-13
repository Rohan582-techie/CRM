import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { LeadType } from '../../core/models/lead-type.model';
import { LeadTypeService } from '../../core/services/lead-type.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { LeadTypeDialogComponent } from './lead-type-dialog.component';

@Component({
  selector: 'app-lead-types',
  template: `
    <div class="page-header d-flex justify-content-between align-items-center">
      <h1>Lead Types</h1>
      <button mat-raised-button color="primary" (click)="openDialog()">
        <mat-icon>add</mat-icon> Add New
      </button>
    </div>

    <mat-card class="mt-4">
      <table mat-table [dataSource]="leadTypes" class="full-width-table">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef> Name </th>
          <td mat-cell *matCellDef="let element"> {{element.name}} </td>
        </ng-container>

        <ng-container matColumnDef="description">
          <th mat-header-cell *matHeaderCellDef> Description </th>
          <td mat-cell *matCellDef="let element"> {{element.description}} </td>
        </ng-container>

        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef> Status </th>
          <td mat-cell *matCellDef="let element">
            <span class="badge" [class.badge-active]="element.isActive" [class.badge-inactive]="!element.isActive">
              {{ element.isActive ? 'Active' : 'Inactive' }}
            </span>
          </td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef class="text-right"> Actions </th>
          <td mat-cell *matCellDef="let element" class="text-right">
            <button mat-icon-button color="primary" (click)="openDialog(element)">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-icon-button color="warn" (click)="deleteLeadType(element)">
              <mat-icon>delete</mat-icon>
            </button>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        
        <tr class="mat-row" *matNoDataRow>
          <td class="mat-cell text-center" colspan="4" style="padding: 24px;">
            No lead types found. Click 'Add New' to create one.
          </td>
        </tr>
      </table>
    </mat-card>
  `,
  styles: [`
    .page-header { margin-bottom: var(--space-lg); }
    .mt-4 { margin-top: 16px; }
    .full-width-table { width: 100%; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
    .badge {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: bold;
    }
    .badge-active { background-color: rgba(34, 197, 94, 0.2); color: var(--color-cta); }
    .badge-inactive { background-color: rgba(239, 68, 68, 0.2); color: var(--color-hot); }
  `]
})
export class LeadTypesComponent implements OnInit {
  leadTypes: LeadType[] = [];
  displayedColumns: string[] = ['name', 'description', 'status', 'actions'];

  constructor(
    private leadTypeService: LeadTypeService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadLeadTypes();
  }

  loadLeadTypes(): void {
    this.leadTypeService.getAll().subscribe({
      next: (data) => this.leadTypes = data,
      error: () => this.toastr.error('Failed to load lead types')
    });
  }

  openDialog(leadType?: LeadType): void {
    const dialogRef = this.dialog.open(LeadTypeDialogComponent, {
      width: '400px',
      data: leadType ? { ...leadType } : null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadLeadTypes();
      }
    });
  }

  deleteLeadType(leadType: LeadType): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Confirm Delete',
        message: `Are you sure you want to delete lead type '${leadType.name}'?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.leadTypeService.delete(leadType.id).subscribe({
          next: () => {
            this.toastr.success('Lead type deleted successfully');
            this.loadLeadTypes();
          },
          error: (err) => {
            // Error interceptor will handle the 409 conflict message natively
          }
        });
      }
    });
  }
}

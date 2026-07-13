import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { LeadType } from '../../core/models/lead-type.model';
import { LeadTypeService } from '../../core/services/lead-type.service';

@Component({
  selector: 'app-lead-type-dialog',
  template: `
    <h2 mat-dialog-title>{{ isEdit ? 'Edit' : 'Add' }} Lead Type</h2>
    <mat-dialog-content>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="d-flex flex-column gap-sm mt-2">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" required>
          <mat-error *ngIf="form.get('name')?.hasError('required')">Name is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3"></textarea>
        </mat-form-field>

        <div class="d-flex align-items-center mb-3">
          <label class="mr-2">Status:</label>
          <mat-select formControlName="isActive" class="status-select">
            <mat-option [value]="true">Active</mat-option>
            <mat-option [value]="false">Inactive</mat-option>
          </mat-select>
        </div>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid || loading" (click)="onSubmit()">
        {{ loading ? 'Saving...' : 'Save' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .full-width { width: 100%; }
    .mt-2 { margin-top: 8px; }
    .mb-3 { margin-bottom: 16px; }
    .mr-2 { margin-right: 8px; font-weight: 500; }
    .status-select { 
      padding: 8px 12px;
      border: 1px solid var(--color-border);
      border-radius: 4px;
      width: 120px;
    }
  `]
})
export class LeadTypeDialogComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private leadTypeService: LeadTypeService,
    private toastr: ToastrService,
    public dialogRef: MatDialogRef<LeadTypeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: LeadType | null
  ) {}

  ngOnInit(): void {
    this.isEdit = !!this.data;
    this.form = this.fb.group({
      name: [this.data?.name || '', [Validators.required, Validators.minLength(2)]],
      description: [this.data?.description || ''],
      isActive: [this.data ? this.data.isActive : true]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.loading = true;
    const leadTypeData = this.form.value;

    const request$ = this.isEdit 
      ? this.leadTypeService.update(this.data!.id, leadTypeData)
      : this.leadTypeService.create(leadTypeData);

    request$.subscribe({
      next: () => {
        this.toastr.success(`Lead type ${this.isEdit ? 'updated' : 'created'} successfully`);
        this.dialogRef.close(true);
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}

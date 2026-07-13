import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { CustomerLeadService } from '../../core/services/customer-lead.service';
import { LeadTypeService } from '../../core/services/lead-type.service';
import { LeadType } from '../../core/models/lead-type.model';
import { LeadStatus } from '../../core/enums/lead-status.enum';
import { Priority } from '../../core/enums/priority.enum';

@Component({
  selector: 'app-lead-form-dialog',
  template: `
    <h2 mat-dialog-title>{{ isEdit ? 'Edit Lead' : 'Create New Lead' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="pt-3">

        <h3 class="section-title">Basic Information</h3>
        <div class="grid-2">
          <mat-form-field appearance="outline">
            <mat-label>Customer Name *</mat-label>
            <input matInput formControlName="customerName" required>
            <mat-error *ngIf="form.get('customerName')?.hasError('required')">Required</mat-error>
            <mat-error *ngIf="form.get('customerName')?.hasError('minlength')">Min 2 characters</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Lead Type *</mat-label>
            <mat-select formControlName="leadTypeId" required>
              <mat-option *ngFor="let type of leadTypes" [value]="type.id">{{type.name}}</mat-option>
            </mat-select>
            <mat-error *ngIf="form.get('leadTypeId')?.hasError('required')">Required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Status *</mat-label>
            <mat-select formControlName="status" required>
              <mat-option *ngFor="let s of statuses" [value]="s">{{s | displayStatus}}</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Priority *</mat-label>
            <mat-select formControlName="priority" required>
              <mat-option *ngFor="let p of priorities" [value]="p">{{p | displayPriority}}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <mat-divider class="my-4"></mat-divider>
        <h3 class="section-title">Contact Details</h3>
        <div class="grid-2">
          <mat-form-field appearance="outline">
            <mat-label>Mobile Number *</mat-label>
            <input matInput formControlName="mobile" required placeholder="e.g. 9876543210">
            <mat-error *ngIf="form.get('mobile')?.hasError('required')">Required</mat-error>
            <mat-error *ngIf="form.get('mobile')?.hasError('pattern')">Must be exactly 10 digits</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Alternate Number</mat-label>
            <input matInput formControlName="alternateNumber">
            <mat-error *ngIf="form.get('alternateNumber')?.hasError('pattern')">Must be exactly 10 digits</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Email Address</mat-label>
            <input matInput type="email" formControlName="email">
            <mat-error *ngIf="form.get('email')?.hasError('email')">Invalid email format</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>City</mat-label>
            <input matInput formControlName="city">
          </mat-form-field>

          <mat-form-field appearance="outline" class="col-span-2">
            <mat-label>Full Address</mat-label>
            <textarea matInput formControlName="address" rows="2"></textarea>
          </mat-form-field>
        </div>

        <mat-divider class="my-4"></mat-divider>
        <h3 class="section-title">Additional Info</h3>
        <div class="grid-2">
          <mat-form-field appearance="outline">
            <mat-label>Lead Source</mat-label>
            <input matInput formControlName="leadSource" placeholder="e.g. Google, Referral">
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Assigned Executive</mat-label>
            <input matInput formControlName="assignedExecutive">
          </mat-form-field>

          <mat-form-field appearance="outline" class="col-span-2">
            <mat-label>Requirement</mat-label>
            <textarea matInput formControlName="requirement" rows="2"></textarea>
          </mat-form-field>

          <mat-form-field appearance="outline" class="col-span-2">
            <mat-label>Discussion Details</mat-label>
            <textarea matInput formControlName="discussionDetails" rows="3"></textarea>
          </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid || loading" (click)="onSubmit()">
        {{ loading ? 'Saving...' : 'Save Lead' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .pt-3 { padding-top: 16px; }
    .my-4 { margin-top: 24px; margin-bottom: 24px; }
    .section-title {
      font-size: 1.1rem;
      color: var(--color-text-muted);
      margin-bottom: 16px;
      font-weight: 500;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .col-span-2 { grid-column: span 2; }
    @media (max-width: 768px) {
      .grid-2 { grid-template-columns: 1fr; }
      .col-span-2 { grid-column: span 1; }
    }
  `]
})
export class LeadFormDialogComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  loading = false;

  leadTypes: LeadType[] = [];
  statuses = Object.values(LeadStatus);
  priorities = Object.values(Priority);

  constructor(
    private fb: FormBuilder,
    private leadService: CustomerLeadService,
    private leadTypeService: LeadTypeService,
    private toastr: ToastrService,
    public dialogRef: MatDialogRef<LeadFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { leadId?: number }
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadLeadTypes();
    if (this.data?.leadId) {
      this.isEdit = true;
      this.loadLeadData();
    }
  }

  initForm(): void {
    this.form = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      alternateNumber: ['', [Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.email]],
      leadTypeId: [null, Validators.required],
      status: [LeadStatus.NEW, Validators.required],
      priority: [Priority.WARM, Validators.required],
      city: [''],
      address: [''],
      requirement: [''],
      leadSource: [''],
      assignedExecutive: [''],
      discussionDetails: ['']
    });
  }

  loadLeadTypes(): void {
    this.leadTypeService.getActive().subscribe((types: LeadType[]) => this.leadTypes = types);
  }

  loadLeadData(): void {
    this.leadService.getById(this.data!.leadId!).subscribe({
      next: (lead: any) => {
        this.form.patchValue(lead);
      },
      error: () => {
        this.toastr.error('Lead not found');
        this.dialogRef.close();
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const data = this.form.value;

    const request$ = this.isEdit
      ? this.leadService.update(this.data!.leadId!, data)
      : this.leadService.create(data);

    request$.subscribe({
      next: (lead: any) => {
        this.toastr.success(`Lead ${this.isEdit ? 'updated' : 'created'} successfully`);
        this.dialogRef.close(lead);
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}

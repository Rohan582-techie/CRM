import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { CustomerLead } from '../../core/models/customer-lead.model';
import { FollowUp } from '../../core/models/follow-up.model';
import { Note } from '../../core/models/note.model';
import { CustomerLeadService } from '../../core/services/customer-lead.service';
import { FollowUpService } from '../../core/services/follow-up.service';
import { NoteService } from '../../core/services/note.service';
import { LeadStatus } from '../../core/enums/lead-status.enum';
import { LeadFormDialogComponent } from './lead-form-dialog.component';

@Component({
  selector: 'app-lead-detail',
  template: `
    <div class="page-header d-flex align-items-center justify-content-between mb-4">
      <div class="d-flex align-items-center">
        <button mat-icon-button (click)="goBack()" class="mr-2">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1 style="margin: 0;">{{ lead?.customerName }}</h1>
      </div>
      <div>
        <app-status-chip [status]="lead?.status || ''" class="mr-2"></app-status-chip>
        <app-priority-chip [priority]="lead?.priority || ''" class="mr-2"></app-priority-chip>
        <button mat-raised-button color="primary" (click)="openEditDialog()">
          <mat-icon>edit</mat-icon> Edit Lead
        </button>
      </div>
    </div>

    <div *ngIf="loading" class="text-center p-4">
      <mat-spinner diameter="40"></mat-spinner>
    </div>

    <div *ngIf="!loading && lead" class="details-grid">
      
      <!-- Lead Information Sidebar -->
      <div class="info-sidebar">
        <mat-card class="mb-4">
          <mat-card-header>
            <mat-card-title>Contact Info</mat-card-title>
          </mat-card-header>
          <mat-card-content class="pt-2">
            <div class="info-row">
              <mat-icon class="text-muted">phone</mat-icon>
              <span>{{ lead.mobile }} <span *ngIf="lead.alternateNumber">, {{ lead.alternateNumber }}</span></span>
              <a mat-icon-button color="accent" [href]="'https://wa.me/' + lead.mobile" target="_blank" matTooltip="Chat on WhatsApp" style="margin-left: 8px; width: 32px; height: 32px; line-height: 32px;">
                <mat-icon style="font-size: 18px; width: 18px; height: 18px; line-height: 18px;">chat</mat-icon>
              </a>
            </div>
            <div class="info-row" *ngIf="lead.email">
              <mat-icon class="text-muted">email</mat-icon>
              <span>{{ lead.email }}</span>
            </div>
            <div class="info-row" *ngIf="lead.city || lead.address">
              <mat-icon class="text-muted">location_on</mat-icon>
              <span>{{ lead.city }} <br *ngIf="lead.address && lead.city"> {{ lead.address }}</span>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-card-title>Details</mat-card-title>
          </mat-card-header>
          <mat-card-content class="pt-2">
            <div class="info-item">
              <label>Lead Type:</label>
              <span>{{ lead.leadTypeName }}</span>
            </div>
            <div class="info-item" *ngIf="lead.requirement">
              <label>Requirement:</label>
              <span>{{ lead.requirement }}</span>
            </div>
            <div class="info-item" *ngIf="lead.leadSource">
              <label>Source:</label>
              <span>{{ lead.leadSource }}</span>
            </div>
            <div class="info-item" *ngIf="lead.assignedExecutive">
              <label>Assigned To:</label>
              <span>{{ lead.assignedExecutive }}</span>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Main Content (Tabs) -->
      <div class="main-content-tabs">
        <mat-card>
          <mat-tab-group [selectedIndex]="selectedTabIndex" (selectedIndexChange)="onTabChange($event)">
            
            <!-- Follow-ups Tab -->
            <mat-tab label="Follow-ups">
              <div class="p-4">
                
                <!-- Add Follow-up Form -->
                <div class="add-form-container mb-4">
                  <h4>Log New Follow-up</h4>
                  <form [formGroup]="followUpForm" (ngSubmit)="submitFollowUp()" class="grid-2 mt-2">
                    <mat-form-field appearance="outline">
                      <mat-label>Follow-up Date *</mat-label>
                      <input matInput [matDatepicker]="picker1" formControlName="followUpDate">
                      <mat-datepicker-toggle matIconSuffix [for]="picker1"></mat-datepicker-toggle>
                      <mat-datepicker #picker1></mat-datepicker>
                    </mat-form-field>
                    
                    <mat-form-field appearance="outline">
                      <mat-label>Next Follow-up Date</mat-label>
                      <input matInput [matDatepicker]="picker2" formControlName="nextFollowupDate">
                      <mat-datepicker-toggle matIconSuffix [for]="picker2"></mat-datepicker-toggle>
                      <mat-datepicker #picker2></mat-datepicker>
                    </mat-form-field>

                    <mat-form-field appearance="outline">
                      <mat-label>Status (Update)</mat-label>
                      <mat-select formControlName="statusAtTime">
                        <mat-option *ngFor="let s of statuses" [value]="s">{{s | displayStatus}}</mat-option>
                      </mat-select>
                    </mat-form-field>

                    <mat-form-field appearance="outline" class="col-span-2">
                      <mat-label>Notes</mat-label>
                      <textarea matInput formControlName="notes" rows="2"></textarea>
                    </mat-form-field>

                    <div class="col-span-2 text-right">
                      <button mat-raised-button color="primary" type="submit" [disabled]="followUpForm.invalid || saving">
                        {{ saving ? 'Saving...' : 'Add Follow-up' }}
                      </button>
                    </div>
                  </form>
                </div>

                <mat-divider></mat-divider>

                <!-- Timeline -->
                <div class="timeline mt-4">
                  <h4 class="mb-3">History</h4>
                  
                  <div *ngIf="!followUps.length" class="text-muted">No follow-ups recorded yet.</div>

                  <div class="timeline-item" *ngFor="let f of followUps">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                      <div class="timeline-header">
                        <span class="timeline-date">{{ f.followUpDate | date:'mediumDate' }}</span>
                        <app-status-chip [status]="f.statusAtTime"></app-status-chip>
                      </div>
                      <p class="timeline-notes" *ngIf="f.notes">{{ f.notes }}</p>
                      <div class="timeline-meta text-muted" *ngIf="f.nextFollowupDate">
                        <mat-icon style="font-size: 14px; height: 14px; width: 14px; vertical-align: middle;">event</mat-icon>
                        Next: {{ f.nextFollowupDate | date:'mediumDate' }}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </mat-tab>

            <!-- Notes Tab -->
            <mat-tab label="Internal Notes">
              <div class="p-4">
                
                <form [formGroup]="noteForm" (ngSubmit)="submitNote()" class="mb-4">
                  <mat-form-field appearance="outline" class="full-width">
                    <mat-label>Add Note</mat-label>
                    <textarea matInput formControlName="noteText" rows="3"></textarea>
                  </mat-form-field>
                  <div class="text-right">
                    <button mat-raised-button color="primary" type="submit" [disabled]="noteForm.invalid || saving">
                      {{ saving ? 'Saving...' : 'Save Note' }}
                    </button>
                  </div>
                </form>

                <mat-divider></mat-divider>

                <div class="notes-list mt-4">
                  <div *ngIf="!notes.length" class="text-muted">No notes added.</div>
                  
                  <mat-card class="note-card mb-3" *ngFor="let n of notes">
                    <mat-card-content>
                      <div class="note-header d-flex justify-content-between text-muted">
                        <small>{{ n.createdDate | date:'medium' }}</small>
                        <button mat-icon-button color="warn" class="delete-note-btn" (click)="deleteNote(n.id)">
                          <mat-icon>delete</mat-icon>
                        </button>
                      </div>
                      <p class="note-text mt-2">{{ n.noteText }}</p>
                    </mat-card-content>
                  </mat-card>
                </div>

              </div>
            </mat-tab>
            
          </mat-tab-group>
        </mat-card>
      </div>

    </div>
  `,
  styles: [`
    .mb-4 { margin-bottom: 24px; }
    .mb-3 { margin-bottom: 16px; }
    .mt-4 { margin-top: 24px; }
    .mt-2 { margin-top: 8px; }
    .mr-2 { margin-right: 8px; }
    .p-4 { padding: 24px; }
    .pt-2 { padding-top: 8px; }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .text-muted { color: var(--color-text-muted); }
    .full-width { width: 100%; }

    .details-grid {
      display: grid;
      grid-template-columns: 350px 1fr;
      gap: 24px;
    }
    @media (max-width: 900px) {
      .details-grid { grid-template-columns: 1fr; }
    }

    .info-row {
      display: flex;
      align-items: flex-start;
      margin-bottom: 16px;
    }
    .info-row mat-icon { margin-right: 12px; }
    
    .info-item { margin-bottom: 12px; }
    .info-item label { display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 2px; }
    .info-item span { font-weight: 500; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .col-span-2 { grid-column: span 2; }
    .add-form-container { background: rgba(0,0,0,0.02); padding: 16px; border-radius: 8px; }
    [data-theme="light"] .add-form-container { background: rgba(0,0,0,0.02); }

    /* Timeline */
    .timeline { position: relative; padding-left: 20px; }
    .timeline::before {
      content: '';
      position: absolute;
      top: 0; bottom: 0; left: 6px;
      width: 2px;
      background: var(--color-border);
    }
    .timeline-item { position: relative; margin-bottom: 24px; }
    .timeline-marker {
      position: absolute;
      left: -20px;
      top: 4px;
      width: 14px; height: 14px;
      border-radius: 50%;
      background: var(--color-cta);
      border: 3px solid var(--color-secondary);
    }
    .timeline-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
    .timeline-date { font-weight: 600; color: var(--color-text); }
    .timeline-notes { margin: 0 0 8px 0; line-height: 1.5; }
    .timeline-meta { font-size: 0.85rem; }

    /* Notes */
    .note-card { background: rgba(0,0,0,0.1); box-shadow: none; border: 1px solid var(--color-border); }
    [data-theme="light"] .note-card { background: #F8FAFC; }
    .note-header { font-size: 0.85rem; }
    .delete-note-btn { width: 32px; height: 32px; line-height: 32px; padding: 0; }
    .delete-note-btn mat-icon { font-size: 18px; width: 18px; height: 18px; line-height: 18px; }
    .note-text { margin: 0; white-space: pre-wrap; line-height: 1.5; }
  `]
})
export class LeadDetailComponent implements OnInit {
  leadId!: number;
  lead: CustomerLead | null = null;
  loading = true;
  saving = false;

  followUps: FollowUp[] = [];
  notes: Note[] = [];

  followUpForm!: FormGroup;
  noteForm!: FormGroup;

  statuses = Object.values(LeadStatus);
  selectedTabIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private leadService: CustomerLeadService,
    private followUpService: FollowUpService,
    private noteService: NoteService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.leadId = +this.route.snapshot.paramMap.get('id')!;
    
    // Check if a specific tab was requested via query params
    this.route.queryParams.subscribe(params => {
      if (params['tab'] === 'follow-ups') {
        this.selectedTabIndex = 0;
      } else if (params['tab'] === 'notes') {
        this.selectedTabIndex = 1;
      }
    });

    this.initForms();
    this.loadLeadData();
  }

  initForms(): void {
    this.followUpForm = this.fb.group({
      followUpDate: [new Date(), Validators.required],
      nextFollowupDate: [''],
      statusAtTime: ['', Validators.required],
      notes: ['']
    });

    this.noteForm = this.fb.group({
      noteText: ['', Validators.required]
    });
  }

  loadLeadData(): void {
    this.loading = true;
    this.leadService.getById(this.leadId).subscribe({
      next: (data) => {
        this.lead = data;
        this.followUpForm.patchValue({ statusAtTime: data.status });
        this.loadFollowUps();
        this.loadNotes();
        this.loading = false;
      },
      error: () => {
        this.toastr.error('Lead not found');
        this.goBack();
      }
    });
  }

  loadFollowUps(): void {
    this.followUpService.getByLeadId(this.leadId).subscribe(data => this.followUps = data);
  }

  loadNotes(): void {
    this.noteService.getByLeadId(this.leadId).subscribe(data => this.notes = data);
  }

  onTabChange(index: number): void {
    this.selectedTabIndex = index;
  }

  submitFollowUp(): void {
    if (this.followUpForm.invalid) return;

    this.saving = true;
    const payload = this.followUpForm.value;
    
    // Format dates to ISO strings if they are Date objects
    if (payload.followUpDate instanceof Date) {
      payload.followUpDate = payload.followUpDate.toISOString().split('T')[0];
    }
    if (payload.nextFollowupDate instanceof Date) {
      payload.nextFollowupDate = payload.nextFollowupDate.toISOString().split('T')[0];
    } else if (!payload.nextFollowupDate) {
      delete payload.nextFollowupDate;
    }

    this.followUpService.create(this.leadId, payload).subscribe({
      next: () => {
        this.toastr.success('Follow-up recorded successfully');
        this.followUpForm.reset({ followUpDate: new Date(), statusAtTime: payload.statusAtTime });
        this.loadFollowUps();
        // Reload parent lead to get updated nextFollowupDate/status
        this.leadService.getById(this.leadId).subscribe(l => this.lead = l);
        this.saving = false;
      },
      error: () => this.saving = false
    });
  }

  submitNote(): void {
    if (this.noteForm.invalid) return;

    this.saving = true;
    this.noteService.create(this.leadId, this.noteForm.value).subscribe({
      next: () => {
        this.toastr.success('Note added successfully');
        this.noteForm.reset();
        this.loadNotes();
        this.saving = false;
      },
      error: () => this.saving = false
    });
  }

  deleteNote(noteId: number): void {
    if (confirm('Are you sure you want to delete this note?')) {
      this.noteService.delete(this.leadId, noteId).subscribe({
        next: () => {
          this.toastr.success('Note deleted');
          this.loadNotes();
        }
      });
    }
  }

  openEditDialog(): void {
    const dialogRef = this.dialog.open(LeadFormDialogComponent, {
      width: '600px',
      maxHeight: '90vh',
      data: { leadId: this.leadId }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadLeadData();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/leads']);
  }
}

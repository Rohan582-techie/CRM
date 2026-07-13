import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { LeadsListComponent } from './leads-list.component';
import { LeadDetailComponent } from './lead-detail.component';
import { LeadFormDialogComponent } from './lead-form-dialog.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';

@NgModule({
  declarations: [
    LeadsListComponent,
    LeadDetailComponent,
    LeadFormDialogComponent
  ],
  imports: [
    SharedModule,
    MatExpansionModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatTooltipModule,
    RouterModule.forChild([
      { path: '', component: LeadsListComponent },
      { path: ':id', component: LeadDetailComponent }
    ])
  ]
})
export class LeadsModule { }

import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { LeadTypesComponent } from './lead-types.component';
import { LeadTypeDialogComponent } from './lead-type-dialog.component';

@NgModule({
  declarations: [LeadTypesComponent, LeadTypeDialogComponent],
  imports: [
    SharedModule,
    RouterModule.forChild([
      { path: '', component: LeadTypesComponent }
    ])
  ]
})
export class LeadTypesModule { }

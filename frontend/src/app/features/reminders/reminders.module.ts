import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { RemindersComponent } from './reminders.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@NgModule({
  declarations: [RemindersComponent],
  imports: [
    SharedModule,
    MatProgressSpinnerModule,
    RouterModule.forChild([
      { path: '', component: RemindersComponent }
    ])
  ]
})
export class RemindersModule { }

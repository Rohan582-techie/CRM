import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'displayPriority'
})
export class DisplayPriorityPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    if (value === 'NOT_A_CUSTOMER') return 'Not a Customer';
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }
}

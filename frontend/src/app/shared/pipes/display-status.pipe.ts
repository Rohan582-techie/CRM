import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'displayStatus'
})
export class DisplayStatusPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    return value.replace(/_/g, ' ').replace(/\w\S*/g, (txt) => {
      return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
  }
}

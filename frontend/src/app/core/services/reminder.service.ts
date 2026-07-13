import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { CustomerLead } from '../models/customer-lead.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ReminderService {
  private apiUrl = `${environment.apiUrl}/reminders`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  private getHeaders(): HttpHeaders {
    const user = this.authService.currentUserValue;
    return new HttpHeaders({
      'X-User-Id': user?.id?.toString() || ''
    });
  }

  getTodaysFollowups(): Observable<CustomerLead[]> {
    return this.http.get<CustomerLead[]>(`${this.apiUrl}/today`, {
      headers: this.getHeaders()
    });
  }

  getOverdueFollowups(): Observable<CustomerLead[]> {
    return this.http.get<CustomerLead[]>(`${this.apiUrl}/overdue`, {
      headers: this.getHeaders()
    });
  }
}
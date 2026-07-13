import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { FollowUp, FollowUpCreate } from '../models/follow-up.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class FollowUpService {
  constructor(private http: HttpClient, private authService: AuthService) { }

  private getHeaders(): HttpHeaders {
    const user = this.authService.currentUserValue;
    return new HttpHeaders({
      'X-User-Id': user?.id?.toString() || ''
    });
  }

  getByLeadId(leadId: number): Observable<FollowUp[]> {
    return this.http.get<FollowUp[]>(`${environment.apiUrl}/leads/${leadId}/follow-ups`, {
      headers: this.getHeaders()
    });
  }

  create(leadId: number, followUp: FollowUpCreate): Observable<FollowUp> {
    return this.http.post<FollowUp>(`${environment.apiUrl}/leads/${leadId}/follow-ups`, followUp, {
      headers: this.getHeaders()
    });
  }
}
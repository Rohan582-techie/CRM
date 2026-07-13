import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { CustomerLead, CustomerLeadCreate } from '../models/customer-lead.model';
import { PageResponse } from '../models/page-response.model';
import { LeadStatus } from '../enums/lead-status.enum';
import { Priority } from '../enums/priority.enum';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CustomerLeadService {
  private apiUrl = `${environment.apiUrl}/leads`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  private getHeaders(): HttpHeaders {
    const userId = this.authService.currentUserValue?.id;
    return new HttpHeaders().set('X-User-Id', userId?.toString() || '');
  }

  getAll(page: number = 0, size: number = 20, sort: string = 'createdDate', direction: string = 'desc'): Observable<PageResponse<CustomerLead>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort)
      .set('direction', direction);
    return this.http.get<PageResponse<CustomerLead>>(this.apiUrl, { params, headers: this.getHeaders() });
  }

  search(
    filters: {
      q?: string;
      leadTypeId?: number;
      status?: LeadStatus;
      priority?: Priority;
      city?: string;
      visitDateFrom?: string;
      visitDateTo?: string;
      followupDateFrom?: string;
      followupDateTo?: string;
    },
    page: number = 0, size: number = 20, sort: string = 'createdDate', direction: string = 'desc'
  ): Observable<PageResponse<CustomerLead>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort)
      .set('direction', direction);

    if (filters.q) params = params.set('q', filters.q);
    if (filters.leadTypeId) params = params.set('leadTypeId', filters.leadTypeId.toString());
    if (filters.status) params = params.set('status', filters.status);
    if (filters.priority) params = params.set('priority', filters.priority);
    if (filters.city) params = params.set('city', filters.city);
    if (filters.visitDateFrom) params = params.set('visitDateFrom', filters.visitDateFrom);
    if (filters.visitDateTo) params = params.set('visitDateTo', filters.visitDateTo);
    if (filters.followupDateFrom) params = params.set('followupDateFrom', filters.followupDateFrom);
    if (filters.followupDateTo) params = params.set('followupDateTo', filters.followupDateTo);

    return this.http.get<PageResponse<CustomerLead>>(`${this.apiUrl}/search`, { params, headers: this.getHeaders() });
  }

  getById(id: number): Observable<CustomerLead> {
    return this.http.get<CustomerLead>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  create(lead: CustomerLeadCreate): Observable<CustomerLead> {
    return this.http.post<CustomerLead>(this.apiUrl, lead, { headers: this.getHeaders() });
  }

  update(id: number, lead: CustomerLeadCreate): Observable<CustomerLead> {
    return this.http.put<CustomerLead>(`${this.apiUrl}/${id}`, lead, { headers: this.getHeaders() });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
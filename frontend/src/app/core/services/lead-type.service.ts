import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { LeadType } from '../models/lead-type.model';

@Injectable({
  providedIn: 'root'
})
export class LeadTypeService {
  private apiUrl = `${environment.apiUrl}/lead-types`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<LeadType[]> {
    return this.http.get<LeadType[]>(this.apiUrl);
  }

  getActive(): Observable<LeadType[]> {
    return this.http.get<LeadType[]>(`${this.apiUrl}/active`);
  }

  getById(id: number): Observable<LeadType> {
    return this.http.get<LeadType>(`${this.apiUrl}/${id}`);
  }

  create(leadType: LeadType): Observable<LeadType> {
    return this.http.post<LeadType>(this.apiUrl, leadType);
  }

  update(id: number, leadType: LeadType): Observable<LeadType> {
    return this.http.put<LeadType>(`${this.apiUrl}/${id}`, leadType);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

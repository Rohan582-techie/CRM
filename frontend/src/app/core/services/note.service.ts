import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Note, NoteCreate } from '../models/note.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  constructor(private http: HttpClient, private authService: AuthService) { }

  private getHeaders(): HttpHeaders {
    const user = this.authService.currentUserValue;
    return new HttpHeaders({
      'X-User-Id': user?.id?.toString() || ''
    });
  }

  getByLeadId(leadId: number): Observable<Note[]> {
    return this.http.get<Note[]>(`${environment.apiUrl}/leads/${leadId}/notes`, {
      headers: this.getHeaders()
    });
  }

  create(leadId: number, note: NoteCreate): Observable<Note> {
    return this.http.post<Note>(`${environment.apiUrl}/leads/${leadId}/notes`, note, {
      headers: this.getHeaders()
    });
  }

  delete(leadId: number, noteId: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/leads/${leadId}/notes/${noteId}`, {
      headers: this.getHeaders()
    });
  }
}
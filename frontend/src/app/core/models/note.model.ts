export interface Note {
  id: number;
  customerLeadId: number;
  noteText: string;
  createdBy?: string;
  createdDate: string;
}

export interface NoteCreate {
  noteText: string;
  createdBy?: string;
}

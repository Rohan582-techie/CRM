import { LeadStatus } from '../enums/lead-status.enum';

export interface FollowUp {
  id: number;
  customerLeadId: number;
  followUpDate: string;
  notes?: string;
  nextFollowupDate?: string;
  statusAtTime: LeadStatus;
  createdBy?: string;
  createdDate: string;
}

export interface FollowUpCreate {
  followUpDate: string;
  notes?: string;
  nextFollowupDate?: string;
  statusAtTime: LeadStatus;
  createdBy?: string;
}

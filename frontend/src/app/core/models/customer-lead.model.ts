import { LeadStatus } from '../enums/lead-status.enum';
import { Priority } from '../enums/priority.enum';

export interface CustomerLead {
  id: number;
  customerName: string;
  mobile: string;
  alternateNumber?: string;
  email?: string;
  leadTypeId: number;
  leadTypeName: string;
  city?: string;
  address?: string;
  requirement?: string;
  leadSource?: string;
  assignedExecutive?: string;
  discussionDetails?: string;
  visitDate?: string;
  nextFollowupDate?: string;
  status: LeadStatus;
  priority: Priority;
  createdDate: string;
  updatedDate: string;
}

export interface CustomerLeadCreate {
  customerName: string;
  mobile: string;
  alternateNumber?: string;
  email?: string;
  leadTypeId: number;
  city?: string;
  address?: string;
  requirement?: string;
  leadSource?: string;
  assignedExecutive?: string;
  discussionDetails?: string;
  visitDate?: string;
  nextFollowupDate?: string;
  status: LeadStatus;
  priority: Priority;
}

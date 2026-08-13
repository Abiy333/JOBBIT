export type ApplicationStatus =
  | 'APPLIED'
  | 'SCREENING'
  | 'INTERVIEWING'
  | 'OFFER'
  | 'REJECTED';

export type FollowUpStatus = 'OVERDUE' | 'DUE_TODAY' | 'UPCOMING' | 'COMPLETED';

export interface JobApplication {
  id: string;
  companyName: string;
  roleTitle: string;
  jobUrl?: string;
  status: ApplicationStatus;
  appliedDate: Date;
  targetFollowUpDate: Date;
  lastFollowedUpAt?: Date;
  salaryRange?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
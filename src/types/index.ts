export type UserRole = 'admin' | 'faculty' | 'student';

export interface User {
  uid: string;
  fullname: string;
  email: string;
  role: UserRole;
  department?: string;
  expertise?: string;
  avatarUrl?: string;
}

export type GroupStatus = 'proposal' | 'chapter' | 'mock' | 'final' | 'revision' | 'completed';

export interface Group {
  id: string;
  title: string;
  memberIds: string[];
  adviserId: string;
  status: GroupStatus;
  createdAt: string;
}

export type ScheduleStatus = 'scheduled' | 'completed' | 'cancelled';

export interface Schedule {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  roomId: string;
  panelIds: string[];
  groupId: string;
  status: ScheduleStatus;
}

export type Verdict = 'Passed' | 'Passed with Revisions' | 'Failed';

export interface Evaluation {
  id: string;
  scheduleId: string;
  evaluatorId: string;
  scores: {
    presentation: number;
    documentation: number;
    technicalQuality: number;
    innovation: number;
    qaResponse: number;
    overallPerformance: number;
  };
  remarks: string;
  verdict: Verdict;
  createdAt: string;
}

export type DocumentType = 'manuscript' | 'revision' | 'plagiarism' | 'requirements';
export type DocumentStatus = 'pending' | 'approved' | 'rejected';

export interface Document {
  id: string;
  groupId: string;
  fileUrl: string;
  fileName: string;
  type: DocumentType;
  status: DocumentStatus;
  uploadedAt: string;
  version: number;
  comment?: string;
}

export interface SystemLog {
  id: string;
  action: string;
  userId: string;
  timestamp: string;
  details: any;
}

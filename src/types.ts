export type Language = 'BM' | 'EN';

export type AppView = 'dashboard' | 'calculator' | 'slip' | 'staff';

export type DayType = 'weekday' | 'rest' | 'public';

export type StaffStatus = 'completed' | 'pending';

export type AvatarTone = 'blue' | 'green' | 'amber' | 'neutral';

export interface OvertimeSession {
  id: string;
  date: string; // YYYY-MM-DD
  dayType: DayType;
  hours: number;
  startTime?: string;
  endTime?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  hourlyRate: number;
  avatarTone: AvatarTone;
  status: StaffStatus;
  referenceNo: string;
  sessions: OvertimeSession[];
}

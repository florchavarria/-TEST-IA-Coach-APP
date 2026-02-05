export enum View {
  LANDING = 'LANDING',
  COACH_DASHBOARD = 'COACH_DASHBOARD',
  CLASS_DETAIL = 'CLASS_DETAIL',
  STUDENT_DASHBOARD = 'STUDENT_DASHBOARD',
  BOOKING = 'BOOKING',
  PAYMENTS = 'PAYMENTS',
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  status: 'PAGADO' | 'PENDIENTE';
  plan: string;
  present: boolean;
}

export interface ClassSession {
  id: string;
  title: string;
  time: string;
  location: string;
  capacity: number;
  enrolled: number;
  coach: string;
  coachAvatar: string;
  duration: string;
  image: string;
  type: 'AVAILABLE' | 'RESERVED' | 'FULL';
}

export enum UserRole {
  MENTOR = 'MENTOR',
  MENTEE = 'MENTEE',
}

export interface User {
  user_id: string;
  role: UserRole;
  name: string;
  timezone: string;
}

/**
 * TypeScript type definitions for the application
 */

export interface User {
  id: number;
  name: string;
  email?: string;
  created_at: string;
}

export interface Attendance {
  id: number;
  user_id: number;
  name: string;
  date: string;
  time: string;
  timestamp: string;
}

export interface RecognitionResult {
  recognized: boolean;
  name?: string;
  user_id?: number;
  confidence?: number;
}

export interface Stats {
  total_users: number;
  total_attendance: number;
  today_attendance: number;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthToken {
  access_token: string;
  token_type: string;
}

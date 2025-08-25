
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee';
  requiredHours: number;
  avatar: string;
}

export interface WorkLog {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
}

export interface Todo {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  task: string;
  isCompleted: boolean;
}

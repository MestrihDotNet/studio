
export interface User {
  id: string;
  name: string;
  username: string;
  password?: string; // Optional for security reasons on the client
  role: 'admin' | 'employee';
  requiredHours: number; // monthly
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

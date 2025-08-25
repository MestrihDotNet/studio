
import { User, WorkLog, Todo } from './types';
import { subDays, format } from 'date-fns';

const today = new Date();

export const users: User[] = [
  { id: '1', name: 'Admin Boss', username: 'admin', password: 'password', role: 'admin', requiredHours: 160, avatar: 'https://picsum.photos/id/1005/100/100' },
];

export const workLogs: WorkLog[] = [];

export const todos: Todo[] = [];

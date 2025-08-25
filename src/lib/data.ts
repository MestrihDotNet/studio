
import { User, WorkLog, Todo } from './types';
import { subDays, format } from 'date-fns';

const today = new Date();

export const users: User[] = [
  { id: '1', name: 'Admin Boss', username: 'admin', password: 'password', role: 'admin', requiredHours: 40, avatar: 'https://picsum.photos/id/1005/100/100' },
  { id: '2', name: 'Alice Smith', username: 'alice', password: 'password', role: 'employee', requiredHours: 160, avatar: 'https://picsum.photos/id/1027/100/100' },
  { id: '3', name: 'Bob Johnson', username: 'bob', password: 'password', role: 'employee', requiredHours: 140, avatar: 'https://picsum.photos/id/1011/100/100' },
  { id: '4', name: 'Charlie Brown', username: 'charlie', password: 'password', role: 'employee', requiredHours: 160, avatar: 'https://picsum.photos/id/1012/100/100' },
];

export const workLogs: WorkLog[] = [
  // Alice's logs
  { id: '101', userId: '2', date: format(subDays(today, 1), 'yyyy-MM-dd'), startTime: '09:00', endTime: '17:00' },
  { id: '102', userId: '2', date: format(subDays(today, 2), 'yyyy-MM-dd'), startTime: '09:05', endTime: '17:30' },
  { id: '103', userId: '2', date: format(subDays(today, 3), 'yyyy-MM-dd'), startTime: '08:55', endTime: '16:50' },
  { id: '104', userId: '2', date: format(subDays(today, 4), 'yyyy-MM-dd'), startTime: '09:00', endTime: '18:00' },
  { id: '105', userId: '2', date: format(subDays(today, 5), 'yyyy-MM-dd'), startTime: '09:15', endTime: '17:00' },
  { id: '106', userId: '2', date: format(subDays(today, 8), 'yyyy-MM-dd'), startTime: '09:00', endTime: '17:00' },

  // Bob's logs
  { id: '201', userId: '3', date: format(subDays(today, 1), 'yyyy-MM-dd'), startTime: '10:00', endTime: '18:00' },
  { id: '202', userId: '3', date: format(subDays(today, 2), 'yyyy-MM-dd'), startTime: '10:00', endTime: '17:00' },
  { id: '203', userId: '3', date: format(subDays(today, 3), 'yyyy-MM-dd'), startTime: '09:30', endTime: '17:00' },
  { id: '204', userId: '3', date: format(subDays(today, 4), 'yyyy-MM-dd'), startTime: '10:15', endTime: '17:45' },
];

export const todos: Todo[] = [
  { id: '301', userId: '2', date: format(today, 'yyyy-MM-dd'), task: 'Prepare weekly report', isCompleted: false },
  { id: '302', userId: '2', date: format(today, 'yyyy-MM-dd'), task: 'Follow up with client X', isCompleted: false },
  { id: '303', userId: '2', date: format(subDays(today, 1), 'yyyy-MM-dd'), task: 'Deploy new feature', isCompleted: true },
  { id: '304', userId: '3', date: format(today, 'yyyy-MM-dd'), task: 'Design new landing page mockups', isCompleted: false },
];

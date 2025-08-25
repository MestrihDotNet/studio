import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { differenceInMinutes } from "date-fns"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateHours(startTime: string, endTime: string): number {
  if (!startTime || !endTime) return 0;
  
  const [startHour, startMinute] = startTime.split(':').map(Number);
  const [endHour, endMinute] = endTime.split(':').map(Number);

  const startDate = new Date(0);
  startDate.setHours(startHour, startMinute);

  const endDate = new Date(0);
  endDate.setHours(endHour, endMinute);

  if (endDate < startDate) {
    endDate.setDate(endDate.getDate() + 1);
  }

  const minutes = differenceInMinutes(endDate, startDate);
  return parseFloat((minutes / 60).toFixed(2));
}

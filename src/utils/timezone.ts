import { format, toZonedTime } from 'date-fns-tz';
import { TeamMember } from '../types';

export const formatTimeInTimezone = (date: Date, timezone: string): string => {
  const zonedDate = toZonedTime(date, timezone);
  return format(zonedDate, 'HH:mm:ss');
};

export const formatDateInTimezone = (date: Date, timezone: string): string => {
  const zonedDate = toZonedTime(date, timezone);
  return format(zonedDate, 'yyyy-MM-dd');
};

export const formatDateTimeInTimezone = (date: Date, timezone: string): string => {
  const zonedDate = toZonedTime(date, timezone);
  return format(zonedDate, 'yyyy-MM-dd HH:mm:ss');
};

export const getTimezoneOffset = (timezone: string): string => {
  try {
    const now = new Date();
    const zonedDate = toZonedTime(now, timezone);
    const offsetMinutes = (zonedDate.getTime() - now.getTime()) / 60000;
    const hours = Math.floor(Math.abs(offsetMinutes) / 60);
    const minutes = Math.abs(offsetMinutes) % 60;
    const sign = offsetMinutes >= 0 ? '+' : '-';
    return `UTC${sign}${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  } catch {
    return 'UTC+00:00';
  }
};

export const isWorkingHours = (
  member: TeamMember,
  date: Date = new Date()
): boolean => {
  try {
    const zonedDate = toZonedTime(date, member.timezone);
    const currentTime = format(zonedDate, 'HH:mm');
    
    const [startHour, startMinute] = member.workingHours.start.split(':').map(Number);
    const [endHour, endMinute] = member.workingHours.end.split(':').map(Number);
    const [currentHour, currentMinute] = currentTime.split(':').map(Number);
    
    const currentTotalMinutes = currentHour * 60 + currentMinute;
    const startTotalMinutes = startHour * 60 + startMinute;
    const endTotalMinutes = endHour * 60 + endMinute;
    
    return currentTotalMinutes >= startTotalMinutes && currentTotalMinutes <= endTotalMinutes;
  } catch {
    return false;
  }
};

export const getAllTimezones = (): string[] => {
  try {
    // Try to use supportedValuesOf if available
    if ('supportedValuesOf' in Intl) {
      return (Intl as any).supportedValuesOf('timeZone');
    }
  } catch {
    // Fallback to common timezones
  }
  
  // Fallback to common timezones
  return [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Dubai',
    'Asia/Shanghai',
    'Asia/Tokyo',
    'Asia/Singapore',
    'Australia/Sydney',
    'Pacific/Auckland'
  ];
};

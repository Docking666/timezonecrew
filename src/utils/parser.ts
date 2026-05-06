import { toZonedTime } from 'date-fns-tz';
import { ParsedEvent, ParsedSchedule, TeamMember } from '../types';

const datePatterns = [
  /(\d{4})[-/](\d{1,2})[-/](\d{1,2})/,
  /(\d{1,2})[-/](\d{1,2})[-/](\d{4})/,
  /(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})/i,
  /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2}),?\s*(\d{4})/i,
];

const timePatterns = [
  /(\d{1,2}):(\d{2})\s*(am|pm)?/i,
  /(\d{1,2})\s*(am|pm)/i,
];

const monthMap: { [key: string]: number } = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
};

export const parseScheduleText = (
  text: string,
  members: TeamMember[]
): ParsedSchedule | null => {
  if (!text.trim()) return null;

  const events: ParsedEvent[] = [];
  const lines = text.split('\n').filter(line => line.trim());

  for (const line of lines) {
    const event = parseSingleLine(line, members);
    if (event) {
      events.push(event);
    }
  }

  if (events.length === 0) {
    return null;
  }

  return {
    events,
    rawText: text
  };
};

const parseSingleLine = (
  line: string,
  members: TeamMember[]
): ParsedEvent | null => {
  let date: Date | null = null;
  let time: { hour: number; minute: number } | null = null;

  for (const pattern of datePatterns) {
    const match = line.match(pattern);
    if (match) {
      date = parseDateMatch(match);
      if (date) break;
    }
  }

  if (!date) {
    date = new Date();
  }

  for (const pattern of timePatterns) {
    const match = line.match(pattern);
    if (match) {
      time = parseTimeMatch(match);
      if (time) break;
    }
  }

  if (!time) {
    time = { hour: 9, minute: 0 };
  }

  const startTime = new Date(date);
  startTime.setHours(time.hour, time.minute, 0, 0);

  const localTimes: { [memberId: string]: Date } = {};
  for (const member of members) {
    try {
      const memberDate = toZonedTime(startTime, member.timezone);
      localTimes[member.id] = memberDate;
    } catch (e) {
      localTimes[member.id] = startTime;
    }
  }

  return {
    originalText: line,
    startTime,
    localTimes
  };
};

const parseDateMatch = (match: RegExpMatchArray): Date | null => {
  try {
    let year: number, month: number, day: number;

    if (match[1].length === 4) {
      year = parseInt(match[1]);
      month = parseInt(match[2]);
      day = parseInt(match[3]);
    } else if (match[3] && match[3].length === 4) {
      year = parseInt(match[3]);
      if (/[a-z]/i.test(match[2])) {
        month = monthMap[match[2].toLowerCase().slice(0, 3)];
        day = parseInt(match[1]);
      } else {
        month = parseInt(match[1]);
        day = parseInt(match[2]);
      }
    } else if (match[3] && /[a-z]/i.test(match[1])) {
      year = parseInt(match[3]);
      month = monthMap[match[1].toLowerCase().slice(0, 3)];
      day = parseInt(match[2]);
    } else {
      return null;
    }

    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return new Date(year, month - 1, day);
    }
  } catch (e) {
    return null;
  }

  return null;
};

const parseTimeMatch = (match: RegExpMatchArray): { hour: number; minute: number } | null => {
  try {
    let hour = parseInt(match[1]);
    let minute = match[2] ? parseInt(match[2]) : 0;
    const period = match[3]?.toLowerCase();

    if (period === 'pm' && hour !== 12) {
      hour += 12;
    } else if (period === 'am' && hour === 12) {
      hour = 0;
    }

    if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
      return { hour, minute };
    }
  } catch (e) {
    return null;
  }

  return null;
};

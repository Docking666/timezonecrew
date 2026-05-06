export interface TeamMember {
  id: string;
  name: string;
  timezone: string;
  avatar?: string;
  workingHours: {
    start: string;
    end: string;
  };
}

export interface ParsedEvent {
  originalText: string;
  startTime: Date;
  endTime?: Date;
  localTimes: { [memberId: string]: Date };
}

export interface ParsedSchedule {
  events: ParsedEvent[];
  rawText: string;
}

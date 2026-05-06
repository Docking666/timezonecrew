import { create } from 'zustand';
import { TeamMember, ParsedSchedule } from '../types';

interface AppState {
  members: TeamMember[];
  currentTime: Date;
  parsedSchedule: ParsedSchedule | null;
  shareId: string | null;
  addMember: (member: Omit<TeamMember, 'id'>) => void;
  removeMember: (id: string) => void;
  updateMember: (id: string, member: Partial<TeamMember>) => void;
  setCurrentTime: (time: Date) => void;
  setParsedSchedule: (schedule: ParsedSchedule | null) => void;
  setShareId: (id: string | null) => void;
  initializeDemoData: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  members: [],
  currentTime: new Date(),
  parsedSchedule: null,
  shareId: null,

  addMember: (member) =>
    set((state) => ({
      members: [
        ...state.members,
        {
          ...member,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        },
      ],
    })),

  removeMember: (id) =>
    set((state) => ({
      members: state.members.filter((m) => m.id !== id),
    })),

  updateMember: (id, updatedMember) =>
    set((state) => ({
      members: state.members.map((m) =>
        m.id === id ? { ...m, ...updatedMember } : m
      ),
    })),

  setCurrentTime: (time) => set({ currentTime: time }),

  setParsedSchedule: (schedule) => set({ parsedSchedule: schedule }),

  setShareId: (id) => set({ shareId: id }),

  initializeDemoData: () =>
    set({
      members: [
        {
          id: '1',
          name: 'Alice',
          timezone: 'America/New_York',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
          workingHours: { start: '09:00', end: '18:00' },
        },
        {
          id: '2',
          name: 'Bob',
          timezone: 'Europe/London',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
          workingHours: { start: '09:00', end: '18:00' },
        },
        {
          id: '3',
          name: 'Charlie',
          timezone: 'Asia/Tokyo',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
          workingHours: { start: '09:00', end: '18:00' },
        },
        {
          id: '4',
          name: 'Diana',
          timezone: 'Asia/Shanghai',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana',
          workingHours: { start: '09:00', end: '18:00' },
        },
      ],
    }),
}));

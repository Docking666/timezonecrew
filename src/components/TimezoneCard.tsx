import React from 'react';
import { TeamMember } from '../types';
import { useAppStore } from '../store/useAppStore';
import { formatTimeInTimezone, getTimezoneOffset, isWorkingHours, formatDateInTimezone } from '../utils/timezone';
import { X } from 'lucide-react';

interface TimezoneCardProps {
  member: TeamMember;
  index: number;
}

export const TimezoneCard: React.FC<TimezoneCardProps> = ({ member, index }) => {
  const { currentTime, removeMember } = useAppStore();
  const time = formatTimeInTimezone(currentTime, member.timezone);
  const date = formatDateInTimezone(currentTime, member.timezone);
  const offset = getTimezoneOffset(member.timezone);
  const isWorking = isWorkingHours(member, currentTime);

  const colors = [
    { primary: '#ff00ff', secondary: '#ff00aa' },
    { primary: '#00ffff', secondary: '#00ff88' },
    { primary: '#00ff88', secondary: '#8b5cf6' },
    { primary: '#ff00aa', secondary: '#ff00ff' },
  ];
  const colorSet = colors[index % colors.length];

  return (
    <div 
      className="glass rounded-lg p-4 relative overflow-hidden group"
      style={{
        border: `1px solid ${colorSet.primary}`,
        boxShadow: `0 0 10px ${colorSet.primary}33, inset 0 0 10px ${colorSet.primary}11`
      }}
    >
      <div className="absolute inset-0 opacity-10" style={{ background: `linear-gradient(135deg, ${colorSet.primary}22, transparent)` }} />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ 
                border: `2px solid ${colorSet.primary}`,
                boxShadow: `0 0 10px ${colorSet.primary}66`
              }}
            >
              {member.avatar ? (
                <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full" />
              ) : (
                <span className="font-orbitron text-lg" style={{ color: colorSet.primary }}>
                  {member.name[0]}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-orbitron text-lg font-bold text-white">{member.name}</h3>
              <p className="font-mono text-sm" style={{ color: colorSet.secondary }}>{offset}</p>
            </div>
          </div>
          <button
            onClick={() => removeMember(member.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded"
          >
            <X size={18} className="text-red-400" />
          </button>
        </div>

        <div className="mb-3">
          <div 
          className="font-orbitron text-3xl font-bold animate-pulse-slow"
          style={{ 
            color: colorSet.primary,
            textShadow: `0 0 20px ${colorSet.primary}66`
          }}
        >
          {time}
        </div>
        <div className="font-mono text-gray-400 text-sm">{date}</div>
      </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">
            {member.timezone.split('/').pop()}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">
              {member.workingHours.start} - {member.workingHours.end}
            </span>
            <div 
              className={`w-2 h-2 rounded-full ${isWorking ? 'bg-green-400' : 'bg-gray-600'}`}
              style={{ boxShadow: isWorking ? '0 0 10px #00ff88' : 'none' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

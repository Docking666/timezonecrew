import React, { useMemo } from 'react';
import { TeamMember } from '../types';
import { isWorkingHours } from '../utils/timezone';
import { useAppStore } from '../store/useAppStore';

interface FreeTimeHeatmapProps {
  members: TeamMember[];
}

export const FreeTimeHeatmap: React.FC<FreeTimeHeatmapProps> = ({ members }) => {
  const { currentTime } = useAppStore();
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const overlapData = useMemo(() => {
    return hours.map((hour) => {
      let count = 0;
      members.forEach((member) => {
        const [startHour] = member.workingHours.start.split(':').map(Number);
        const [endHour] = member.workingHours.end.split(':').map(Number);
        if (hour >= startHour && hour < endHour) {
          count++;
        }
      });
      return count;
    });
  }, [hours, members]);

  const getColor = (count: number, total: number) => {
    const ratio = total > 0 ? count / total : 0;
    if (ratio === 0) return '#1a1a1a';
    if (ratio < 0.3) return '#ff00ff44';
    if (ratio < 0.6) return '#ff00ff88';
    if (ratio < 0.9) return '#00ffff88';
    return '#00ff88';
  };

  return (
    <div className="glass rounded-xl p-6" style={{ border: '1px solid #00ff88', boxShadow: '0 0 20px #00ff8822' }}>
      <h3 className="font-orbitron text-xl font-bold mb-4 text-cyber-cyan" style={{ textShadow: '0 0 15px #00ff8866' }}>
        FREE TIME OVERLAP
      </h3>

      <div className="space-y-4">
        <div className="flex gap-1">
          {hours.map((hour) => (
            <div key={hour} className="flex-1 text-center">
              <span className="font-mono text-xs text-gray-500">
                {hour.toString().padStart(2, '0')}:00
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-1">
          {hours.map((hour) => (
            <div
              key={hour}
              className="flex-1 h-8 rounded transition-all hover:scale-110"
              style={{
                backgroundColor: getColor(overlapData[hour], members.length),
                boxShadow: overlapData[hour] === members.length && members.length > 0
                  ? '0 0 10px #00ff88'
                  : 'none'
              }}
            />
          ))}
        </div>

        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: '#00ff88' }} />
              <span className="font-mono text-xs text-gray-400">All Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: '#00ffff88' }} />
              <span className="font-mono text-xs text-gray-400">Most Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: '#ff00ff44' }} />
              <span className="font-mono text-xs text-gray-400">Few Available</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-700">
          <h4 className="font-mono text-sm text-gray-400 mb-3">INDIVIDUAL STATUS:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {members.map((member, index) => {
              const working = isWorkingHours(member, currentTime);
              const colors = ['#ff00ff', '#00ffff', '#00ff88', '#ff00aa'];
              const color = colors[index % colors.length];
              return (
                <div key={member.id} className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${working ? 'bg-green-400' : 'bg-gray-600'}`}
                    style={{ boxShadow: working ? `0 0 8px ${color}` : 'none' }}
                  />
                  <span className="font-mono text-sm" style={{ color }}>
                    {member.name}
                  </span>
                  <span className="font-mono text-xs text-gray-500">
                    {working ? 'Online' : 'Offline'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

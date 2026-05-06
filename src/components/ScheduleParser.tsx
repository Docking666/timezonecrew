import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { parseScheduleText } from '../utils/parser';
import { formatDateTimeInTimezone } from '../utils/timezone';

export const ScheduleParser: React.FC = () => {
  const { members, parsedSchedule, setParsedSchedule } = useAppStore();
  const [text, setText] = useState('');

  const handleParse = () => {
    const result = parseScheduleText(text, members);
    setParsedSchedule(result);
  };

  const handleClear = () => {
    setText('');
    setParsedSchedule(null);
  };

  return (
    <div className="glass rounded-xl p-6" style={{ border: '1px solid #00ffff', boxShadow: '0 0 20px #00ffff22' }}>
      <h3 className="font-orbitron text-xl font-bold mb-4 text-cyber-blue" style={{ textShadow: '0 0 15px #00ffff66' }}>
        SCHEDULE PARSER
      </h3>

      <div className="mb-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your schedule here...
Example:
Meeting on 2024-01-15 at 2:00 PM
Team sync Dec 20 10:00 AM"
          className="w-full h-32 bg-cyber-dark border border-cyber-blue/50 rounded px-4 py-3 text-white font-mono focus:outline-none focus:border-cyber-blue focus:shadow-[0_0_10px_#00ffff44] transition-all resize-none"
        />
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={handleParse}
          className="flex-1 cyber-btn bg-cyber-blue/20 hover:bg-cyber-blue/30 border border-cyber-blue text-cyber-blue font-orbitron font-bold py-2 rounded transition-all"
          style={{ boxShadow: '0 0 10px #00ffff44' }}
        >
          PARSE SCHEDULE
        </button>
        <button
          onClick={handleClear}
          className="cyber-btn bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600 text-gray-300 font-orbitron font-bold py-2 px-4 rounded transition-all"
        >
          CLEAR
        </button>
      </div>

      {parsedSchedule && parsedSchedule.events.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-mono text-sm text-gray-400 mb-2">PARSED EVENTS:</h4>
          {parsedSchedule.events.map((event, index) => (
            <div key={index} className="border border-cyber-cyan/30 rounded-lg p-4 bg-cyber-dark/50">
              <p className="font-mono text-white mb-3">{event.originalText}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {members.map((member) => (
                  <div key={member.id} className="flex items-center gap-2 text-sm">
                    <span className="font-orbitron text-cyber-pink">{member.name}:</span>
                    <span className="font-mono text-cyber-blue">
                      {event.localTimes[member.id] 
                        ? formatDateTimeInTimezone(event.localTimes[member.id], member.timezone)
                        : 'N/A'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {parsedSchedule && parsedSchedule.events.length === 0 && (
        <div className="text-center text-gray-400 font-mono">
          No events could be parsed from the text.
        </div>
      )}
    </div>
  );
};

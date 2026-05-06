import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { getAllTimezones } from '../utils/timezone';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddMemberModal: React.FC<AddMemberModalProps> = ({ isOpen, onClose }) => {
  const { addMember } = useAppStore();
  const [name, setName] = useState('');
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');
  const allTimezones = getAllTimezones();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addMember({
      name: name.trim(),
      timezone,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name.trim())}`,
      workingHours: {
        start: startTime,
        end: endTime
      }
    });

    setName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass rounded-xl p-6 w-full max-w-md mx-4" style={{ border: '1px solid #ff00ff', boxShadow: '0 0 30px #ff00ff33' }}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="font-orbitron text-2xl font-bold mb-6 text-cyber-pink" style={{ textShadow: '0 0 20px #ff00ff66' }}>
          ADD TEAM MEMBER
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">NAME</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              className="w-full bg-cyber-dark border border-cyber-pink/50 rounded px-4 py-3 text-white font-mono focus:outline-none focus:border-cyber-pink focus:shadow-[0_0_10px_#ff00ff44] transition-all"
              required
            />
          </div>

          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">TIMEZONE</label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full bg-cyber-dark border border-cyber-blue/50 rounded px-4 py-3 text-white font-mono focus:outline-none focus:border-cyber-blue focus:shadow-[0_0_10px_#00ffff44] transition-all"
            >
              {allTimezones.map((tz) => (
                <option key={tz} value={tz}>{tz}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-sm text-gray-400 mb-2">START TIME</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-cyber-dark border border-cyber-cyan/50 rounded px-4 py-3 text-white font-mono focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_#00ff8844] transition-all"
              />
            </div>
            <div>
              <label className="block font-mono text-sm text-gray-400 mb-2">END TIME</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-cyber-dark border border-cyber-cyan/50 rounded px-4 py-3 text-white font-mono focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_#00ff8844] transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full cyber-btn bg-cyber-pink/20 hover:bg-cyber-pink/30 border border-cyber-pink text-cyber-pink font-orbitron font-bold py-3 rounded transition-all"
            style={{ boxShadow: '0 0 15px #ff00ff44' }}
          >
            ADD MEMBER
          </button>
        </form>
      </div>
    </div>
  );
};

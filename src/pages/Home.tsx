import React, { useState, useEffect } from 'react';
import { Plus, Share2 } from 'lucide-react';
import { Globe3D } from '../components/Globe3D';
import { TimezoneCard } from '../components/TimezoneCard';
import { ScheduleParser } from '../components/ScheduleParser';
import { FreeTimeHeatmap } from '../components/FreeTimeHeatmap';
import { AddMemberModal } from '../components/AddMemberModal';
import { useAppStore } from '../store/useAppStore';
import { useTimezone } from '../hooks/useTimezone';

export const Home: React.FC = () => {
  const { members, currentTime, initializeDemoData } = useAppStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useTimezone();

  useEffect(() => {
    if (members.length === 0) {
      initializeDemoData();
    }
  }, [members.length, initializeDemoData]);

  const handleShare = () => {
    const shareUrl = `${window.location.origin}?data=${encodeURIComponent(JSON.stringify(members))}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen cyber-bg relative">
      <div className="absolute inset-0 scanlines pointer-events-none z-50 opacity-30" />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <header className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="font-orbitron text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyber-pink via-cyber-blue to-cyber-cyan"
                style={{ textShadow: '0 0 40px #ff00ff44' }}>
                TIMEZONECREW
              </h1>
              <p className="font-mono text-gray-400 mt-2">
                Global team collaboration made simple
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="cyber-btn flex items-center gap-2 bg-cyber-blue/20 hover:bg-cyber-blue/30 border border-cyber-blue text-cyber-blue font-orbitron font-bold py-2 px-4 rounded transition-all"
                style={{ boxShadow: '0 0 15px #00ffff33' }}
              >
                <Share2 size={18} />
                {copied ? 'COPIED!' : 'SHARE'}
              </button>
              
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="cyber-btn flex items-center gap-2 bg-cyber-pink/20 hover:bg-cyber-pink/30 border border-cyber-pink text-cyber-pink font-orbitron font-bold py-2 px-4 rounded transition-all"
                style={{ boxShadow: '0 0 15px #ff00ff33' }}
              >
                <Plus size={18} />
                ADD MEMBER
              </button>
            </div>
          </div>
          
          <div className="mt-4 font-orbitron text-2xl text-cyber-cyan animate-pulse-slow"
            style={{ textShadow: '0 0 20px #00ffff66' }}>
            {currentTime.toLocaleTimeString()}
          </div>
        </header>

        <section className="mb-8">
          <div className="glass rounded-2xl p-4" style={{ border: '1px solid #ff00ff44', boxShadow: '0 0 30px #ff00ff22' }}>
            <Globe3D members={members} />
          </div>
        </section>

        <section className="mb-8">
          <h2 className="font-orbitron text-2xl font-bold mb-4 text-white" style={{ textShadow: '0 0 10px #ffffff22' }}>
            TEAM TIMEZONES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {members.map((member, index) => (
              <TimezoneCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </section>

        <section className="mb-8">
          <FreeTimeHeatmap members={members} />
        </section>

        <section>
          <ScheduleParser />
        </section>

        <footer className="mt-12 pt-6 border-t border-gray-800 text-center">
          <p className="font-mono text-gray-500 text-sm">
            TIMEZONECREW © 2024 - Built with ♥ for global teams
          </p>
        </footer>
      </div>

      <AddMemberModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};

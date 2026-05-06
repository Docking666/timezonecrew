import React, { useState, useEffect } from 'react';
import { TeamMember } from '../types';

interface Globe3DProps {
  members: TeamMember[];
}

export const Globe3D: React.FC<Globe3DProps> = ({ members }) => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const colors = ['#ff00ff', '#00ffff', '#00ff88', '#ff00aa', '#8b5cf6'];

  return (
    <div className="w-full min-h-[400px] flex items-center justify-center relative overflow-hidden cyber-bg">
      {/* Background orbits */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-64 h-64 rounded-full border-2 opacity-30"
          style={{ 
            borderColor: '#ff00ff',
            boxShadow: '0 0 30px #ff00ff44, inset 0 0 30px #ff00ff22'
          }}
        />
        <div 
          className="absolute w-80 h-80 rounded-full border-2 opacity-20"
          style={{ 
            borderColor: '#00ffff',
            boxShadow: '0 0 30px #00ffff44'
          }}
        />
        <div 
          className="absolute w-96 h-96 rounded-full border-2 opacity-10"
          style={{ 
            borderColor: '#00ff88',
            boxShadow: '0 0 30px #00ff8833'
          }}
        />
      </div>
      
      {/* Center circle */}
      <div className="absolute">
        <div 
          className="w-32 h-32 rounded-full"
          style={{
            background: 'radial-gradient(circle, #1a1a2e 0%, #0a0a0a 100%)',
            border: '2px solid #00ffff',
            boxShadow: '0 0 40px #00ffff66, inset 0 0 40px #00ffff22'
          }}
        />
      </div>
      
      {/* Rotating team members */}
      <div 
        className="relative w-80 h-80 flex items-center justify-center"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {members.map((member, index) => {
          const angle = (index / members.length) * Math.PI * 2;
          const radius = 140;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const color = colors[index % colors.length];
          
          return (
            <div
              key={member.id}
              className="absolute flex flex-col items-center"
              style={{
                transform: `translate(${x}px, ${y}px) rotate(${-rotation}deg)`,
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center border-2"
                style={{
                  backgroundColor: color,
                  borderColor: color,
                  boxShadow: `0 0 30px ${color}88, inset 0 0 20px ${color}44`,
                }}
              >
                <span className="font-orbitron text-sm font-bold text-black">
                  {member.name[0]}
                </span>
              </div>
              <span
                className="mt-2 font-mono text-sm font-bold"
                style={{ 
                  color,
                  textShadow: `0 0 10px ${color}`
                }}
              >
                {member.name}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Title */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center">
        <p className="font-orbitron text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-pink via-cyber-blue to-cyber-cyan">
          TEAM CONNECTIVITY
        </p>
        <p className="font-mono text-xs text-gray-500 mt-1">
          GLOBAL COLLABORATION NETWORK
        </p>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-6 left-6 w-20 h-20 border-l-2 border-t-2 border-cyber-pink opacity-30" />
      <div className="absolute bottom-6 right-6 w-20 h-20 border-r-2 border-b-2 border-cyber-blue opacity-30" />
    </div>
  );
};

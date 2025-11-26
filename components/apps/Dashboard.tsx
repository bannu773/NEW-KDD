import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Recharts } from 'recharts'; // Dummy import as requested, but actually using HTML/CSS for visuals if recharts not strictly required by user, but let's stick to strict visuals.
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Mon', val: 40 },
  { name: 'Tue', val: 30 },
  { name: 'Wed', val: 20 },
  { name: 'Thu', val: 27 },
  { name: 'Fri', val: 18 },
  { name: 'Sat', val: 23 },
  { name: 'Sun', val: 34 },
];

export const Dashboard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".dash-card", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="dash-card bg-[#1e293b]/60 backdrop-blur border border-white/10 p-6 rounded-2xl shadow-lg">
          <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Total Users</h3>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-bold text-white">12,450</span>
            <span className="text-[#43b049] text-sm font-bold bg-[#43b049]/10 px-2 py-1 rounded">+12.5%</span>
          </div>
        </div>
        <div className="dash-card bg-[#1e293b]/60 backdrop-blur border border-white/10 p-6 rounded-2xl shadow-lg">
          <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Active Sessions</h3>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-bold text-white">843</span>
            <span className="text-[#14487f] text-sm font-bold bg-[#14487f]/20 px-2 py-1 rounded">+5.2%</span>
          </div>
        </div>
        <div className="dash-card bg-[#1e293b]/60 backdrop-blur border border-white/10 p-6 rounded-2xl shadow-lg">
          <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">System Load</h3>
          <div className="flex items-end justify-between">
            <span className="text-4xl font-bold text-white">24%</span>
            <span className="text-gray-400 text-sm font-bold bg-white/5 px-2 py-1 rounded">Normal</span>
          </div>
        </div>
      </div>

      <div className="dash-card bg-[#1e293b]/60 backdrop-blur border border-white/10 p-6 rounded-2xl shadow-lg h-96">
        <h3 className="text-xl font-bold text-white mb-6">Weekly Activity</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
            <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
            />
            <Bar dataKey="val" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#14487f' : '#43b049'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

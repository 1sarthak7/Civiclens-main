import React from 'react';
import { mockLeaderboard } from '../data/mockData';

const Leaderboard = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900">Community Leaderboard</h1>
        <p className="text-slate-500 mt-1">Top civic contributors making a difference.</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {mockLeaderboard.slice(0, 3).map((entry, i) => (
          <div key={entry.rank} className={`bg-white border rounded-2xl p-6 text-center ${i === 0 ? 'border-amber-300 shadow-lg md:order-2 md:-mt-4' : i === 1 ? 'border-slate-300 md:order-1' : 'border-orange-200 md:order-3'}`}>
            <div className={`size-16 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-black text-white ${i === 0 ? 'bg-amber-400' : i === 1 ? 'bg-slate-400' : 'bg-orange-400'}`}>
              {entry.rank}
            </div>
            <h3 className="font-bold text-lg text-slate-900">{entry.name}</h3>
            <p className="text-2xl font-black text-primary mt-1">{entry.points.toLocaleString()} <span className="text-sm text-slate-500">pts</span></p>
            <div className="flex justify-center gap-6 mt-4 text-sm text-slate-500">
              <span>{entry.reports} reports</span>
              <span>{entry.verified} verified</span>
            </div>
          </div>
        ))}
      </div>

      {/* Full Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Rank</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Contributor</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Points</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Reports</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Verified</th>
            </tr>
          </thead>
          <tbody>
            {mockLeaderboard.map(entry => (
              <tr key={entry.rank} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <span className={`size-8 rounded-full inline-flex items-center justify-center text-xs font-bold ${entry.rank <= 3 ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'}`}>{entry.rank}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm">person</span>
                    </div>
                    <span className="font-semibold text-slate-900">{entry.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-bold text-slate-900">{entry.points.toLocaleString()}</td>
                <td className="px-6 py-4 text-right text-slate-600 hidden md:table-cell">{entry.reports}</td>
                <td className="px-6 py-4 text-right text-slate-600 hidden md:table-cell">{entry.verified}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;

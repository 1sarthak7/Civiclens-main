import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockIssues } from '../data/mockData';

const statusColors = {
  pending: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-blue-100 text-blue-700',
  resolved: 'bg-green-100 text-green-700',
};
const statusLabels = { pending: 'Pending', in_progress: 'In Progress', resolved: 'Resolved' };

const CitizenDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const myIssues = mockIssues.filter(i => i.reportedBy === 'user-001');
  const resolvedCount = myIssues.filter(i => i.status === 'resolved').length;
  const activeCount = myIssues.filter(i => i.status !== 'resolved').length;

  const stats = [
    { label: 'Active Reports', value: activeCount, sub: '+1 today', icon: 'assignment', color: 'text-primary' },
    { label: 'Resolved', value: resolvedCount, sub: `+${resolvedCount} this week`, icon: 'check_circle', color: 'text-green-600' },
    { label: 'Avg. Response', value: '2.4h', sub: 'Fastest in city', icon: 'schedule', color: 'text-amber-600' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Citizen Dashboard</h1>
          <p className="text-slate-500 mt-1">Empowering change in your neighborhood, one report at a time.</p>
        </div>
        <button onClick={() => navigate('/report')} className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary/90 transition-all shadow-md">
          <span className="material-symbols-outlined">add_circle</span> Report an Issue
        </button>
      </div>

      {/* Stats + Credit Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">monitoring</span> Digital Pulse
            </h3>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Live Status</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map(s => (
              <div key={s.label} className="border border-slate-100 rounded-xl p-5">
                <p className="text-slate-500 text-sm">{s.label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <p className="text-3xl font-black text-slate-900">{s.value}</p>
                  <p className={`text-xs font-semibold ${s.color}`}>{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-amber-500">workspace_premium</span> Credit Catalyst
          </h3>
          <div className="text-center">
            <p className="text-sm text-slate-500">Current Balance</p>
            <p className="text-4xl font-black text-slate-900">{user?.points || 2450} <span className="text-primary text-lg">pts</span></p>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
              <span>NEXT REWARD: CITY PASS</span>
              <span>82%</span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: '82%' }}></div>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center">550 pts until your next reward</p>
          </div>
          <button onClick={() => navigate('/rewards')} className="w-full mt-4 py-2.5 border border-primary text-primary rounded-lg text-sm font-semibold hover:bg-primary/5 transition-colors">View Rewards</button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">Recent Activity</h3>
          <Link to="/map" className="text-primary text-sm font-semibold hover:underline">View All</Link>
        </div>
        <div className="flex flex-col divide-y divide-slate-100">
          {myIssues.map(issue => (
            <div key={issue.id} className="flex items-start gap-4 py-4 hover:bg-slate-50 -mx-4 px-4 rounded-lg transition-colors cursor-pointer" onClick={() => navigate(`/issue/${issue.id}`)}>
              <div className={`size-10 rounded-full flex items-center justify-center ${issue.status === 'resolved' ? 'bg-green-100 text-green-600' : issue.status === 'in_progress' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'}`}>
                <span className="material-symbols-outlined text-xl">{issue.status === 'resolved' ? 'check_circle' : issue.status === 'in_progress' ? 'engineering' : 'pending'}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-4">
                  <h4 className="font-semibold text-slate-900 truncate">{issue.title}</h4>
                  <span className="text-xs text-slate-400 whitespace-nowrap">{new Date(issue.updatedAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-slate-500 truncate">{issue.description}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${statusColors[issue.status]}`}>{statusLabels[issue.status]}</span>
                  {issue.pointsAwarded > 0 && (
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">+{issue.pointsAwarded} PTS EARNED</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;

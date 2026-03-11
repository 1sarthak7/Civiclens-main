import React, { useState } from 'react';
import { mockIssues } from '../data/mockData';

const statusColors = { pending: 'bg-amber-100 text-amber-700', in_progress: 'bg-blue-100 text-blue-700', resolved: 'bg-green-100 text-green-700' };
const statusLabels = { pending: 'Pending', in_progress: 'In Progress', resolved: 'Resolved' };
const priorityColors = { low: 'text-slate-500', medium: 'text-amber-600', high: 'text-red-600' };

const AdminDashboard = () => {
  const [issues, setIssues] = useState(mockIssues);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'all' ? issues : issues.filter(i => i.status === filter);
  const pending = issues.filter(i => i.status === 'pending').length;
  const inProgress = issues.filter(i => i.status === 'in_progress').length;
  const resolved = issues.filter(i => i.status === 'resolved').length;

  const updateStatus = (id, newStatus) => {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, status: newStatus, updatedAt: new Date().toISOString() } : i));
    if (selected?.id === id) setSelected({ ...selected, status: newStatus });
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage and resolve citizen reports.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total', value: issues.length, icon: 'assignment', color: 'bg-slate-100 text-slate-600' },
          { label: 'Pending', value: pending, icon: 'pending', color: 'bg-amber-100 text-amber-600' },
          { label: 'In Progress', value: inProgress, icon: 'engineering', color: 'bg-blue-100 text-blue-600' },
          { label: 'Resolved', value: resolved, icon: 'check_circle', color: 'bg-green-100 text-green-600' },
        ].map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
            <div className={`size-12 rounded-xl flex items-center justify-center ${s.color}`}>
              <span className="material-symbols-outlined">{s.icon}</span>
            </div>
            <div>
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="text-2xl font-black text-slate-900">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {['all', 'pending', 'in_progress', 'resolved'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${filter === s ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-primary/50'}`}>
            {s === 'all' ? 'All Issues' : statusLabels[s]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issue List */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">ID</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Issue</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Priority</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(issue => (
                <tr key={issue.id} className={`border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer ${selected?.id === issue.id ? 'bg-primary/5' : ''}`} onClick={() => setSelected(issue)}>
                  <td className="px-4 py-3 text-xs font-mono text-slate-400">{issue.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-sm text-slate-900 truncate max-w-[200px]">{issue.title}</p>
                    <p className="text-xs text-slate-400">{issue.reporterName}</p>
                  </td>
                  <td className={`px-4 py-3 text-xs font-bold capitalize hidden md:table-cell ${priorityColors[issue.priority]}`}>{issue.priority}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[issue.status]}`}>{statusLabels[issue.status]}</span>
                  </td>
                  <td className="px-4 py-3">
                    <select value={issue.status} onChange={e => { e.stopPropagation(); updateStatus(issue.id, e.target.value); }} onClick={e => e.stopPropagation()}
                      className="text-xs border border-slate-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-primary outline-none">
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detail Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          {selected ? (
            <div>
              <h3 className="font-bold text-lg text-slate-900 mb-4">{selected.title}</h3>
              <div className="space-y-4">
                <div><p className="text-sm text-slate-500">ID</p><p className="font-mono text-sm">{selected.id}</p></div>
                <div><p className="text-sm text-slate-500">Reported By</p><p className="font-semibold">{selected.reporterName}</p></div>
                <div><p className="text-sm text-slate-500">Location</p><p className="text-sm">{selected.location}</p></div>
                <div><p className="text-sm text-slate-500">Category</p><p className="text-sm capitalize">{selected.category}</p></div>
                <div><p className="text-sm text-slate-500">Description</p><p className="text-sm text-slate-600">{selected.description}</p></div>
                <div><p className="text-sm text-slate-500">Priority</p><p className={`text-sm font-bold capitalize ${priorityColors[selected.priority]}`}>{selected.priority}</p></div>
                <div><p className="text-sm text-slate-500">Upvotes</p><p className="font-semibold">{selected.upvotes}</p></div>
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-500 mb-2">Update Status</p>
                  <div className="flex gap-2">
                    {['pending', 'in_progress', 'resolved'].map(s => (
                      <button key={s} onClick={() => updateStatus(selected.id, s)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${selected.status === s ? 'bg-primary text-white' : 'border border-slate-300 hover:border-primary/50'}`}>
                        {statusLabels[s]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <span className="material-symbols-outlined text-4xl mb-3">touch_app</span>
              <p className="font-medium">Select an issue to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

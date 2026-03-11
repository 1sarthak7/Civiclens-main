import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { analyticsData } from '../data/mockData';

const AnalyticsDashboard = () => {
  const { monthlyReports, categoryDistribution, responseTime, districtStats } = analyticsData;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900">Analytics Dashboard</h1>
        <p className="text-slate-500 mt-1">Data-driven insights into civic engagement.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Reports (6mo)', value: '1,138', change: '+18%', icon: 'assignment' },
          { label: 'Resolution Rate', value: '87%', change: '+5%', icon: 'check_circle' },
          { label: 'Avg Response', value: '2.4h', change: '-0.4h', icon: 'schedule' },
          { label: 'Active Citizens', value: '1,240', change: '+120', icon: 'group' },
        ].map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="material-symbols-outlined text-primary">{s.icon}</span>
              <span className="text-green-600 text-xs font-bold">{s.change}</span>
            </div>
            <p className="text-2xl font-black text-slate-900">{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Reports Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-6">Monthly Reports</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyReports}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="reports" fill="#1173d4" radius={[4, 4, 0, 0]} name="Reported" />
              <Bar dataKey="resolved" fill="#10b981" radius={[4, 4, 0, 0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-6">Issue Categories</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryDistribution} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {categoryDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Response Time Trend */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-6">Response Time Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={responseTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} unit="h" />
              <Tooltip />
              <Line type="monotone" dataKey="hours" stroke="#1173d4" strokeWidth={3} dot={{ fill: '#1173d4', strokeWidth: 2, r: 5 }} name="Avg Hours" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* District Stats */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-6">District Performance</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="pb-3 text-left text-xs font-semibold text-slate-500">District</th>
                <th className="pb-3 text-right text-xs font-semibold text-slate-500">Active</th>
                <th className="pb-3 text-right text-xs font-semibold text-slate-500">Resolved</th>
                <th className="pb-3 text-right text-xs font-semibold text-slate-500">Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              {districtStats.map(d => (
                <tr key={d.district} className="border-b border-slate-50">
                  <td className="py-3 font-medium text-sm">{d.district}</td>
                  <td className="py-3 text-right text-sm text-amber-600 font-semibold">{d.active}</td>
                  <td className="py-3 text-right text-sm text-green-600 font-semibold">{d.resolved}</td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${d.satisfaction}%` }}></div>
                      </div>
                      <span className="text-sm font-semibold">{d.satisfaction}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;

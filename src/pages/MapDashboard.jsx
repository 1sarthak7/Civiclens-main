import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { mockIssues } from '../data/mockData';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const statusColors = { pending: '#f59e0b', in_progress: '#3b82f6', resolved: '#10b981' };
const statusLabels = { pending: 'Pending', in_progress: 'In Progress', resolved: 'Resolved' };

const createIcon = (status) => L.divIcon({
  className: 'custom-marker',
  html: `<div style="width:32px;height:32px;border-radius:50%;background:${statusColors[status]};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
    <span style="color:white;font-size:14px;font-weight:bold;">${status === 'resolved' ? '✓' : status === 'in_progress' ? '⏳' : '!'}</span>
  </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const MapDashboard = () => {
  const [filter, setFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState(null);

  const filtered = filter === 'all' ? mockIssues : mockIssues.filter(i => i.status === filter);
  const center = [19.076, 72.8777];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">City Map</h1>
          <p className="text-slate-500 mt-1">View reported issues across your district.</p>
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'in_progress', 'resolved'].map(s => (
            <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${filter === s ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-primary/50'}`}>
              {s === 'all' ? 'All' : statusLabels[s]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden" style={{ height: '600px' }}>
          <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }} scrollWheelZoom={true}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            {filtered.map(issue => (
              <Marker key={issue.id} position={[issue.lat, issue.lng]} icon={createIcon(issue.status)} eventHandlers={{ click: () => setSelectedIssue(issue) }}>
                <Popup>
                  <div className="min-w-[200px]">
                    <h3 className="font-bold text-sm">{issue.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{issue.location}</p>
                    <span className={`inline-block mt-2 text-xs font-semibold px-2 py-0.5 rounded-full`} style={{ backgroundColor: statusColors[issue.status] + '20', color: statusColors[issue.status] }}>
                      {statusLabels[issue.status]}
                    </span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Issue List Sidebar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 max-h-[600px] overflow-y-auto">
          <h3 className="font-bold text-lg mb-4">{filtered.length} Issues Found</h3>
          <div className="flex flex-col gap-3">
            {filtered.map(issue => (
              <div key={issue.id} onClick={() => setSelectedIssue(issue)}
                className={`p-4 rounded-xl border cursor-pointer transition-all hover:border-primary/50 ${selectedIssue?.id === issue.id ? 'border-primary bg-primary/5' : 'border-slate-200'}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-slate-400">{issue.id}</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: statusColors[issue.status] + '20', color: statusColors[issue.status] }}>
                    {statusLabels[issue.status]}
                  </span>
                </div>
                <h4 className="font-semibold text-sm text-slate-900">{issue.title}</h4>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">location_on</span> {issue.location}
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                  <span className="material-symbols-outlined text-xs">thumb_up</span> {issue.upvotes}
                  <span className="material-symbols-outlined text-xs ml-2">schedule</span> {new Date(issue.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapDashboard;

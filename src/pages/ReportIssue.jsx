import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { issueCategories } from '../data/mockData';

const ReportIssue = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState('medium');
  const [submitted, setSubmitted] = useState(false);
  const [reportId, setReportId] = useState('');

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;
  const stepLabels = ['Category', 'Details & Location', 'Evidence', 'Review & Submit'];

  const handleSubmit = () => {
    const id = 'REP-' + Math.floor(1000 + Math.random() * 9000);
    setReportId(id);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-[640px] mx-auto py-16 text-center">
        <div className="size-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-3">Report Submitted!</h1>
        <p className="text-slate-500 text-lg mb-2">Thank you for your contribution to the community.</p>
        <div className="bg-white border border-slate-200 rounded-2xl p-8 mt-8 text-left">
          <div className="grid grid-cols-2 gap-6">
            <div><p className="text-sm text-slate-500">Report ID</p><p className="font-bold text-lg">{reportId}</p></div>
            <div><p className="text-sm text-slate-500">Status</p><p className="font-bold text-primary">Under Review</p></div>
            <div><p className="text-sm text-slate-500">Category</p><p className="font-semibold capitalize">{category}</p></div>
            <div><p className="text-sm text-slate-500">Points Earned</p><p className="font-bold text-green-600">+25 pts</p></div>
          </div>
        </div>
        <div className="flex gap-4 justify-center mt-8">
          <button onClick={() => navigate('/dashboard')} className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all">Back to Dashboard</button>
          <button onClick={() => { setSubmitted(false); setStep(1); setCategory(''); setTitle(''); setDescription(''); setLocation(''); }} className="px-8 py-3 border-2 border-primary text-primary rounded-xl font-bold hover:bg-primary/5 transition-all">Report Another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[800px] mx-auto">
      <h1 className="text-3xl font-black text-slate-900 mb-2">Report a New Issue</h1>
      <p className="text-slate-500 mb-6">Help your neighborhood by reporting local problems.</p>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-bold text-primary uppercase tracking-wider">Step {step} of {totalSteps}: {stepLabels[step - 1]}</span>
          <span className="text-sm text-slate-500">{Math.round(progress)}% Complete</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Step 1: Category */}
      {step === 1 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
            <span className="size-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-black">1</span>
            Category Selection
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {issueCategories.map(cat => (
              <button key={cat.id} onClick={() => setCategory(cat.id)}
                className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all hover:border-primary/50 ${category === cat.id ? 'border-primary bg-primary/5' : 'border-slate-200'}`}>
                <span className="material-symbols-outlined text-3xl text-slate-600">{cat.icon}</span>
                <span className="text-sm font-medium">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <span className="size-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-black">2</span>
            Details & Location
          </h3>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Issue Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Brief title for the issue" className="w-full h-12 px-4 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the issue in detail (size, hazard level, etc.)..." rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Location</label>
            <input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="Enter address or landmark" className="w-full h-12 px-4 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Priority</label>
            <div className="flex gap-3">
              {['low', 'medium', 'high'].map(p => (
                <button key={p} onClick={() => setPriority(p)} className={`px-5 py-2 rounded-lg text-sm font-medium capitalize border transition-all ${priority === p ? 'bg-primary text-white border-primary' : 'border-slate-300 hover:border-primary/50'}`}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Evidence */}
      {step === 3 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
            <span className="size-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-black">3</span>
            Upload Evidence
          </h3>
          <div className="border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-4xl text-slate-400 mb-3">cloud_upload</span>
            <p className="font-semibold text-slate-700">Drop images here or click to upload</p>
            <p className="text-sm text-slate-400 mt-1">PNG, JPG up to 10MB</p>
          </div>
          <p className="text-sm text-slate-500 mt-4"><span className="material-symbols-outlined text-sm align-middle">info</span> Photos help authorities assess and prioritize issues faster.</p>
        </div>
      )}

      {/* Step 4: Review */}
      {step === 4 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
            <span className="size-8 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-black">4</span>
            Review & Submit
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div><p className="text-sm text-slate-500">Category</p><p className="font-semibold capitalize">{category || 'Not selected'}</p></div>
              <div><p className="text-sm text-slate-500">Title</p><p className="font-semibold">{title || 'Not provided'}</p></div>
              <div><p className="text-sm text-slate-500">Priority</p><p className="font-semibold capitalize">{priority}</p></div>
            </div>
            <div className="space-y-4">
              <div><p className="text-sm text-slate-500">Location</p><p className="font-semibold">{location || 'Not provided'}</p></div>
              <div><p className="text-sm text-slate-500">Description</p><p className="text-sm text-slate-700">{description || 'Not provided'}</p></div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined text-green-600">emoji_events</span>
            <p className="text-sm text-green-700"><strong>+25 CivicCredits</strong> will be awarded upon submission</p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate('/dashboard')} className="px-8 py-3 border border-slate-300 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors">
          {step === 1 ? 'Cancel' : 'Previous'}
        </button>
        {step < totalSteps ? (
          <button onClick={() => setStep(step + 1)} disabled={step === 1 && !category} className="px-8 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary/90 transition-all disabled:opacity-50">
            Next Step
          </button>
        ) : (
          <button onClick={handleSubmit} className="px-8 py-3 bg-primary text-white rounded-xl font-bold text-sm hover:bg-primary/90 transition-all shadow-md flex items-center gap-2">
            <span className="material-symbols-outlined">send</span> Submit Report
          </button>
        )}
      </div>
    </div>
  );
};

export default ReportIssue;

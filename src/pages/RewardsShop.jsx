import React, { useState } from 'react';
import { mockRewards } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const RewardsShop = () => {
  const { user, setUser } = useAuth();
  const [redeemed, setRedeemed] = useState(null);
  const [filter, setFilter] = useState('All');
  const points = user?.points || 2450;

  const categories = ['All', ...new Set(mockRewards.map(r => r.category))];
  const filtered = filter === 'All' ? mockRewards : mockRewards.filter(r => r.category === filter);

  const handleRedeem = (reward) => {
    if (points >= reward.points) {
      setRedeemed(reward);
      if (user) setUser({ ...user, points: points - reward.points });
      setTimeout(() => setRedeemed(null), 3000);
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Rewards Shop</h1>
          <p className="text-slate-500 mt-1">Redeem your CivicCredits for amazing local rewards.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl px-6 py-3 flex items-center gap-3">
          <span className="material-symbols-outlined text-amber-500">account_balance_wallet</span>
          <div>
            <p className="text-xs text-slate-500">Available Balance</p>
            <p className="text-xl font-black text-slate-900">{points} <span className="text-primary text-sm">pts</span></p>
          </div>
        </div>
      </div>

      {redeemed && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-4 animate-pulse">
          <span className="material-symbols-outlined text-green-600 text-2xl">check_circle</span>
          <div>
            <p className="font-bold text-green-800">Successfully Redeemed!</p>
            <p className="text-sm text-green-600">{redeemed.title} — {redeemed.points} pts deducted</p>
          </div>
        </div>
      )}

      {/* Category filter */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)} className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${filter === c ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-primary/50'}`}>{c}</button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(reward => (
          <div key={reward.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-primary/30 transition-all group">
            <div className="size-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all text-primary">
              <span className="material-symbols-outlined text-2xl">{reward.icon}</span>
            </div>
            <h3 className="font-bold text-lg text-slate-900 mb-1">{reward.title}</h3>
            <p className="text-sm text-slate-500 mb-4">{reward.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-amber-500 text-sm">stars</span>
                <span className="font-black text-lg text-slate-900">{reward.points}</span>
                <span className="text-sm text-slate-500">pts</span>
              </div>
              <button onClick={() => handleRedeem(reward)} disabled={points < reward.points}
                className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${points >= reward.points ? 'bg-primary text-white hover:bg-primary/90' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
                {points >= reward.points ? 'Redeem' : 'Not enough'}
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-3">{reward.stock} remaining</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RewardsShop;

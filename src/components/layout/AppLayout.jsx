import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { path: '/map', label: 'City Map', icon: 'map' },
  { path: '/report', label: 'Report Issue', icon: 'add_circle' },
  { path: '/rewards', label: 'Rewards', icon: 'emoji_events' },
  { path: '/leaderboard', label: 'Leaderboard', icon: 'leaderboard' },
];

const AppLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light">
      {/* Top Nav */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 px-6 md:px-10 py-3 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link to="/dashboard" className="flex items-center gap-3 text-primary">
          <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
            <span className="material-symbols-outlined">account_balance</span>
          </div>
          <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-[-0.015em]">CivicLens</h2>
        </Link>
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors" onClick={() => {}}>
            <span className="material-symbols-outlined text-slate-600">notifications</span>
            <span className="absolute top-1 right-1 size-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-slate-600">settings</span>
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-slate-900">{user?.name || 'Guest'}</p>
              <p className="text-xs text-slate-500">{user?.rank || user?.role || 'Citizen'}</p>
            </div>
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden">
              {user?.avatar ? <img src={user.avatar} alt="" className="w-full h-full object-cover" /> : <span className="material-symbols-outlined">person</span>}
            </div>
            <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors" title="Logout">
              <span className="material-symbols-outlined text-sm">logout</span>
            </button>
          </div>
        </div>
      </header>
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-60 border-r border-slate-200 bg-white py-6 px-4 gap-1 sticky top-[57px] h-[calc(100vh-57px)]">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                location.pathname === item.path
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              {item.label}
            </Link>
          ))}
          {user?.role === 'admin' && (
            <>
              <div className="border-t border-slate-200 my-3"></div>
              <Link to="/admin" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${location.pathname.startsWith('/admin') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>
                <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
                Admin Panel
              </Link>
              <Link to="/analytics" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${location.pathname === '/analytics' ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}>
                <span className="material-symbols-outlined text-xl">analytics</span>
                Analytics
              </Link>
            </>
          )}
        </aside>
        {/* Main */}
        <main className="flex-1 p-6 md:p-10">{children}</main>
      </div>
      {/* Mobile Nav */}
      <nav className="md:hidden flex items-center justify-around border-t border-slate-200 bg-white py-2 sticky bottom-0 z-50">
        {navItems.slice(0, 5).map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg text-xs ${
              location.pathname === item.path ? 'text-primary font-semibold' : 'text-slate-500'
            }`}
          >
            <span className="material-symbols-outlined text-xl">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default AppLayout;

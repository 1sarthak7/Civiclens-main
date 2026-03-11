import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const [isSignUp, setIsSignUp] = useState(searchParams.get('mode') === 'signup');
  const [role, setRole] = useState('citizen');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isSignUp) {
        await signup(email, password, name, role);
      } else {
        await login(email, password, role);
      }
      navigate(role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.message || 'Authentication failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-end p-12">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2xMQ-_4m3kZlp-WbCsqNUuvTbFLbifuXx-bOoJhdIlXNIdoxzpAyI1v0V914lhNOzJNa-8kxZGGq4GEFqwfKbmwi2Ci-ncKkLMprD3gRqv4twFbMkxHLQ88rCVVoF4yzXrHWuEBLSbFbUG91bqy8KQGI4Rp2RtHe_eApS8-F9YdB_3v5HPqc2XvIBBB2Lsf4ycIU9R2FWthXUd91cywv_m17f-XvM7VFZrL41xBMPxnfHlx93JCDFjBxfhsT8L-i-MFNh1x2UhM" alt="City" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 text-white mb-8">
            <div className="size-10 flex items-center justify-center bg-primary rounded-xl text-white">
              <span className="material-symbols-outlined">shield</span>
            </div>
            <h2 className="text-2xl font-bold">CivicLens</h2>
          </Link>
          <h1 className="text-white text-4xl font-black leading-tight mb-4">Empowering communities for a better city.</h1>
          <p className="text-slate-300 text-lg max-w-md">Join thousands of citizens and city authorities working together to report issues, track improvements, and build sustainable urban environments.</p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background-light">
        <div className="w-full max-w-[480px]">
          <Link to="/" className="lg:hidden flex items-center gap-3 text-primary mb-8">
            <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
              <span className="material-symbols-outlined">account_balance</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">CivicLens</h2>
          </Link>

          <h2 className="text-slate-900 text-3xl font-black mb-2">{isSignUp ? 'Create account' : 'Welcome back'}</h2>
          <p className="text-slate-500 mb-8">{isSignUp ? 'Sign up to start your civic journey.' : 'Please enter your details to sign in.'}</p>

          {/* Role Tabs */}
          <div className="flex mb-8 bg-slate-100 rounded-xl p-1">
            <button onClick={() => setRole('citizen')} className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${role === 'citizen' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}>Citizen</button>
            <button onClick={() => setRole('admin')} className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${role === 'admin' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}>Authority</button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {isSignUp && (
              <div>
                <label className="text-slate-700 text-sm font-medium mb-2 block">Full name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-white text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" required />
              </div>
            )}
            <div>
              <label className="text-slate-700 text-sm font-medium mb-2 block">Email address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-white text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" required />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-700 text-sm font-medium">Password</label>
                {!isSignUp && <button type="button" className="text-primary text-sm font-medium hover:underline">Forgot password?</button>}
              </div>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-white text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" required />
            </div>

            {!isSignUp && (
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" className="rounded border-slate-300" /> Remember me for 30 days
              </label>
            )}

            <button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all shadow-md disabled:opacity-50">
              {loading ? 'Please wait...' : isSignUp ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-slate-200 flex-1"></div>
            <span className="text-slate-400 text-sm">Or continue with</span>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="h-12 border border-slate-300 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
              <span className="text-lg">G</span> Google
            </button>
            <button className="h-12 border border-slate-300 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined text-lg">apartment</span> CivicID
            </button>
          </div>

          <p className="text-center text-sm text-slate-500 mt-8">
            {isSignUp ? 'Already have an account? ' : 'Not a member? '}
            <button onClick={() => { setIsSignUp(!isSignUp); setError(''); }} className="text-primary font-semibold hover:underline">
              {isSignUp ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;

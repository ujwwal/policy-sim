import React, { useState } from 'react';
import { Shield, Lock, Eye, EyeOff, LayoutGrid, AlertCircle, Building, Sparkles } from 'lucide-react';
import { UserSession } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (session: UserSession) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('advisor.planning@hud.gov');
  const [password, setPassword] = useState('••••••••••••');
  const [agency, setAgency] = useState('Office of Policy Development & Research');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please provide a valid agency credentials email.');
      return;
    }
    setError(null);
    setIsLoading(true);

    // Simulate clean, fast federal login verification
    setTimeout(() => {
      onLoginSuccess({
        email,
        agency,
        role: email.startsWith('advisor') ? 'Senior Policy Director' : 'State Program Evaluator',
        isLoggedIn: true,
      });
      setIsLoading(false);
    }, 850);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center items-center gap-2 mb-2">
          <div className="bg-slate-900 text-amber-500 p-2.5 rounded-xl shadow-md border border-amber-500/10">
            <Shield className="w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl text-slate-900 tracking-tight">GovPath</span>
        </div>
        <h2 className="text-center text-3xl font-display font-extrabold text-slate-900 tracking-tight">
          Housing & Homelessness
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          State Decision Planning Portal (Cost of Doing Nothing Simulator)
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 rounded-2xl border border-slate-100 sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-lg flex gap-2 items-start animate-fade-in">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span className="text-xs text-red-800 font-medium">{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Government Email Address
              </label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Shield className="h-4.5 w-4.5 text-slate-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent text-sm transition-all"
                  placeholder="name@agency.gov"
                />
              </div>
            </div>

            <div>
              <label htmlFor="agency" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Department / Agency Name
              </label>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building className="h-4.5 w-4.5 text-slate-400" />
                </div>
                <input
                  id="agency"
                  name="agency"
                  type="text"
                  required
                  value={agency}
                  onChange={(e) => setAgency(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent text-sm transition-all"
                  placeholder="e.g. State Housing Authority"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Password
                </label>
                <span className="text-[11px] text-slate-500 font-medium">Single Sign-On (SSO) Active</span>
              </div>
              <div className="mt-1.5 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4.5 w-4.5 text-slate-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  defaultValue={password}
                  className="block w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-xl text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent text-sm transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-1.5 text-slate-600 text-xs leading-relaxed">
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                Prefilled Government Credentials
              </span>
              <p>
                To facilitate rapid review, standard credentials for HUD Policy advisors have been pre-arranged. Simply press state login.
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all ${
                isLoading ? 'opacity-80 cursor-wait' : ''
              }`}
            >
              {isLoading ? 'Verifying Credentials...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <span className="text-[11px] text-slate-400 uppercase tracking-widest font-mono">
              Authorized personnel only
            </span>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Classified advisory system. Powered by integrated Point-In-Time housing statistics.
        </p>
      </div>
    </div>
  );
}

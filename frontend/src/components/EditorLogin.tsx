import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { API_BASE } from '../config';
import { SEO } from './SEO';
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Newspaper, Columns, Image as ImageIcon } from 'lucide-react';

export const EditorLogin: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const showError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(null), 6000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      showError('Please enter your staff access passcode.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/auth/staff-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        if (data.token) {
          localStorage.setItem('dermelixir_editor_token', data.token);
        }
        navigate('/editor#blogs');
      } else {
        showError(data.message || 'Invalid staff passcode. Please verify and try again.');
      }
    } catch (err) {
      console.error(err);
      showError('Failed to connect to authentication server. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-6 selection:bg-emerald-100 selection:text-emerald-900">
      <SEO title="Staff Content Editor Login" noIndex={true} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Brand Header */}
        <div className="text-center mb-8 space-y-2">
          <span className="font-serif text-3xl font-bold tracking-tighter text-emerald-950">DERMELIXIR</span>
          <p className="text-neutral-500 text-xs font-bold uppercase tracking-[0.2em]">Content Management Portal</p>
        </div>

        {/* Feature Badges for Staff */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100">
            <Newspaper className="w-3.5 h-3.5" /> Blogs
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100">
            <Columns className="w-3.5 h-3.5" /> Before & After
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100">
            <ImageIcon className="w-3.5 h-3.5" /> Gallery
          </span>
        </div>

        {/* Login Card */}
        <div className="bg-white p-8 md:p-10 rounded-[32px] border border-neutral-200 shadow-xl shadow-neutral-200/50">
          <div className="mb-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-900/10 text-emerald-900 mx-auto flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-neutral-900">Staff Access</h2>
            <p className="text-xs text-neutral-500 mt-1">Enter your assigned passcode to update website content</p>
          </div>

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium text-center"
            >
              {errorMsg}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                Staff Passcode
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter staff passcode..."
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-2xl py-3.5 pl-11 pr-11 text-sm font-medium text-neutral-900 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/10 transition-all"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-3.5 px-6 rounded-2xl text-xs uppercase tracking-widest transition-all duration-200 shadow-md shadow-emerald-900/20 flex items-center justify-center gap-2 group disabled:opacity-60"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Open Content Hub</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Navigation link to Admin Login */}
          <div className="mt-8 pt-6 border-t border-neutral-100 text-center">
            <Link
              to="/admin/login"
              className="text-xs font-semibold text-neutral-500 hover:text-emerald-900 transition-colors"
            >
              ← Switch to Main Clinic Administrator Login
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

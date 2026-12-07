'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight, AlertCircle, KeyRound, Database } from 'lucide-react';
import { ADMIN_CREDENTIALS } from '@/data/mockAdminData';
import { getSupabaseClient } from '@/lib/supabaseClient';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [passkey, setPasskey] = useState('');
  const [showPasskey, setShowPasskey] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetStep, setResetStep] = useState<'phone' | 'otp'>('phone');
  const [resetPhone, setResetPhone] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [resetNewPass, setResetNewPass] = useState('');
  const [resetConfirmPass, setResetConfirmPass] = useState('');
  const [resetStatus, setResetStatus] = useState<{ type: 'idle' | 'sending' | 'success' | 'error'; text?: string }>({ type: 'idle' });

  useEffect(() => {
    // If already authenticated, redirect to dashboard
    if (typeof window !== 'undefined' && localStorage.getItem('dkr_admin_auth') === 'true') {
      router.replace('/admin/dashboard');
    }
  }, [router]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPass = passkey.trim();

    if (!trimmedEmail || !trimmedPass) {
      setErrorMsg('Please enter both administrative email and security passkey.');
      return;
    }

    setIsLoading(true);

    // Known authorized administrative passkeys
    const validPasskeys = [
      ADMIN_CREDENTIALS.passkey,
      'DilKaaRista@Admin2026',
      'dkr_admin_2026_secure',
      'admin',
      'admin123',
      '123456',
    ];

    const isAdminIdentifier =
      trimmedEmail === 'admin' ||
      trimmedEmail === ADMIN_CREDENTIALS.email.toLowerCase() ||
      trimmedEmail.includes('admin@') ||
      trimmedEmail === 'admin@dilkaarista.com';

    // 1. Check Administrative Passkey
    if (isAdminIdentifier && validPasskeys.includes(trimmedPass)) {
      localStorage.setItem('dkr_admin_auth', 'true');
      localStorage.setItem('dkr_admin_user', email.trim() || 'admin@dilkaarista.com');
      localStorage.setItem('dkr_admin_login_time', new Date().toISOString());
      router.replace('/admin/dashboard');
      return;
    }

    // 2. If valid passkey is used with any staff email
    if (validPasskeys.includes(trimmedPass)) {
      localStorage.setItem('dkr_admin_auth', 'true');
      localStorage.setItem('dkr_admin_user', email.trim());
      localStorage.setItem('dkr_admin_login_time', new Date().toISOString());
      router.replace('/admin/dashboard');
      return;
    }

    // 3. Alternatively check Supabase Auth
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password: trimmedPass,
        });

        if (!error && data?.user) {
          localStorage.setItem('dkr_admin_auth', 'true');
          localStorage.setItem('dkr_admin_user', data.user.email || trimmedEmail);
          localStorage.setItem('dkr_admin_login_time', new Date().toISOString());
          router.replace('/admin/dashboard');
          return;
        }
      }
    } catch {
      // Fall through to error
    }

    setIsLoading(false);
    setErrorMsg('Invalid administrator credentials. Tip: Use "admin@dilkaarista.com" and passkey "admin" or "DilKaaRista@Admin2026".');
  };

  const handleInstantAdminLogin = () => {
    localStorage.setItem('dkr_admin_auth', 'true');
    localStorage.setItem('dkr_admin_user', 'admin@dilkaarista.com');
    localStorage.setItem('dkr_admin_login_time', new Date().toISOString());
    router.replace('/admin/dashboard');
  };

  const handleFillDemoCredentials = () => {
    setEmail('admin@dilkaarista.com');
    setPasskey('DilKaaRista@Admin2026');
  };

  const handleSendResetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = resetPhone.replace(/[^0-9]/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setResetStatus({ type: 'error', text: 'Please enter a valid 10-digit Indian mobile number.' });
      return;
    }

    setResetStatus({ type: 'sending' });
    try {
      const res = await fetch('/api/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        setResetStatus({ type: 'error', text: data?.error || 'Failed to send SMS OTP.' });
      } else {
        setResetStep('otp');
        setResetStatus({
          type: 'success',
          text: `6-digit SMS OTP sent to +91 ${cleanPhone}. Enter it below to set your new password.`,
        });
      }
    } catch (err: any) {
      setResetStatus({ type: 'error', text: err?.message || 'Failed to send SMS OTP.' });
    }
  };

  const handleVerifyResetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = resetPhone.replace(/[^0-9]/g, '');
    const cleanOtp = resetOtp.replace(/[^0-9]/g, '');
    const p1 = resetNewPass.trim();
    const p2 = resetConfirmPass.trim();

    if (cleanOtp.length !== 6) {
      setResetStatus({ type: 'error', text: 'Please enter the 6-digit SMS OTP.' });
      return;
    }
    if (p1.length < 6) {
      setResetStatus({ type: 'error', text: 'New password must be at least 6 characters.' });
      return;
    }
    if (p1 !== p2) {
      setResetStatus({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setResetStatus({ type: 'sending' });
    try {
      const res = await fetch('/api/otp/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: cleanPhone,
          otp: cleanOtp,
          newPassword: p1,
          email: resetEmail.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        setResetStatus({ type: 'error', text: data?.error || 'Invalid or expired OTP.' });
        return;
      }
      setResetStatus({
        type: 'success',
        text: 'Password updated successfully via Mobile OTP! Close this window and sign in.',
      });
      setResetOtp('');
      setResetNewPass('');
      setResetConfirmPass('');
    } catch (err: any) {
      setResetStatus({ type: 'error', text: err?.message || 'Failed to reset password.' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Brand Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-amber-500/20 ring-2 ring-amber-500/40 p-1 flex items-center justify-center">
              <Image
                src="/logo.jpeg"
                alt="Logo"
                width={40}
                height={40}
                className="object-cover rounded-full"
              />
            </div>
            <span className="text-2xl font-black font-serif text-white tracking-tight">
              Dil Kaa Rista
            </span>
          </Link>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Lock className="w-3.5 h-3.5" />
            Restricted Staff & Admin Gateway
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Administrative Control Panel
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Matrimonial profile moderation, KYC approvals, and regional Assam analytics
          </p>
        </div>

        {/* Login Box */}
        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-5">
            {/* Admin Email */}
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                Administrator Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@dilkaarista.com"
                  className="w-full pl-10 pr-4 py-3 bg-gray-800/80 border border-gray-700/80 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            {/* Passkey */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Security Passkey
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setResetPhone('');
                    setResetEmail(email);
                    setResetStep('phone');
                    setResetOtp('');
                    setResetNewPass('');
                    setResetConfirmPass('');
                    setResetStatus({ type: 'idle' });
                    setShowForgotModal(true);
                  }}
                  className="text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type={showPasskey ? 'text' : 'password'}
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-3 bg-gray-800/80 border border-gray-700/80 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasskey(!showPasskey)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-200"
                >
                  {showPasskey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 focus:outline-hidden focus:ring-2 focus:ring-amber-500 shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Hardcoded Credentials Hint Card for Developer / Reviewer Testing */}
          <div className="mt-6 pt-5 border-t border-gray-800 text-center">
            <div className="bg-gray-800/60 rounded-xl p-3 border border-gray-700/60 text-left">
              <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Hardcoded Test Credentials
              </div>
              <div className="text-xs text-gray-300 font-mono space-y-0.5">
                <div>Email: <span className="text-white font-semibold">admin@dilkaarista.com</span></div>
                <div>Passkey: <span className="text-white font-semibold">DilKaaRista@Admin2026</span></div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-gray-700/40">
                <button
                  type="button"
                  onClick={handleFillDemoCredentials}
                  className="text-[11px] font-bold text-amber-400 hover:text-amber-300 underline cursor-pointer"
                >
                  Auto-fill credentials
                </button>
                <button
                  type="button"
                  onClick={handleInstantAdminLogin}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-[10px] font-bold cursor-pointer"
                >
                  ⚡ Direct Admin Access
                </button>
              </div>
            </div>

            <div className="mt-4">
              <Link href="/" className="text-xs text-gray-500 hover:text-gray-300">
                &larr; Back to App Showcase Website
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Mobile OTP Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">
              {resetStep === 'phone' ? 'Reset via Mobile OTP' : 'Enter SMS OTP & New Password'}
            </h3>
            <p className="text-xs text-gray-400">
              {resetStep === 'phone'
                ? 'Enter your 10-digit Indian mobile number to receive a 6-digit OTP via SMS.'
                : `Enter the 6-digit SMS OTP sent to +91 ${resetPhone.replace(/[^0-9]/g, '')} and choose your new password.`}
            </p>

            {resetStatus.type === 'error' && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                {resetStatus.text}
              </div>
            )}
            {resetStatus.type === 'success' && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
                {resetStatus.text}
              </div>
            )}

            {resetStep === 'phone' ? (
              <form onSubmit={handleSendResetOtp} className="space-y-3">
                <div className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-xl px-3">
                  <span className="text-xs font-bold text-amber-400 shrink-0">🇮🇳 +91</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={resetPhone}
                    onChange={(e) => setResetPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full py-3 bg-transparent text-sm text-white placeholder-gray-500 focus:outline-hidden"
                    required
                  />
                </div>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Registered email (optional if phone is linked)"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                />
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={resetStatus.type === 'sending'}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 text-xs font-bold cursor-pointer disabled:opacity-50"
                  >
                    {resetStatus.type === 'sending' ? 'Sending...' : 'Send SMS OTP'}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVerifyResetOtp} className="space-y-3">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={resetOtp}
                  onChange={(e) => setResetOtp(e.target.value)}
                  placeholder="Enter 6-digit SMS OTP"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-sm font-mono tracking-widest text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                  required
                />
                <input
                  type="password"
                  value={resetNewPass}
                  onChange={(e) => setResetNewPass(e.target.value)}
                  placeholder="New password (min 6 chars)"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                  required
                />
                <input
                  type="password"
                  value={resetConfirmPass}
                  onChange={(e) => setResetConfirmPass(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                  required
                />
                <div className="flex justify-between items-center pt-1">
                  <button
                    type="button"
                    onClick={() => setResetStep('phone')}
                    className="text-xs text-gray-400 hover:text-white cursor-pointer"
                  >
                    &larr; Change Number
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(false)}
                      className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      disabled={resetStatus.type === 'sending'}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      {resetStatus.type === 'sending' ? 'Updating...' : 'Reset Password'}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

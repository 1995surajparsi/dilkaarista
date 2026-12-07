'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { KeyRound, CheckCircle2, AlertCircle, Eye, EyeOff, Smartphone } from 'lucide-react';
import { getSupabaseClient } from '@/lib/supabaseClient';

export default function ResetPasswordPage() {
  const [status, setStatus] = useState<'verifying' | 'ready' | 'success' | 'error'>('verifying');
  const [errorMsg, setErrorMsg] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appDeepLink, setAppDeepLink] = useState('dilkaarista://reset-password');

  useEffect(() => {
    const verifyRecoveryLink = async () => {
      if (typeof window === 'undefined') return;

      const hash = window.location.hash || '';
      const search = window.location.search || '';
      setAppDeepLink(`dilkaarista://reset-password${search}${hash}`);

      const hashParams = new URLSearchParams(hash.replace(/^#/, ''));
      const queryParams = new URLSearchParams(search);

      const urlError =
        hashParams.get('error_description') ||
        queryParams.get('error_description') ||
        hashParams.get('error') ||
        queryParams.get('error');

      if (urlError) {
        setErrorMsg(
          urlError.toLowerCase().includes('expired')
            ? 'This password reset link has expired or was already used. Please request a new reset email from the app.'
            : urlError
        );
        setStatus('error');
        return;
      }

      const supabase = getSupabaseClient();
      if (!supabase) {
        setErrorMsg('Authentication service unavailable.');
        setStatus('error');
        return;
      }

      try {
        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token');
        const code = queryParams.get('code');
        const tokenHash = queryParams.get('token_hash');

        if (accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error) throw error;
          setStatus('ready');
          return;
        }

        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
          setStatus('ready');
          return;
        }

        if (tokenHash) {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: 'recovery',
          });
          if (error) throw error;
          setStatus('ready');
          return;
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          setStatus('ready');
          return;
        }

        setErrorMsg('Invalid or missing password recovery token. Please request a new reset link from the Dil Kaa Rista app.');
        setStatus('error');
      } catch (err: any) {
        setErrorMsg(err?.message || 'Unable to verify recovery link. Please request a new one.');
        setStatus('error');
      }
    };

    verifyRecoveryLink();
  }, []);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const p1 = newPassword.trim();
    const p2 = confirmPassword.trim();
    if (p1.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (p1 !== p2) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setErrorMsg('Authentication service unavailable.');
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password: p1 });
    setIsSubmitting(false);

    if (error) {
      setErrorMsg(error.message || 'Could not update password.');
      return;
    }

    setStatus('success');
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-amber-500/20 ring-2 ring-amber-500/40 p-0.5">
              <Image src="/logo.jpeg" alt="Dil Kaa Rista" width={44} height={44} className="rounded-full object-cover" />
            </div>
            <span className="text-2xl font-black font-serif text-white">Dil Kaa Rista</span>
          </Link>
          <h1 className="text-xl font-extrabold text-white">Password Recovery</h1>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
          {status === 'verifying' && (
            <div className="py-8 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm text-gray-300 font-medium">Verifying your reset link...</p>
            </div>
          )}

          {status === 'error' && (
            <div className="space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold text-white">Reset Link Issue</h2>
              <p className="text-xs text-gray-400 leading-relaxed">{errorMsg}</p>
              <Link
                href="/"
                className="inline-block w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs text-center"
              >
                Return to Home
              </Link>
            </div>
          )}

          {status === 'ready' && (
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center justify-between gap-2">
                <span>Prefer resetting inside the Android app?</span>
                <a
                  href={appDeepLink}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 text-gray-950 font-bold text-[11px]"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  Open App
                </a>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-10 py-3 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-gray-950 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          )}

          {status === 'success' && (
            <div className="space-y-4 text-center py-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold text-white">Password Reset Successful</h2>
              <p className="text-xs text-gray-400 leading-relaxed">
                Your Dil Kaa Rista password has been updated. Return to the mobile app and sign in with your new password.
              </p>
              <a
                href="dilkaarista://"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs"
              >
                <Smartphone className="w-4 h-4" />
                Open Dil Kaa Rista App
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

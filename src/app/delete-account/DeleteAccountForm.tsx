'use client';

import React, { useState } from 'react';
import {
  Trash2,
  ShieldAlert,
  CheckCircle2,
  Mail,
  Lock,
  Phone,
  AlertTriangle,
  Loader2,
  FileCheck2,
} from 'lucide-react';

type DeletionMode = 'instant' | 'request';
type DeletionScope = 'full_account' | 'photos_only' | 'messages_only';

export default function DeleteAccountForm() {
  const [mode, setMode] = useState<DeletionMode>('instant');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [scope, setScope] = useState<DeletionScope>('full_account');
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<{
    mode: DeletionMode;
    referenceId: string;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!confirmed) {
      setErrorMsg('Please tick the confirmation checkbox to proceed.');
      return;
    }

    if (mode === 'instant') {
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Please enter your registered email address.');
        return;
      }
      if (!password || password.length < 6) {
        setErrorMsg('Please enter your account password to verify ownership.');
        return;
      }
    } else {
      const digits = phone.replace(/[^0-9]/g, '');
      if ((!email.trim() || !email.includes('@')) && digits.length < 10) {
        setErrorMsg('Please enter your registered email address or 10-digit mobile number.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/delete-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          email: email.trim(),
          password: mode === 'instant' ? password : '',
          phone: phone.trim(),
          scope: mode === 'instant' ? 'full_account' : scope,
          reason: reason.trim(),
          confirmed,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        setErrorMsg(data?.error || 'Could not process your request. Please try again.');
        return;
      }

      setResult({
        mode: data.mode,
        referenceId: data.referenceId,
        message: data.message,
      });
      setPassword('');
    } catch {
      setErrorMsg('Network error. Please check your internet connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const mailtoHref = `mailto:support@dilkaarista.com?subject=${encodeURIComponent(
      `Account/Data Deletion Confirmation (${result.referenceId})`
    )}&body=${encodeURIComponent(
      `Reference ID: ${result.referenceId}\nRegistered Email: ${email || 'N/A'}\nRegistered Mobile: ${
        phone || 'N/A'
      }\nRequest Type: ${result.mode === 'instant' ? 'Instant Full Account Deletion' : scope}\n`
    )}`;

    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-emerald-950">
              {result.mode === 'instant'
                ? 'Account Permanently Deleted'
                : 'Deletion Request Received'}
            </h3>
            <p className="text-sm text-emerald-800 mt-1 leading-relaxed">{result.message}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
          <span className="text-gray-600 font-medium flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-600" />
            Tracking Reference ID
          </span>
          <span className="font-mono font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">
            {result.referenceId}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {result.mode === 'request' && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send Email Copy to Support
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setConfirmed(false);
              setErrorMsg('');
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1.5 bg-gray-100 rounded-2xl">
        <button
          type="button"
          onClick={() => {
            setMode('instant');
            setErrorMsg('');
          }}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
            mode === 'instant'
              ? 'bg-white text-red-700 shadow-xs ring-1 ring-red-200'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Trash2 className="w-4 h-4" />
          Instant Account Deletion
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('request');
            setErrorMsg('');
          }}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
            mode === 'request'
              ? 'bg-white text-amber-800 shadow-xs ring-1 ring-amber-200'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Mail className="w-4 h-4" />
          Request Deletion (No Password / Partial)
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {mode === 'instant' ? (
          <div className="bg-red-50/70 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-sm text-red-900">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <p>
              <strong>Immediate &amp; Permanent:</strong> Sign in below with your Dil Kaa Rista
              account email and password to immediately delete your account, profile, uploaded
              photos, match requests, shortlists, and chat messages.
            </p>
          </div>
        ) : (
          <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-sm text-amber-950">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong>Manual Verification (Within 7 Days):</strong> Use this option if you cannot
              remember your password or if you want to delete specific data (such as uploaded photos
              or chat history) without deleting your entire account.
            </p>
          </div>
        )}

        {/* Email Field */}
        <div>
          <label
            htmlFor="delete-email"
            className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5"
          >
            Registered Email Address {mode === 'instant' ? '*' : '(or Mobile Number below)'}
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="delete-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required={mode === 'instant'}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
        </div>

        {/* Password (Instant Mode Only) */}
        {mode === 'instant' && (
          <div>
            <label
              htmlFor="delete-password"
              className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5"
            >
              Account Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="delete-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Dil Kaa Rista password"
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>
          </div>
        )}

        {/* Request Mode Extra Fields */}
        {mode === 'request' && (
          <>
            <div>
              <label
                htmlFor="delete-phone"
                className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5"
              >
                Registered Mobile Number (+91)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="delete-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit Indian mobile number"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="delete-scope"
                className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5"
              >
                What Would You Like to Delete?
              </label>
              <select
                id="delete-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value as DeletionScope)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              >
                <option value="full_account">
                  Delete entire account &amp; all associated personal data
                </option>
                <option value="photos_only">
                  Delete uploaded profile photos only (keep account)
                </option>
                <option value="messages_only">
                  Delete chat messages &amp; match history only (keep account)
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="delete-reason"
                className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5"
              >
                Reason / Additional Notes (Optional)
              </label>
              <textarea
                id="delete-reason"
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Found my life partner, no longer using the app..."
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </>
        )}

        {/* Confirmation Checkbox */}
        <label className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
          />
          <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            I confirm that I am the owner of this <strong>Dil Kaa Rista</strong> account and
            understand that permanent deletion cannot be undone once processed.
          </span>
        </label>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 font-medium">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold text-white shadow-sm transition-all disabled:opacity-60 ${
            mode === 'instant'
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-linear-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700'
          }`}
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : mode === 'instant' ? (
            <>
              <Trash2 className="w-4 h-4" />
              Permanently Delete My Account &amp; Data
            </>
          ) : (
            <>
              <Mail className="w-4 h-4" />
              Submit Account / Data Deletion Request
            </>
          )}
        </button>
      </form>
    </div>
  );
}

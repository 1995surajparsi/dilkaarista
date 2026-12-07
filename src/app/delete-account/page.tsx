import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import DeleteAccountForm from './DeleteAccountForm';
import {
  ShieldCheck,
  Trash2,
  Clock,
  CheckCircle2,
  Database,
  Mail,
  MapPin,
  ArrowLeft,
} from 'lucide-react';

export const metadata = {
  title: 'Account & Data Deletion | Dil Kaa Rista',
  description:
    'Request permanent deletion of your Dil Kaa Rista matrimonial account and associated personal data (profile, photos, chat messages, and match requests).',
};

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF9] text-gray-900 font-sans selection:bg-amber-200">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-linear-to-b from-red-500/10 via-amber-500/5 to-transparent py-14 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Trash2 className="w-4 h-4 text-red-700" />
            Dil Kaa Rista • User Privacy &amp; Data Control
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-950 tracking-tight">
            Account &amp; Data Deletion Request
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Use this page to permanently delete your <strong>Dil Kaa Rista</strong> Android app
            account (<code className="text-xs bg-amber-100/80 px-1.5 py-0.5 rounded">com.dilkaarista.app</code>)
            or request deletion of specific personal data at any time.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Interactive Deletion Card */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs">
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950">
              Delete Your Account or Personal Data
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Choose instant self-service deletion with your credentials, or submit a verified
              request without a password.
            </p>
          </div>
          <DeleteAccountForm />
        </section>

        {/* What Data Is Deleted vs Retained (Google Play Data Safety Transparency) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
            <Database className="w-6 h-6 text-amber-600" />
            Data Deletion &amp; Retention Policy
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-emerald-950 text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Data Permanently Deleted
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-emerald-900">
                <li>Login credentials (email address, mobile number, and auth account)</li>
                <li>Candidate profile information (name, age, community, city, education, career, bio)</li>
                <li>All uploaded profile photos stored in our cloud storage bucket</li>
                <li>All match requests, shortlists, and in-app chat messages</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-3">
              <div className="flex items-center gap-2 font-bold text-amber-950 text-base">
                <Clock className="w-5 h-5 text-amber-600" />
                Processing Time &amp; Retention
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-amber-950">
                <li>
                  <strong>Instant Deletion:</strong> Removed immediately upon password verification.
                </li>
                <li>
                  <strong>Manual / Partial Request:</strong> Verified and completed within{' '}
                  <strong>7 calendar days</strong>.
                </li>
                <li>
                  <strong>Legal / Safety Logs:</strong> Minimal non-profile security records (such
                  as abuse/fraud ban logs required under the Indian IT Act, 2000) may be retained
                  for up to <strong>90 days</strong> and then permanently purged.
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Support Contact */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200/80 space-y-2 text-sm">
            <div className="font-bold text-gray-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              Need Help or Prefer Email?
            </div>
            <p className="text-gray-600">
              You can also email our Privacy &amp; Grievance Officer directly from your registered
              email address with the subject line <em>&ldquo;Account Deletion Request — Dil Kaa Rista&rdquo;</em>:
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-gray-800 font-medium">
              <a
                href="mailto:support@dilkaarista.com?subject=Account%20Deletion%20Request%20-%20Dil%20Kaa%20Rista"
                className="inline-flex items-center gap-1.5 text-amber-700 hover:underline"
              >
                <Mail className="w-4 h-4" />
                support@dilkaarista.com
              </a>
              <span className="inline-flex items-center gap-1.5 text-gray-600">
                <MapPin className="w-4 h-4 text-amber-600" />
                GS Road, Christian Basti, Guwahati, Assam 781005
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 text-amber-700 font-semibold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Read Full Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-600 hover:text-amber-700 font-medium">
              Terms of Service
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { FileText, Building2, Trash2 } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service | Dil Kaa Rista Matrimonial Platform',
  description: 'Terms and conditions, eligibility, and code of conduct governing membership on Dil Kaa Rista.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF9] text-gray-900 font-sans selection:bg-amber-200">
      <Navbar />

      <div className="bg-linear-to-b from-amber-500/10 via-amber-500/5 to-transparent py-14 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <FileText className="w-4 h-4 text-amber-700" />
            Platform Agreement
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-950 tracking-tight">
            Terms of Service & Code of Conduct
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before registering or using Dil Kaa Rista.
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200/80 shadow-xs space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold font-serif text-gray-950">1. Eligibility Criteria</h2>
            <p>
              To register as a member of Dil Kaa Rista or use this app, you must be legally competent to marry under the laws applicable to you in India or your country of citizenship:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-gray-600">
              <li>Female candidates must be at least 18 years of age.</li>
              <li>Male candidates must be at least 21 years of age.</li>
              <li>You must be legally single, divorced, widowed, or awaiting divorce with valid judicial separation documentation. Married individuals seeking extra-marital relationships are strictly prohibited.</li>
            </ul>
          </section>

          <section id="code-of-conduct" className="space-y-3">
            <h2 className="text-xl font-bold font-serif text-gray-950">2. Matrimonial Code of Conduct</h2>
            <p>
              Members agree to communicate with courtesy, dignity, and cultural respect. Any harassment, unsolicited commercial messaging, obscene language, or extortion will result in immediate profile termination and referral to law enforcement agencies if necessary.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-serif text-gray-950">3. Authentic Representation</h2>
            <p>
              Members pledge that all information provided during registration (including age, marital status, educational credentials, income, community, and photographs) is true, accurate, and completely up to date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-serif text-gray-950">4. Dowry Prohibition & Legal Compliance</h2>
            <p>
              Dil Kaa Rista firmly repudiates the custom of dowry. Users explicitly agree not to demand, solicit, or offer dowry in any transaction arising from connections made through this platform, complying strictly with the <em>Dowry Prohibition Act, 1961</em>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold font-serif text-gray-950">5. Limitation of Liability</h2>
            <p>
              While Dil Kaa Rista conducts mobile OTP verification and human moderation checks, families and candidates are strongly encouraged to conduct independent background verifications prior to entering into matrimonial commitments.
            </p>
          </section>

          <section id="trader-status" className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="text-xl font-bold font-serif text-gray-950">
              6. Trader Status, Commercial Billing &amp; Consumer Rights
            </h2>
            <p>
              Dil Kaa Rista (<code className="text-xs bg-amber-100/80 px-1.5 py-0.5 rounded">com.dilkaarista.app</code>) operates as a verified commercial <strong>Trader</strong> offering digital matrimonial matchmaking services and optional paid membership plans. Full trader identification, Google Play billing disclosures, cancellation &amp; refund policies, EU Digital Services Act (DSA) notice-and-action procedures, and consumer dispute rights are published in our dedicated Trader Terms of Service.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/trader-terms"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-sm font-bold hover:bg-amber-100 transition-colors"
              >
                <Building2 className="w-4 h-4" />
                View Trader Status Terms of Service &rarr;
              </Link>
              <Link
                href="/delete-account"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm font-bold hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Account &amp; Data Deletion
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

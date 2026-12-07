import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {
  Building2,
  ShieldCheck,
  CreditCard,
  RotateCcw,
  Scale,
  Mail,
  MapPin,
  FileText,
  Globe,
  Trash2,
} from 'lucide-react';

export const metadata = {
  title: 'Trader Status & Commercial Terms of Service | Dil Kaa Rista',
  description:
    'Official Trader Status Terms of Service, commercial disclosures, consumer protection rights, billing, refund policy, and EU Digital Services Act (DSA) compliance for Dil Kaa Rista (com.dilkaarista.app).',
};

export default function TraderTermsPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF9] text-gray-900 font-sans selection:bg-amber-200">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-linear-to-b from-amber-500/12 via-amber-500/5 to-transparent py-14 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-4 h-4 text-amber-700" />
            Verified Trader Disclosure &amp; Commercial Terms
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-950 tracking-tight">
            Terms of Service (Trader Status)
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Official commercial Terms of Service and statutory trader disclosures for{' '}
            <strong>Dil Kaa Rista</strong> (Android App Package:{' '}
            <code className="text-xs bg-amber-100/80 px-1.5 py-0.5 rounded">com.dilkaarista.app</code>
            ) in accordance with Google Play Trader requirements, the Consumer Protection Act, 2019
            (India), and the EU Digital Services Act (DSA).
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Effective Date: December 7, 2026 • Last Updated: December 7, 2026
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200/80 shadow-xs space-y-10 text-gray-700 leading-relaxed text-sm sm:text-base">
          {/* Section 1: Trader Identification */}
          <section id="trader-identity" className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                1
              </span>
              Trader Status &amp; Legal Identity
            </h2>
            <p>
              <strong>Dil Kaa Rista</strong> operates as a verified commercial{' '}
              <strong>Trader</strong> providing digital matrimonial matchmaking services and
              optional paid membership features through the Dil Kaa Rista Android mobile application
              and official website. In compliance with Google Play&apos;s Trader Status policies, the
              EU Digital Services Act (Article 30), and the Consumer Protection (E-Commerce) Rules,
              2020, our official trader details are published below:
            </p>

            <div className="bg-amber-50/60 rounded-2xl p-5 sm:p-6 border border-amber-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Trader / Service Name
                </div>
                <div className="font-bold text-gray-950 mt-0.5">
                  Dil Kaa Rista (Matrimonial Platform)
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Application Identifier
                </div>
                <div className="font-mono text-gray-900 mt-0.5">com.dilkaarista.app</div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Commercial Classification
                </div>
                <div className="text-gray-900 font-medium mt-0.5">
                  Registered Commercial Trader (Digital Matchmaking Services)
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Designated Grievance &amp; Compliance Officer
                </div>
                <div className="text-gray-900 font-medium mt-0.5">Mr. Bhaskar Baruah</div>
              </div>
              <div className="sm:col-span-2 flex items-start gap-2 pt-1 border-t border-amber-200/70">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-900">Business Address:</span> GS Road,
                  Christian Basti, Guwahati, Kamrup (Metro), Assam 781005, India
                </div>
              </div>
              <div className="sm:col-span-2 flex flex-wrap gap-x-6 gap-y-2 text-gray-900">
                <a
                  href="mailto:support@dilkaarista.com"
                  className="inline-flex items-center gap-1.5 text-amber-800 font-semibold hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  support@dilkaarista.com
                </a>
                <a
                  href="mailto:grievance@dilkaarista.com"
                  className="inline-flex items-center gap-1.5 text-amber-800 font-semibold hover:underline"
                >
                  <ShieldCheck className="w-4 h-4" />
                  grievance@dilkaarista.com
                </a>
              </div>
            </div>
          </section>

          {/* Section 2: Scope of Digital Services */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                2
              </span>
              Scope of Free &amp; Paid Digital Services
            </h2>
            <p>
              Dil Kaa Rista offers a structured matrimonial network designed for authentic lifelong
              partnerships:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                <strong>Core Free Services:</strong> Account creation, Indian mobile (+91) SMS OTP
                verification, compulsory real profile photo setup, opposite-gender matrimonial
                profile browsing, community/city/lifestyle filters, shortlisting, and sending match
                requests.
              </li>
              <li>
                <strong>Optional Paid Membership Tiers (Silver, Gold, Platinum):</strong> Enhanced
                profile visibility, priority match recommendations, extended communication
                privileges, and dedicated member support. All paid benefits, durations, and total
                prices are clearly displayed inside the application prior to purchase.
              </li>
            </ul>
          </section>

          {/* Section 3: Pricing, Taxes & Billing */}
          <section id="pricing-billing" className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                3
              </span>
              Pricing, Taxes, Billing &amp; Subscriptions
            </h2>
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200/80 space-y-2.5 text-sm">
              <div className="flex items-center gap-2 font-bold text-gray-900">
                <CreditCard className="w-4 h-4 text-amber-600" />
                Transparent Commercial Billing
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>
                  All prices shown on Google Play or within the Dil Kaa Rista app are clearly stated
                  in the user&apos;s local billing currency and include applicable statutory taxes
                  (such as Indian GST or EU VAT) prior to payment confirmation.
                </li>
                <li>
                  In-app purchases and subscriptions made through Android are processed securely via{' '}
                  <strong>Google Play Billing</strong>. Dil Kaa Rista does not directly store your
                  debit/credit card numbers or UPI PINs.
                </li>
                <li>
                  If a membership plan is auto-renewing, the renewal cycle and price are disclosed
                  before checkout. Users may cancel auto-renewal at any time via{' '}
                  <em>Google Play Store &gt; Payments &amp; subscriptions &gt; Subscriptions</em> at
                  least 24 hours before the end of the current billing period.
                </li>
                <li>
                  We reserve the right to update membership pricing prospectively; existing active
                  billing cycles are never retroactively charged at a higher rate without advance
                  notice and consent.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4: Consumer Right of Withdrawal & Refunds */}
          <section id="refunds" className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                4
              </span>
              Consumer Right of Withdrawal, Cancellation &amp; Refunds
            </h2>
            <p>
              We honor all mandatory consumer protection laws applicable in your jurisdiction,
              including the <strong>Consumer Protection Act, 2019 (India)</strong> and the{' '}
              <strong>EU Consumer Rights Directive (2011/83/EU)</strong>:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-950 text-sm">
                  <RotateCcw className="w-4 h-4 text-emerald-600" />
                  Google Play &amp; Billing Refunds
                </div>
                <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                  Refund requests for purchases made via Google Play may be submitted directly
                  through Google Play&apos;s refund portal within 48 hours of purchase, or by
                  contacting{' '}
                  <span className="font-semibold">support@dilkaarista.com</span> with your Google
                  Play Order ID (<code className="text-xs">GPA.XXXX-...</code>) for duplicate
                  charges, technical defects, or unauthorized transactions.
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50/60 border border-blue-200 p-5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-blue-950 text-sm">
                  <Globe className="w-4 h-4 text-blue-600" />
                  EU / EEA 14-Day Right of Withdrawal
                </div>
                <p className="text-xs sm:text-sm text-blue-900 leading-relaxed">
                  Consumers residing in the European Economic Area (EEA) have a statutory 14-day
                  right of withdrawal for digital services, unless you expressly consent to
                  immediate performance of the digital service and acknowledge that your right of
                  withdrawal ends once the digital service has been fully performed.
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600 pt-1">
              Approved refunds are credited back to the original payment method within 5 to 10
              business days. Accounts terminated for verified violations of our Anti-Harassment or
              Anti-Dowry Code are not eligible for prorated refunds, except where required by
              mandatory consumer law.
            </p>
          </section>

          {/* Section 5: Eligibility & Trader Code of Conduct */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                5
              </span>
              Eligibility, Authentic Profiles &amp; Prohibited Conduct
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-600">
              <li>
                <strong>Minimum Legal Age:</strong> Exclusively for adults legally eligible to
                marry (at least 18 years for women and 21 years for men under Indian law, and at
                least 18 years globally). Minors are strictly prohibited.
              </li>
              <li>
                <strong>Compulsory Real Profile Photo &amp; Honesty:</strong> Every new candidate
                must upload a genuine, clear photograph of themselves and provide accurate personal,
                marital, and professional details. Stock, celebrity, or deceptive photos are
                prohibited.
              </li>
              <li>
                <strong>Zero-Tolerance Policy:</strong> Demands for dowry (<em>Dowry Prohibition
                Act, 1961</em>), financial scams, impersonation, abusive or explicit content, and
                commercial solicitation are strictly forbidden.
              </li>
            </ul>
          </section>

          {/* Section 6: Content Moderation & DSA Notice-and-Action */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                6
              </span>
              Content Moderation, Notice-and-Action &amp; Appeals
            </h2>
            <p>
              To maintain a trustworthy matchmaking environment and fulfill Digital Services Act
              transparency standards:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-600">
              <li>
                <strong>Reporting Illegal or Abusive Profiles:</strong> Any user or third party may
                report suspicious accounts, fake identities, or unlawful content to{' '}
                <span className="font-semibold text-amber-800">grievance@dilkaarista.com</span>.
                Reports are acknowledged within 24 hours and reviewed promptly by human moderators.
              </li>
              <li>
                <strong>Statement of Reasons &amp; Appeals:</strong> If Dil Kaa Rista restricts,
                suspends, or removes a user profile or content for violating these Terms, we provide
                the affected user with the reason for our decision. Users may appeal moderation
                decisions within 30 days by emailing{' '}
                <span className="font-semibold text-amber-800">grievance@dilkaarista.com</span>.
              </li>
            </ul>
          </section>

          {/* Section 7: Statutory Consumer Guarantees & Liability */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                7
              </span>
              Statutory Consumer Warranties &amp; Limitation of Liability
            </h2>
            <p>
              We commit to providing the Dil Kaa Rista digital service with reasonable care,
              security, and conformity to the features described on Google Play.{' '}
              <strong>
                Nothing in these Terms excludes, restricts, or modifies any mandatory statutory
                consumer guarantee, right of conformity, or legal remedy available to you under the
                laws of India, the European Union, or your country of residence.
              </strong>
            </p>
            <p>
              As a matchmaking intermediary, Dil Kaa Rista does not guarantee marriage outcomes and
              cannot independently guarantee every representation made by other members. Families
              and candidates are strongly advised to perform independent personal and background
              verification prior to making matrimonial or financial commitments.
            </p>
          </section>

          {/* Section 8: Privacy & Account Deletion */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                8
              </span>
              Privacy, Data Protection &amp; Account Deletion
            </h2>
            <p>
              Your personal data is processed strictly in accordance with our{' '}
              <Link
                href="/privacy-policy"
                className="text-amber-700 font-semibold underline hover:text-amber-800"
              >
                Privacy Policy
              </Link>
              . You have the right to access, correct, or permanently delete your account and all
              associated data (including profile details, uploaded photos, and chat messages) at any
              time via our dedicated self-service portal:
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/delete-account"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm font-bold hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Account &amp; Data Deletion Portal
              </Link>
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-sm font-bold hover:bg-amber-100 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                Read Privacy Policy
              </Link>
            </div>
          </section>

          {/* Section 9: Governing Law & Consumer Dispute Resolution */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                9
              </span>
              Governing Law &amp; Consumer Dispute Resolution
            </h2>
            <p>
              These Terms are governed by the laws of the <strong>Republic of India</strong>, with
              competent courts in Guwahati, Assam exercising jurisdiction for commercial matters.
              However, if you are a consumer residing in the European Union or another jurisdiction
              with mandatory consumer protection laws, you retain the benefit of mandatory provisions
              of the law of your country of residence and the right to bring consumer claims before
              competent courts or recognized alternative dispute resolution (ADR) bodies in your
              jurisdiction.
            </p>
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200/80 flex items-start gap-3 text-xs sm:text-sm text-gray-600">
              <Scale className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-gray-900">Consumer Support SLA:</strong> Every billing,
                safety, or consumer inquiry sent to{' '}
                <span className="font-semibold text-gray-900">support@dilkaarista.com</span> or{' '}
                <span className="font-semibold text-gray-900">grievance@dilkaarista.com</span> is
                acknowledged within 24 hours and resolved within 15 working days.
              </div>
            </div>
          </section>

          {/* Footer Navigation Links */}
          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-sm">
            <Link
              href="/terms"
              className="inline-flex items-center gap-1.5 text-amber-700 font-semibold hover:underline"
            >
              <FileText className="w-4 h-4" />
              View General Terms &amp; Code of Conduct
            </Link>
            <div className="flex items-center gap-4 text-gray-600">
              <Link href="/privacy-policy" className="hover:text-amber-700 font-medium">
                Privacy Policy
              </Link>
              <Link href="/delete-account" className="hover:text-red-700 font-medium">
                Delete Account
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

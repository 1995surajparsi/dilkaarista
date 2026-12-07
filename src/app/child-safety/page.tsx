import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Scale,
  Mail,
  MapPin,
  Lock,
  UserCheck,
  Flag,
  FileText,
} from 'lucide-react';

export const metadata = {
  title: 'Child Safety Standards & Anti-CSAE Policy | Dil Kaa Rista',
  description:
    'Published Child Safety Standards and zero-tolerance policy against Child Sexual Abuse and Exploitation (CSAE) and CSAM for Dil Kaa Rista (com.dilkaarista.app).',
};

export default function ChildSafetyPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF9] text-gray-900 font-sans selection:bg-amber-200">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-linear-to-b from-red-500/10 via-amber-500/5 to-transparent py-14 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldAlert className="w-4 h-4 text-red-700" />
            Google Play Child Safety Standards Compliance
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-950 tracking-tight">
            Child Safety Standards &amp; Zero-Tolerance Policy Against CSAE
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Externally published standards for <strong>Dil Kaa Rista</strong> (Android Package:{' '}
            <code className="text-xs bg-amber-100/80 px-1.5 py-0.5 rounded">com.dilkaarista.app</code>
            ) prohibiting Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material
            (CSAM).
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Effective Date: December 7, 2026 • Last Reviewed: December 7, 2026
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200/80 shadow-xs space-y-10 text-gray-700 leading-relaxed text-sm sm:text-base">
          {/* Zero Tolerance Callout */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 sm:p-6 flex items-start gap-3.5">
            <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-red-950 text-base">
                Absolute Zero Tolerance for CSAE &amp; CSAM
              </div>
              <p className="text-sm text-red-900 leading-relaxed">
                <strong>Dil Kaa Rista</strong> strictly prohibits any form of Child Sexual Abuse and
                Exploitation (CSAE), Child Sexual Abuse Material (CSAM), grooming, sextortion,
                trafficking, or sexualization of minors (any individual under 18 years of age). Any
                user violating this policy faces immediate permanent account termination and
                mandatory reporting to relevant law enforcement authorities.
              </p>
            </div>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                1
              </span>
              Strict Adult-Only Eligibility &amp; Age Enforcement
            </h2>
            <p>
              Dil Kaa Rista is an adults-only matrimonial matchmaking platform strictly intended for
              individuals legally eligible for marriage:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-600">
              <li>
                <strong>Minimum Age Enforcement:</strong> Users under <strong>18 years of age</strong>{' '}
                are strictly prohibited from creating an account, browsing, or communicating on Dil
                Kaa Rista (and in accordance with Indian marriage law, registration requires at
                least 18 years for women and 21 years for men).
              </li>
              <li>
                <strong>Compulsory Verification Gate:</strong> Registration requires age validation,
                Indian (+91) Mobile SMS OTP authentication, and a compulsory real profile photograph
                reviewed by our safety and moderation controls.
              </li>
              <li>
                <strong>No Child Marriage Solicitation:</strong> Creating profiles on behalf of
                minors or soliciting child marriage is strictly illegal under the{' '}
                <em>Prohibition of Child Marriage Act, 2006</em> and will result in immediate
                removal and reporting.
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                2
              </span>
              Strictly Prohibited Content &amp; Behaviors
            </h2>
            <p>The following are strictly forbidden across profiles, photos, bios, and chat messages:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-600">
              <li>
                Uploading, sharing, requesting, or linking to any Child Sexual Abuse Material (CSAM)
                or sexually explicit imagery involving minors.
              </li>
              <li>
                Grooming, coercing, exploiting, or attempting to engage any minor in sexual
                conversations, exchanges, or offline meetings.
              </li>
              <li>
                Impersonating an adult while underage, or misrepresenting a minor&apos;s age in a
                matrimonial profile.
              </li>
              <li>
                Facilitating, promoting, or encouraging child exploitation, trafficking, or
                sextortion in any manner.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                3
              </span>
              Detection, Moderation &amp; Enforcement Measures
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-2xl bg-gray-50 border border-gray-200/80 p-5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                  <UserCheck className="w-4 h-4 text-amber-600" />
                  Profile &amp; Photo Moderation
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Our administration and moderation team actively reviews newly registered profiles,
                  profile photos, and flagged chat messages via our secure Admin Panel to detect
                  underage accounts, suspicious activity, or abusive behavior.
                </p>
              </div>
              <div className="rounded-2xl bg-gray-50 border border-gray-200/80 p-5 space-y-2">
                <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                  <Lock className="w-4 h-4 text-red-600" />
                  Immediate Removal &amp; Permanent Ban
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Upon identifying any suspected CSAM, CSAE, or underage account, we immediately
                  remove the offending content, permanently terminate the user&apos;s account and
                  authentication credentials, and preserve necessary audit records for law
                  enforcement where required by law.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section id="report-csae" className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                4
              </span>
              How to Report Suspected CSAE, CSAM, or Underage Users
            </h2>
            <p>
              Users and members of the public can immediately report any suspected underage profile,
              inappropriate contact, or child safety concern:
            </p>
            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-2.5 text-sm text-amber-950">
              <div className="flex items-center gap-2 font-bold">
                <Flag className="w-4 h-4 text-red-600" />
                Priority Child Safety Reporting Channels
              </div>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Direct Safety Email (Priority Escalation):</strong> Email{' '}
                  <a
                    href="mailto:grievance@dilkaarista.com?subject=URGENT%20Child%20Safety%20%2F%20CSAE%20Report%20-%20Dil%20Kaa%20Rista"
                    className="font-bold text-red-700 underline"
                  >
                    grievance@dilkaarista.com
                  </a>{' '}
                  or{' '}
                  <a
                    href="mailto:support@dilkaarista.com?subject=URGENT%20Child%20Safety%20%2F%20CSAE%20Report%20-%20Dil%20Kaa%20Rista"
                    className="font-bold text-amber-800 underline"
                  >
                    support@dilkaarista.com
                  </a>{' '}
                  with the profile name, user details, or screenshot.
                </li>
                <li>
                  <strong>Response Time:</strong> All child safety and CSAE reports are treated as
                  highest priority, acknowledged immediately, and acted upon within{' '}
                  <strong>24 hours</strong> (typically within a few hours).
                </li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                5
              </span>
              Legal Compliance &amp; Reporting to Authorities
            </h2>
            <p>
              Dil Kaa Rista complies fully with all applicable national and international child
              safety legislation, including:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-600">
              <li>
                <strong>Protection of Children from Sexual Offences (POCSO) Act, 2012 (India)</strong>
              </li>
              <li>
                <strong>Information Technology Act, 2000 (Section 67B)</strong> &amp; IT
                (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021
              </li>
              <li>
                <strong>Prohibition of Child Marriage Act, 2006 (India)</strong>
              </li>
            </ul>
            <p className="flex items-start gap-2 text-sm text-gray-700 pt-1">
              <Scale className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Confirmed instances of CSAM or CSAE are promptly reported to relevant law enforcement
                authorities, including India&apos;s{' '}
                <strong>National Cyber Crime Reporting Portal (cybercrime.gov.in)</strong> and
                applicable regional or international child protection organizations such as the{' '}
                <strong>National Center for Missing &amp; Exploited Children (NCMEC)</strong>.
              </span>
            </p>
          </section>

          {/* Section 6: Designated Child Safety Point of Contact */}
          <section id="contact" className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">
                6
              </span>
              Designated Child Safety Point of Contact
            </h2>
            <p>
              For Google Play compliance inquiries, law enforcement requests, or child safety
              escalations regarding <strong>Dil Kaa Rista (com.dilkaarista.app)</strong>:
            </p>
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200/80 space-y-2 text-sm">
              <div className="font-bold text-gray-950 text-base">Mr. Bhaskar Baruah</div>
              <div className="text-gray-600">
                Child Safety &amp; Grievance Redressal Officer — Dil Kaa Rista
              </div>
              <div className="flex items-center gap-2 text-gray-700 pt-1">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                <span>GS Road, Christian Basti, Guwahati, Kamrup (Metro), Assam 781005, India</span>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                <a
                  href="mailto:grievance@dilkaarista.com"
                  className="inline-flex items-center gap-1.5 text-amber-800 font-semibold hover:underline"
                >
                  <ShieldCheck className="w-4 h-4" />
                  grievance@dilkaarista.com
                </a>
                <a
                  href="mailto:support@dilkaarista.com"
                  className="inline-flex items-center gap-1.5 text-amber-800 font-semibold hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  support@dilkaarista.com
                </a>
              </div>
            </div>
          </section>

          {/* Related Policy Links */}
          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-sm">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 text-amber-700 font-semibold hover:underline"
            >
              <FileText className="w-4 h-4" />
              Privacy Policy
            </Link>
            <div className="flex items-center gap-4 text-gray-600">
              <Link href="/terms" className="hover:text-amber-700 font-medium">
                Terms of Service
              </Link>
              <Link href="/trader-terms" className="hover:text-amber-700 font-medium">
                Trader Terms
              </Link>
              <Link href="/delete-account" className="hover:text-red-700 font-medium">
                Account Deletion
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

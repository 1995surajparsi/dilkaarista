import React from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { ShieldCheck, Lock, Mail, MapPin, Eye, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Dil Kaa Rista Matrimonial Platform',
  description:
    'Comprehensive Privacy Policy for Dil Kaa Rista: Learn how we protect candidate data, photo privacy locks, phone number controls, and matrimonial security under Indian IT Act 2000.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF9] text-gray-900 font-sans selection:bg-amber-200">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-linear-to-b from-amber-500/10 via-amber-500/5 to-transparent py-14 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-amber-700" />
            Official Legal Document
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-950 tracking-tight">
            Privacy Policy & Data Protection
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Effective Date: November 27, 2026 • Compliant with Information Technology Act, 2000 & SPDI Rules
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200/80 shadow-xs space-y-10 text-gray-700 leading-relaxed text-sm sm:text-base">
          
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">1</span>
              Introduction & Scope
            </h2>
            <p>
              Welcome to <strong>Dil Kaa Rista</strong> ("we", "our", "us", or "Platform"). Dil Kaa Rista is India and the Northeast's trusted matrimonial matchmaking service designed to connect individuals seeking lifelong matrimonial companionship. We recognize that matrimonial matchmaking requires the handling of sensitive personal information, and we are committed to safeguarding your privacy with the highest standards of data security.
            </p>
            <p>
              This Privacy Policy explains how we collect, store, utilize, protect, and process personal data when you access or use our Android mobile application and website. By creating an account on Dil Kaa Rista, you consent to the data collection and practices described herein.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">2</span>
              Information We Collect
            </h2>
            <p>
              To offer tailored matrimonial matchmaking and verify candidate authenticity, we collect the following categories of information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-gray-600">
              <li>
                <strong>Account & Identification Data:</strong> Full legal name, verified mobile phone number (+91), email address, gender (Bride/Groom), and relationship type (Self, Son, Daughter, Brother, Sister).
              </li>
              <li>
                <strong>Demographic & Cultural Profile:</strong> Date of birth / age, height in cm, marital status, mother tongue (e.g. Assamese, Bengali, Bodo, Mishing, Hindi), religion, community / caste (e.g. Kalita, Ahom, Brahmin, Koch Rajbongshi, etc.), and optional Gotra.
              </li>
              <li>
                <strong>Location Attributes:</strong> Residential state (pinned priority for Assam and Northeast states), district / city quick-pick selection (Guwahati, Dibrugarh, Silchar, Jorhat, Nagaon, Tezpur, etc.), and country.
              </li>
              <li>
                <strong>Career & Education:</strong> Highest educational qualification, occupation / profession, organization / employer name, and annual income bracket.
              </li>
              <li>
                <strong>Lifestyle & Astrological Preferences:</strong> Dietary habits (Non-Veg, Veg, Jain, etc.), Manglik status, optional Guna Milan astrological data, and candidate biography.
              </li>
              <li>
                <strong>Photographs & Verification Documents:</strong> Profile photos uploaded by the candidate or family, and optional government ID submissions for KYC badge verification.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">3</span>
              Candidate Safety & Photo Privacy Shield
            </h2>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <Lock className="w-4 h-4 text-amber-700" />
                Granular Control Over Your Photographs
              </div>
              <p>
                We understand that privacy is paramount, particularly for female candidates. Dil Kaa Rista equips every member with three distinct photo privacy tiers:
              </p>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-gray-600">
              <li>
                <strong>Public:</strong> Photos are visible to all registered, verified members of the opposite gender.
              </li>
              <li>
                <strong>Blurred:</strong> Photos appear intentionally blurred across search results and discovery cards, only revealing candidate details and bio.
              </li>
              <li>
                <strong>Accepted Matches Only:</strong> Photos remain locked until you explicitly accept an incoming connection request or mutual interest is established.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">4</span>
              Phone Number & Contact Privacy
            </h2>
            <p>
              Your personal mobile phone number is <strong>never displayed openly</strong> on public profile cards or search screens. Prospective matches cannot view your phone number unless both parties have accepted a formal contact request.
            </p>
            <p>
              We enforce automated rate-limiting to prevent automated scraping, data mining, or commercial solicitation of our members.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">5</span>
              How We Use Your Data
            </h2>
            <p>
              The information collected on Dil Kaa Rista is used exclusively for legitimate matrimonial matchmaking purposes:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-gray-600">
              <li>Generating relevant match recommendations based on age, location, community, education, and lifestyle.</li>
              <li>Validating candidate identity through SMS/OTP verification to eliminate fraudulent or duplicate accounts.</li>
              <li>Facilitating secure in-app messaging, interest exchange, and mutual notifications.</li>
              <li>Complying with statutory requirements under the Information Technology Act, 2000.</li>
            </ul>
            <p className="font-semibold text-gray-900 pt-1">
              We DO NOT sell, rent, or trade your personal information to third-party advertisers or commercial marketing syndicates under any circumstances.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">6</span>
              Data Storage & Cryptographic Security
            </h2>
            <p>
              All candidate profile data, messages, and account details are stored using state-of-the-art encrypted databases (AES-256 at rest) with SSL/TLS encryption for all data in transit. Administrative access to our moderation dashboard is secured with multi-factor passkeys and role-based permissions restricted strictly to vetted security personnel.
            </p>
          </section>

          {/* Section 7 */}
          <section id="data-deletion" className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">7</span>
              User Rights & Account Deletion
            </h2>
            <p>
              As a valued member, you maintain complete sovereignty over your matrimonial profile:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-gray-600">
              <li>
                <strong>Profile Modification:</strong> You may edit, update, or hide your profile at any time directly through the app settings.
              </li>
              <li>
                <strong>Permanent Account &amp; Data Deletion:</strong> If you have found your life partner or choose to withdraw your profile, you can permanently delete your account or submit a data deletion request anytime at our dedicated{' '}
                <Link href="/delete-account" className="text-amber-700 font-semibold underline hover:text-amber-800">
                  Account &amp; Data Deletion Portal
                </Link>
                , or by emailing <span className="text-amber-700 font-semibold">support@dilkaarista.com</span>.
              </li>
              <li>
                Instant self-service deletion removes your profile, uploaded photos, private chats, match requests, and login credentials immediately; manual requests are permanently purged within 7 calendar days.
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/delete-account"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-sm font-bold hover:bg-red-100 transition-colors"
              >
                Request Account or Data Deletion &rarr;
              </Link>
            </div>
          </section>

          {/* Section 8 */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">8</span>
              Anti-Harassment & Strict Matrimonial Code
            </h2>
            <p>
              Dil Kaa Rista is exclusively intended for authentic matrimonial matchmaking. We maintain a zero-tolerance policy towards:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-sm sm:text-base text-gray-600">
              <li>Demands for dowry in any shape or form (strictly prohibited under the Dowry Prohibition Act, 1961).</li>
              <li>Obscene, abusive, or sexually explicit communication in chat or profile bios.</li>
              <li>Misrepresentation of age, marital status, or educational credentials.</li>
            </ul>
            <p>
              Profiles found violating these guidelines will be banned permanently with their device and phone number blacklisted from future re-registration.
            </p>
          </section>

          {/* Section 9 */}
          <section id="grievance" className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-950 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 text-sm flex items-center justify-center font-bold">9</span>
              Grievance Redressal Officer (IT Act Compliance)
            </h2>
            <p>
              In accordance with the Information Technology Act, 2000 and the Rules made thereunder, the contact details of the designated Grievance Officer for Dil Kaa Rista are provided below:
            </p>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200/80 space-y-2 text-sm">
              <div className="font-bold text-gray-900 text-base">Mr. Bhaskar Baruah</div>
              <div className="text-gray-600">Grievance Redressal Officer, Dil Kaa Rista</div>
              <div className="flex items-center gap-2 text-gray-700 pt-1">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>GS Road, Christian Basti, Guwahati, Kamrup (Metro), Assam 781005</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Mail className="w-4 h-4 text-amber-600" />
                <span>grievance@dilkaarista.com / support@dilkaarista.com</span>
              </div>
              <p className="text-xs text-gray-500 pt-2">
                All consumer complaints and safety inquiries will be acknowledged within 24 hours and resolved within 15 working days as stipulated by law.
              </p>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}

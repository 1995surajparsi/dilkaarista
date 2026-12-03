'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Download,
  ShieldCheck,
  Lock,
  Heart,
  Sparkles,
  MapPin,
  CheckCircle2,
  Users,
  MessageCircle,
  Eye,
  EyeOff,
  Flame,
  ArrowRight,
  Smartphone,
  ChevronDown,
  Calendar,
  Building,
  GraduationCap,
  Star,
  Award,
} from 'lucide-react';

const ASSAM_HIGHLIGHT_CITIES = [
  'Guwahati (Kamrup Metro)',
  'Dibrugarh',
  'Silchar (Cachar)',
  'Jorhat',
  'Nagaon',
  'Tezpur (Sonitpur)',
  'Tinsukia',
  'Sivasagar',
  'Bongaigaon',
  'Kokrajhar (BTR)',
  'Barpeta',
  'Golaghat',
];

const ASSAM_COMMUNITIES = [
  'Kalita',
  'Ahom',
  'Assamese Brahmin',
  'Koch Rajbongshi',
  'Bodo / Kachari',
  'Chutia',
  'Moran & Matak',
  'Sonowal Kachari',
  'Mishing',
  'Karbi',
  'Rabha',
  'Assamese Muslim',
  'Tea Tribe / Adivasi',
  'General / No Caste Bar',
];

const FAQS = [
  {
    q: 'Why does Dil Kaa Rista give first preference to Assam and the Northeast?',
    a: 'Northeast India and Assam possess distinct cultural heritage, languages (Assamese, Bodo, Mishing, Karbi), gotras, and family values. Traditional pan-India matrimony platforms often group northeast profiles into generic categories. Dil Kaa Rista is architected specifically with 1-tap district filters (all 35 Assam districts), specific community selectors, and Assam-cultured bio templates, giving local singles and families the dignity and accuracy they deserve.',
  },
  {
    q: 'How does candidate privacy and photo locking work?',
    a: 'Your safety is our foremost priority. Members can set their photos to "Public", "Blurred", or "Accepted Matches Only". Phone numbers are never exposed publicly; they can only be unlocked when both families or candidates accept each other\'s contact requests. Screenshots are restricted on sensitive screens to prevent unauthorized distribution.',
  },
  {
    q: 'How is user authenticity and mobile verification handled?',
    a: 'Every single account requires mandatory mobile phone verification via OTP and email verification. Additionally, members can submit government ID (Aadhaar, Passport, Voter ID) to earn the verified gold checkmark badge. Duplicate, commercial, or spam profiles are promptly flagged by our admin moderation queue.',
  },
  {
    q: 'How do I download and install the Android APK on my smartphone?',
    a: 'Simply tap the "Download APK" button on this website to save dil-kaa-rista.apk (approx. 75.9 MB). When opened, tap "Install". If prompted by Android, toggle "Allow from this source" in Settings > Security. Once installed, launch the app, sign in or register through our step-by-step guided setup in under 2 minutes.',
  },
  {
    q: 'Is there any fee to register and explore matrimonial matches?',
    a: 'Registration, profile creation, Assam district discovery, and browsing matches are 100% free. Optional premium memberships unlock unlimited contact requests, direct priority messaging, and astrological Kundli matching scores.',
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'auth' | 'matches' | 'chat'>('auth');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-gray-900 font-sans selection:bg-amber-200">
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32">
        {/* Decorative Top-Right Blob matching the mobile app */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-linear-to-br from-amber-300 via-orange-400 to-amber-500 opacity-25 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-linear-to-tr from-amber-200 via-rose-300 to-orange-300 opacity-20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Regional Priority Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm font-semibold shadow-xs">
                <span className="text-base">🌾</span>
                <span>Assam & Northeast First-Preference Matrimony</span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span className="hidden sm:inline-block text-amber-600 font-bold">100% Verified Profiles</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif text-gray-950 tracking-tight leading-[1.12]">
                Where Hearts Meet & <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-600 via-orange-600 to-amber-700">
                  Destinies Align
                </span>
              </h1>

              {/* Tagline / Subtitle */}
              <p className="text-lg sm:text-xl text-gray-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Experience Dil Kaa Rista: India’s premier matrimonial network designed with dedicated Assam community filters, OTP mobile verification, and absolute photo & phone privacy.
              </p>

              {/* Feature Highlights Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-700 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  35 Assam Districts 1-Tap Pick
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-700 shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  Photo Blur & Privacy Lock
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-700 shadow-xs">
                  <Sparkles className="w-4 h-4 text-orange-600" />
                  Assam Cultured Bio Generator
                </span>
              </div>

              {/* Download Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href="/dil-kaa-rista.apk"
                  download="dil-kaa-rista.apk"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-bold text-white bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 shadow-xl shadow-orange-500/25 hover:shadow-2xl transition-all transform hover:-translate-y-0.5"
                >
                  <Download className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-[11px] font-medium opacity-90 uppercase tracking-wider">Direct Download</div>
                    <div className="text-base font-extrabold leading-none">Android APK (v1.0.0)</div>
                  </div>
                  <span className="bg-white/20 text-white text-[11px] px-2 py-0.5 rounded-md font-semibold ml-2">75.9 MB</span>
                </a>

                <Link
                  href="/privacy-policy"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 shadow-xs transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Privacy Policy & Safety</span>
                </Link>
              </div>

              {/* Security Banner Note */}
              <div className="pt-2 flex items-center justify-center lg:justify-start gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-gray-400" /> End-to-End Encrypted
                </span>
                <span>•</span>
                <span>No Third-Party Ad Trackers</span>
                <span>•</span>
                <span>Strict Anti-Dowry Matrimony</span>
              </div>
            </div>

            {/* Right Phone Mockup */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-[320px] sm:w-[350px]">
                {/* Glow ring */}
                <div className="absolute inset-0 bg-linear-to-tr from-amber-400 via-orange-500 to-rose-400 rounded-[50px] blur-xl opacity-30 animate-pulse" />

                {/* Smartphone Device Frame */}
                <div className="relative bg-gray-900 rounded-[48px] p-3 shadow-2xl border-4 border-gray-800">
                  {/* Screen Speaker / Camera Notch */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-gray-900 rounded-full z-30 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-gray-800 mr-2" />
                    <div className="w-12 h-1.5 rounded-full bg-gray-800" />
                  </div>

                  {/* Inside Screen Content */}
                  <div className="relative bg-[#FDFBF9] rounded-[40px] overflow-hidden pt-8 pb-6 px-5 border border-amber-100 flex flex-col justify-between min-h-[580px]">
                    {/* Top Right Blob inside mockup */}
                    <div className="absolute -top-10 -right-10 w-36 h-36 rounded-bl-[60px] bg-linear-to-br from-amber-300 via-orange-400 to-amber-600 opacity-90 z-0" />

                    {/* App Header */}
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full overflow-hidden bg-white shadow-xs">
                            <Image src="/logo.jpeg" alt="Logo" width={28} height={28} />
                          </div>
                          <span className="font-extrabold text-sm text-gray-900 font-serif">Dil Kaa Rista</span>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          Assam #1
                        </span>
                      </div>

                      {/* Screen Title */}
                      <div className="mb-4">
                        <h3 className="text-xl font-extrabold text-gray-900">Create Account</h3>
                        <p className="text-xs text-gray-500">Step 4 of 6: Location & Roots</p>
                      </div>

                      {/* Mockup Form Cards */}
                      <div className="space-y-3">
                        {/* Pinned Assam Priority Badge */}
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-2 text-center">
                          <p className="text-[11px] font-bold text-amber-800">
                            🌾 Assam Matrimonial Network Priority
                          </p>
                        </div>

                        {/* District Quick Chips */}
                        <div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                            Quick District Pick
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur'].map((c, i) => (
                              <span
                                key={c}
                                className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border ${
                                  i === 0
                                    ? 'bg-orange-50 border-orange-500 text-orange-700 font-bold'
                                    : 'bg-white border-gray-200 text-gray-700'
                                }`}
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Community Pick */}
                        <div>
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                            Community / Caste
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {['Kalita', 'Ahom', 'Brahmin', 'Koch Rajbongshi'].map((c, i) => (
                              <span
                                key={c}
                                className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border ${
                                  i === 0
                                    ? 'bg-orange-50 border-orange-500 text-orange-700 font-bold'
                                    : 'bg-white border-gray-200 text-gray-700'
                                }`}
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Elevated Card */}
                        <div className="bg-white rounded-xl p-2.5 shadow-sm border border-orange-200">
                          <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                            VERIFIED MOBILE
                          </div>
                          <div className="flex items-center justify-between pt-0.5">
                            <span className="text-xs font-bold text-gray-900">+91 98640 •••••</span>
                            <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
                              <CheckCircle2 className="w-3 h-3" /> OTP Verified
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mockup Button */}
                    <div className="relative z-10 pt-4">
                      <div className="w-full py-2.5 rounded-full bg-linear-to-r from-amber-500 to-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md">
                        <span>CONTINUE TO LIFESTYLE</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-[10px] text-center text-gray-400 mt-2">
                        Already have an account? <span className="text-orange-600 font-bold">Sign in</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Trust Card Top Left */}
                <div className="absolute -left-6 top-24 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">100% Verified</div>
                    <div className="text-[10px] text-gray-500">Government ID & Mobile OTP</div>
                  </div>
                </div>

                {/* Floating Trust Card Bottom Right */}
                <div className="absolute -right-6 bottom-16 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Photo Privacy Shield</div>
                    <div className="text-[10px] text-gray-500">Lock photos until matched</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= ASSAM & NORTHEAST PRIORITY SECTION ================= */}
      <section id="assam-priority" className="py-20 bg-linear-to-b from-amber-50/50 via-white to-amber-50/30 border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 uppercase tracking-wider">
              🌾 Cultural Heritage First
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-900 mt-3 tracking-tight">
              Tailored for Assam & Northeast Families
            </h2>
            <p className="text-base text-gray-600 mt-4 leading-relaxed">
              We understand that matrimonial decisions in Assam are rooted in shared heritage, language, community traditions, and mutual values. Dil Kaa Rista places Northeast candidates first.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1: Districts */}
            <div className="bg-white rounded-3xl p-8 border border-amber-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">35 Assam Districts Quick Select</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Instant 1-tap filtering for Guwahati, Dibrugarh, Silchar, Jorhat, Nagaon, Tezpur, Tinsukia, Sivasagar, Bongaigaon, and every town across the Brahmaputra and Barak valleys.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {ASSAM_HIGHLIGHT_CITIES.slice(0, 6).map((city) => (
                  <span key={city} className="text-[11px] px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-medium">
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Box 2: Communities */}
            <div className="bg-white rounded-3xl p-8 border border-amber-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-600 flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Respected Community Profiles</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Dedicated matchmaking categories for Kalita, Ahom, Assamese Brahmin, Koch Rajbongshi, Bodo/Kachari, Chutia, Moran, Matak, Sonowal, Mishing, Karbi, Rabha, and beyond.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {ASSAM_COMMUNITIES.slice(0, 6).map((c) => (
                  <span key={c} className="text-[11px] px-2.5 py-1 rounded-lg bg-orange-50 text-orange-800 font-medium">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Box 3: Cultured Bio & Gotra */}
            <div className="bg-white rounded-3xl p-8 border border-amber-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Assam Bio Generator & Gotra</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Our 1-tap bio generator creates an elegant, culturally respectful matrimonial introduction reflecting your hometown upbringing, educational achievements, and family values.
              </p>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-[11px] text-gray-600 italic">
                "Born & brought up in Guwahati. Respectable Kalita family. B.Tech working in Assam Govt PSU..."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= APP FEATURES SHOWCASE ================= */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 uppercase tracking-wider">
              📱 Built for Peace of Mind
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-900 mt-3 tracking-tight">
              A Modern Matrimonial Experience
            </h2>
            <p className="text-base text-gray-600 mt-4 leading-relaxed">
              Every detail is engineered with zero compromise on candidate safety, speed, and genuine connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-amber-50/50 transition-colors border border-gray-200/70">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-4 shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">100% Mobile OTP Verification</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                No fake bots or phantom accounts. Every account is verified with a mobile OTP and monitored by human administrators.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-amber-50/50 transition-colors border border-gray-200/70">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center mb-4 shadow-sm">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Photo Privacy & Blur Lock</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Choose whether your photos are public, blurred, or only viewable by candidates whose connection request you accept.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-amber-50/50 transition-colors border border-gray-200/70">
              <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center mb-4 shadow-sm">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Instant Chat with Offline Cache</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Connect with prospective matches through real-time encrypted messaging that loads instantly without frustrating spinners.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-amber-50/50 transition-colors border border-gray-200/70">
              <div className="w-10 h-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center mb-4 shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Kundli & Horoscope Compatibility</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Optional Guna Milan, Manglik dosha checks, and cultural astrological matching scores calculated right within each candidate card.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-amber-50/50 transition-colors border border-gray-200/70">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center mb-4 shadow-sm">
                <Smartphone className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Native Android Performance</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Built natively for Android with butter-smooth animations, keyboard auto-scroll avoidance, and low battery consumption.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-amber-50/50 transition-colors border border-gray-200/70">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center mb-4 shadow-sm">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Family & Self Profiles</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Whether creating a profile for yourself, your son, daughter, brother, or sister, the flow tailors partner recommendations accordingly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATISTICS BANNER ================= */}
      <section className="py-16 bg-linear-to-r from-amber-600 via-orange-600 to-amber-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-black font-serif">10,000+</div>
              <div className="text-xs sm:text-sm font-medium text-amber-100 mt-1 uppercase tracking-wider">
                Verified Members
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-black font-serif">35/35</div>
              <div className="text-xs sm:text-sm font-medium text-amber-100 mt-1 uppercase tracking-wider">
                Assam Districts Covered
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-black font-serif">98.4%</div>
              <div className="text-xs sm:text-sm font-medium text-amber-100 mt-1 uppercase tracking-wider">
                Candidate Satisfaction
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-black font-serif">100%</div>
              <div className="text-xs sm:text-sm font-medium text-amber-100 mt-1 uppercase tracking-wider">
                Mobile OTP Authenticated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS (3 SIMPLE STEPS) ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 uppercase tracking-wider">
              🚀 3 Simple Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-900 mt-3 tracking-tight">
              Begin Your Journey to Lifelong Companionship
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="relative bg-gray-50 rounded-3xl p-8 border border-gray-200">
              <div className="text-5xl font-black text-amber-200/80 mb-4 font-serif">01</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Install & Verify Phone</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Download the APK, verify your phone number via instant OTP, and set up your candidate profile with candidate credentials.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative bg-gray-50 rounded-3xl p-8 border border-gray-200">
              <div className="text-5xl font-black text-amber-200/80 mb-4 font-serif">02</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Select Roots & Lifestyle</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Pick your home district (Guwahati, Dibrugarh, etc.), cultural community, profession, education, and photo privacy preference.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative bg-gray-50 rounded-3xl p-8 border border-gray-200">
              <div className="text-5xl font-black text-amber-200/80 mb-4 font-serif">03</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Connect Safely & Chat</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Browse curated matches, exchange interest requests with full consent, and converse directly in our instant messaging suite.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DOWNLOAD & INSTALLATION GUIDE SECTION ================= */}
      <section id="download" className="py-20 bg-linear-to-b from-[#FDFBF9] to-amber-50/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-linear-to-br from-gray-900 via-gray-950 to-gray-900 rounded-[36px] p-8 sm:p-12 text-white shadow-2xl border border-gray-800 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-linear-to-br from-amber-500/20 to-orange-500/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  <Smartphone className="w-3.5 h-3.5" />
                  Official Android Release
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-white tracking-tight">
                  Download Dil Kaa Rista for Android
                </h2>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Get the complete matrimonial app on your Android device today. Direct secure download with zero third-party ads.
                </p>

                {/* File Details */}
                <div className="flex flex-wrap gap-4 text-xs text-gray-400 pt-1">
                  <span>Version: <strong className="text-white">v1.0.0</strong></span>
                  <span>•</span>
                  <span>Size: <strong className="text-white">75.9 MB</strong></span>
                  <span>•</span>
                  <span>Android 7.0 (Nougat) or newer</span>
                </div>

                <div className="pt-3">
                  <a
                    href="/dil-kaa-rista.apk"
                    download="dil-kaa-rista.apk"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-bold text-white bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 shadow-xl shadow-orange-500/30 transition-all transform hover:-translate-y-0.5"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download Official APK (dil-kaa-rista.apk)</span>
                  </a>
                </div>
              </div>

              {/* Install steps checklist */}
              <div className="lg:col-span-5 bg-gray-800/60 rounded-2xl p-6 border border-gray-700/60 backdrop-blur-xs">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Quick Installation (1 Minute)
                </h4>
                <ol className="space-y-3 text-xs text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">1</span>
                    <span>Tap <strong>Download Official APK</strong> above to save the file.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">2</span>
                    <span>Open downloaded APK. If asked, toggle <em>"Allow installation from this source"</em>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">3</span>
                    <span>Tap <strong>Install</strong> and launch the app to complete registration!</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ACCORDION SECTION ================= */}
      <section id="faq" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 uppercase tracking-wider">
              ❓ Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-gray-900 mt-3 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200/80 bg-gray-50/50 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-gray-900 text-base hover:text-amber-600 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-gray-600 leading-relaxed border-t border-gray-100/80 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

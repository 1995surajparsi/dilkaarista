'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Lock, Heart, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800/80">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-amber-500/20 ring-2 ring-amber-500/30 flex items-center justify-center">
                <Image
                  src="/logo.jpeg"
                  alt="Dil Kaa Rista"
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white font-serif tracking-tight">
                  Dil Kaa Rista
                </span>
                <p className="text-xs text-amber-400 font-medium">Dil Se Dil Milte</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              India and the Northeast’s premier matchmaking platform, built with deep reverence for cultural roots, Assamese traditions, and absolute candidate privacy.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                100% Mobile OTP Verified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                Photo Privacy Shield
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#features" className="hover:text-amber-400 transition-colors">
                  App Showcase
                </Link>
              </li>
              <li>
                <Link href="/#assam-priority" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  <span>Assam Matchmaking</span>
                  <ArrowUpRight className="w-3 h-3 text-amber-500" />
                </Link>
              </li>
              <li>
                <Link href="/#download" className="hover:text-amber-400 transition-colors">
                  Download Android APK
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-amber-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-amber-400 transition-colors flex items-center gap-1 text-amber-300">
                  <Lock className="w-3 h-3 text-amber-400" />
                  <span>Admin Panel</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Legal & Trust
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-amber-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/trader-terms" className="hover:text-amber-400 transition-colors">
                  Trader Status Terms
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy#grievance" className="hover:text-amber-400 transition-colors">
                  Grievance Officer (IT Act)
                </Link>
              </li>
              <li>
                <Link href="/terms#code-of-conduct" className="hover:text-amber-400 transition-colors">
                  Matrimonial Code of Conduct
                </Link>
              </li>
              <li>
                <Link href="/child-safety" className="hover:text-amber-400 transition-colors">
                  Child Safety Standards (CSAE)
                </Link>
              </li>
              <li>
                <Link href="/delete-account" className="hover:text-amber-400 transition-colors">
                  Account &amp; Data Deletion
                </Link>
              </li>
            </ul>
          </div>

          {/* Assam & Northeast Hub */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Regional Presence
            </h4>
            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>GS Road, Christian Basti, Guwahati, Kamrup (Metro), Assam 781005</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>support@dilkaarista.com</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                <span>grievance@dilkaarista.com</span>
              </div>
              <p className="pt-2 text-[11px] text-gray-500">
                Serving all 35 Assam Districts, Meghalaya, Tripura, Arunachal, Nagaland, Manipur, Mizoram & Global NRI Communities.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 Dil Kaa Rista. All rights reserved. Registered Indian Matrimonial Platform.</p>
          <div className="flex items-center gap-4">
            <span className="text-gray-400 flex items-center gap-1">
              Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for lifelong journeys
            </span>
            <span className="text-gray-700">|</span>
            <Link href="/admin/login" className="text-gray-500 hover:text-amber-400 transition-colors">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

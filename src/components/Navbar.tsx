'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Download, ShieldCheck, Lock, Menu, X, Heart, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-amber-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-amber-500/30 shadow-sm flex items-center justify-center bg-amber-50">
              <Image
                src="/logo.jpeg"
                alt="Dil Kaa Rista Logo"
                width={44}
                height={44}
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-gray-900 font-serif">
                  Dil Kaa Rista
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                  ASSAM #1
                </span>
              </div>
              <p className="text-[11px] font-medium text-amber-600 tracking-wide">
                Dil Se Dil Milte • Matrimonial Network
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#features"
              className="text-sm font-semibold text-gray-700 hover:text-amber-600 transition-colors"
            >
              App Features
            </Link>
            <Link
              href="/#assam-priority"
              className="text-sm font-semibold text-gray-700 hover:text-amber-600 transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Assam Priority
            </Link>
            <Link
              href="/privacy-policy"
              className="text-sm font-semibold text-gray-700 hover:text-amber-600 transition-colors flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm font-semibold text-gray-700 hover:text-amber-600 transition-colors"
            >
              Terms of Service
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors border border-gray-200"
              title="Restricted Staff & Admin Portal"
            >
              <Lock className="w-3.5 h-3.5 text-amber-600" />
              Admin Portal
            </Link>

            <a
              href="/dil-kaa-rista.apk"
              download="dil-kaa-rista.apk"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-white bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 shadow-md shadow-orange-500/20 hover:shadow-lg transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download APK</span>
              <span className="bg-white/25 px-1.5 py-0.5 rounded text-[10px]">v1.0.0</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="/dil-kaa-rista.apk"
              download="dil-kaa-rista.apk"
              className="p-2 text-white bg-amber-500 rounded-full shadow-xs"
              title="Download APK"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <Link
            href="/#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-amber-50"
          >
            App Features
          </Link>
          <Link
            href="/#assam-priority"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-amber-50"
          >
            🌾 Assam & Northeast Priority
          </Link>
          <Link
            href="/privacy-policy"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-amber-50"
          >
            🛡️ Privacy Policy
          </Link>
          <Link
            href="/terms"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-amber-50"
          >
            📜 Terms of Service
          </Link>
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <Link
              href="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200"
            >
              <Lock className="w-3.5 h-3.5 text-amber-600" />
              Admin Portal
            </Link>
            <a
              href="/dil-kaa-rista.apk"
              download="dil-kaa-rista.apk"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold text-white bg-linear-to-r from-amber-500 to-orange-600 shadow-md"
            >
              <Download className="w-4 h-4" />
              Download APK for Android (v1.0.0)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

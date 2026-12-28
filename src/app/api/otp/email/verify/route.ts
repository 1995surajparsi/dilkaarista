import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cleanEmail = String(body?.email || '').trim().toLowerCase();
    const cleanOtp = String(body?.otp || '').replace(/[^0-9]/g, '');

    if (!cleanEmail || !cleanEmail.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (cleanOtp.length < 6 || cleanOtp.length > 8) {
      return NextResponse.json(
        { success: false, error: 'Please enter the verification code sent to your email.' },
        { status: 400 }
      );
    }

    const emailOtpStore = globalThis.__dkrEmailOtpStore;
    const record = emailOtpStore?.get(cleanEmail);

    if (record) {
      if (Date.now() > record.expiresAt) {
        emailOtpStore?.delete(cleanEmail);
        return NextResponse.json(
          { success: false, error: 'OTP has expired. Please request a new OTP.' },
          { status: 400 }
        );
      }

      if (record.attempts >= 5) {
        emailOtpStore?.delete(cleanEmail);
        return NextResponse.json(
          { success: false, error: 'Too many failed attempts. Please request a new OTP.' },
          { status: 429 }
        );
      }

      if (record.otp !== cleanOtp) {
        record.attempts += 1;
        return NextResponse.json(
          { success: false, error: 'Incorrect OTP code.' },
          { status: 400 }
        );
      }

      emailOtpStore?.delete(cleanEmail);
      return NextResponse.json({ success: true });
    }

    // Fallback: verify via Supabase Auth Email OTP
    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qilkmbiakqwxrklpwkzm.supabase.co';
    const anonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_ZQkNEk_Y8dF21UzPCmsmig_xh0lPz9D';
    const supabase = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await supabase.auth.verifyOtp({
      email: cleanEmail,
      token: cleanOtp,
      type: 'email',
    });

    if (error || !data?.user?.id) {
      return NextResponse.json(
        { success: false, error: error?.message || 'Incorrect or expired Email OTP.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Verification failed.' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const digits = String(body?.phone || '').replace(/[^0-9]/g, '');
    const phone10 = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    const cleanOtp = String(body?.otp || '').replace(/[^0-9]/g, '');
    const newPassword = String(body?.newPassword || '').trim();
    const fallbackEmail = String(body?.email || '').trim().toLowerCase();

    if (!/^[6-9]\d{9}$/.test(phone10)) {
      return NextResponse.json({ success: false, error: 'Invalid 10-digit mobile number.' }, { status: 400 });
    }
    if (newPassword.length < 6) {
      return NextResponse.json({ success: false, error: 'Password must be at least 6 characters.' }, { status: 400 });
    }

    const otpStore = globalThis.__dkrPhoneOtpStore;
    const record = otpStore?.get(phone10);

    if (!record) {
      return NextResponse.json({ success: false, error: 'No active OTP found. Request a new SMS OTP.' }, { status: 400 });
    }
    if (Date.now() > record.expiresAt) {
      otpStore?.delete(phone10);
      return NextResponse.json({ success: false, error: 'OTP expired. Request a new SMS OTP.' }, { status: 400 });
    }
    if (record.attempts >= 5) {
      otpStore?.delete(phone10);
      return NextResponse.json({ success: false, error: 'Too many failed attempts. Request a new OTP.' }, { status: 429 });
    }
    if (record.otp !== cleanOtp) {
      record.attempts += 1;
      return NextResponse.json({ success: false, error: 'Incorrect SMS OTP.' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qilkmbiakqwxrklpwkzm.supabase.co';
    const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data, error: listErr } = await supabase.auth.admin.listUsers({ perPage: 200 });
    if (listErr || !data?.users) {
      return NextResponse.json({ success: false, error: 'Unable to query user accounts.' }, { status: 500 });
    }

    const target = data.users.find((u) => {
      const mPhone = String(u.user_metadata?.phone || u.phone || '').replace(/[^0-9]/g, '').slice(-10);
      if (mPhone === phone10) return true;
      if (fallbackEmail && u.email?.toLowerCase() === fallbackEmail) return true;
      return false;
    });

    if (!target) {
      return NextResponse.json(
        { success: false, error: 'No account found for this mobile number or email.' },
        { status: 404 }
      );
    }

    const { error: updateErr } = await supabase.auth.admin.updateUserById(target.id, {
      password: newPassword,
      user_metadata: {
        ...(target.user_metadata || {}),
        phone: phone10,
      },
    });

    if (updateErr) {
      return NextResponse.json({ success: false, error: updateErr.message }, { status: 500 });
    }

    otpStore?.delete(phone10);
    return NextResponse.json({ success: true, email: target.email });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Password reset failed.' },
      { status: 500 }
    );
  }
}

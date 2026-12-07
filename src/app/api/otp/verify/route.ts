import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const digits = String(body?.phone || '').replace(/[^0-9]/g, '');
    const phone10 = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    const cleanOtp = String(body?.otp || '').replace(/[^0-9]/g, '');

    const otpStore = globalThis.__dkrPhoneOtpStore;
    const record = otpStore?.get(phone10);

    if (!record) {
      return NextResponse.json(
        { success: false, error: 'No active OTP found for this number. Please request a new OTP.' },
        { status: 400 }
      );
    }

    if (Date.now() > record.expiresAt) {
      otpStore?.delete(phone10);
      return NextResponse.json(
        { success: false, error: 'OTP has expired. Please request a new OTP.' },
        { status: 400 }
      );
    }

    if (record.attempts >= 5) {
      otpStore?.delete(phone10);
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

    otpStore?.delete(phone10);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Verification failed.' },
      { status: 500 }
    );
  }
}

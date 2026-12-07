import { NextRequest, NextResponse } from 'next/server';

const FAST2SMS_API_URL = 'https://www.fast2sms.com/dev/bulkV2';

// Shared in-memory store for single-instance Node runtimes (for multi-region serverless, move to Supabase table)
declare global {
  var __dkrPhoneOtpStore: Map<string, { otp: string; expiresAt: number; attempts: number }> | undefined;
}

const otpStore =
  globalThis.__dkrPhoneOtpStore ||
  (globalThis.__dkrPhoneOtpStore = new Map<string, { otp: string; expiresAt: number; attempts: number }>());

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawPhone = String(body?.phone || '');
    const digits = rawPhone.replace(/[^0-9]/g, '');
    const phone10 = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

    if (!/^[6-9]\d{9}$/.test(phone10)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid 10-digit Indian mobile number.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.FAST2SMS_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'FAST2SMS_API_KEY is not configured on the server.' },
        { status: 500 }
      );
    }

    const otpCode = String(Math.floor(100000 + Math.random() * 900000));

    // Try dedicated OTP route first, fallback to Quick SMS ('q') route
    let sent = false;
    let lastError = 'Failed to dispatch SMS OTP.';

    const otpRes = await fetch(FAST2SMS_API_URL, {
      method: 'POST',
      headers: {
        authorization: apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        route: 'otp',
        variables_values: otpCode,
        numbers: phone10,
      }),
    });
    const otpData = await otpRes.json().catch(() => null);
    if (otpRes.ok && otpData?.return === true) {
      sent = true;
    } else {
      lastError = Array.isArray(otpData?.message)
        ? otpData.message.join(' ')
        : String(otpData?.message || lastError);

      const quickRes = await fetch(FAST2SMS_API_URL, {
        method: 'POST',
        headers: {
          authorization: apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          route: 'q',
          message: `Your Dil Kaa Rista verification OTP is ${otpCode}. Valid for 5 minutes.`,
          language: 'english',
          flash: 0,
          numbers: phone10,
        }),
      });
      const quickData = await quickRes.json().catch(() => null);
      if (quickRes.ok && quickData?.return === true) {
        sent = true;
      } else if (quickData?.message) {
        lastError = Array.isArray(quickData.message)
          ? quickData.message.join(' ')
          : String(quickData.message);
      }
    }

    if (!sent) {
      return NextResponse.json({ success: false, error: lastError }, { status: 502 });
    }

    otpStore.set(phone10, {
      otp: otpCode,
      expiresAt: Date.now() + 5 * 60 * 1000,
      attempts: 0,
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Unexpected server error.' },
      { status: 500 }
    );
  }
}

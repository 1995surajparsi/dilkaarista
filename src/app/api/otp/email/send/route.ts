import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';

declare global {
  var __dkrEmailOtpStore: Map<string, { otp: string; expiresAt: number; attempts: number }> | undefined;
}

const emailOtpStore =
  globalThis.__dkrEmailOtpStore ||
  (globalThis.__dkrEmailOtpStore = new Map<string, { otp: string; expiresAt: number; attempts: number }>());

function buildOtpHtml(otpCode: string): string {
  return `
    <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #fed7aa;border-radius:16px;background:#fffbf7;">
      <h2 style="color:#9a3412;margin-top:0;">Dil Kaa Rista Verification</h2>
      <p style="color:#374151;font-size:15px;">Use the 6-digit code below to verify your email address:</p>
      <div style="font-size:32px;font-weight:800;letter-spacing:6px;color:#ea580c;background:#fff;padding:16px;text-align:center;border-radius:12px;border:1px solid #fed7aa;margin:18px 0;">
        ${otpCode}
      </div>
      <p style="color:#6b7280;font-size:13px;">This code is valid for 5 minutes. If you did not request this, you can safely ignore this email.</p>
    </div>
  `;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cleanEmail = String(body?.email || '').trim().toLowerCase();

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtpout.secureserver.net';
    const smtpPort = Number(process.env.SMTP_PORT || '465');
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const fromAddress =
      process.env.OTP_EMAIL_FROM?.trim() ||
      (smtpUser ? `Dil Kaa Rista <${smtpUser}>` : 'Dil Kaa Rista <onboarding@resend.dev>');

    // 1. GoDaddy / Custom SMTP (Primary when SMTP_USER and SMTP_PASS are configured)
    if (smtpHost && smtpUser && smtpPass) {
      const otpCode = String(Math.floor(100000 + Math.random() * 900000));
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          rejectUnauthorized: true,
        },
      });

      await transporter.sendMail({
        from: fromAddress,
        to: cleanEmail,
        subject: `${otpCode} is your Dil Kaa Rista verification code`,
        text: `Your Dil Kaa Rista verification OTP is ${otpCode}. Valid for 5 minutes.`,
        html: buildOtpHtml(otpCode),
      });

      emailOtpStore.set(cleanEmail, {
        otp: otpCode,
        expiresAt: Date.now() + 5 * 60 * 1000,
        attempts: 0,
      });

      return NextResponse.json({ success: true, provider: 'smtp' });
    }

    // 2. Optional Resend fallback
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const otpCode = String(Math.floor(100000 + Math.random() * 900000));

      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [cleanEmail],
          subject: `${otpCode} is your Dil Kaa Rista verification code`,
          html: buildOtpHtml(otpCode),
        }),
      });

      if (!emailRes.ok) {
        const errData = await emailRes.json().catch(() => null);
        return NextResponse.json(
          { success: false, error: errData?.message || 'Failed to send verification email.' },
          { status: 502 }
        );
      }

      emailOtpStore.set(cleanEmail, {
        otp: otpCode,
        expiresAt: Date.now() + 5 * 60 * 1000,
        attempts: 0,
      });

      return NextResponse.json({ success: true, provider: 'resend' });
    }

    // 3. Fallback: use Supabase Auth built-in Email OTP
    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qilkmbiakqwxrklpwkzm.supabase.co';
    const anonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_ZQkNEk_Y8dF21UzPCmsmig_xh0lPz9D';
    const supabase = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await supabase.auth.signInWithOtp({
      email: cleanEmail,
      options: { shouldCreateUser: true },
    });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, provider: 'supabase' });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Unable to send Email OTP.' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const id = String(body?.id || '').trim();

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing user id.' }, { status: 400 });
    }

    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qilkmbiakqwxrklpwkzm.supabase.co';
    const secretKey =
      process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

    const supabase = createClient(supabaseUrl, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Clean up related records first
    await supabase.from('match_requests').delete().or(`sender_id.eq.${id},receiver_id.eq.${id}`);
    await supabase.from('messages').delete().or(`sender_id.eq.${id},receiver_id.eq.${id}`);
    await supabase.from('shortlists').delete().or(`user_id.eq.${id},profile_id.eq.${id}`);

    const { error: profileError } = await supabase.from('profiles').delete().eq('id', id);
    if (profileError) {
      return NextResponse.json({ success: false, error: profileError.message }, { status: 500 });
    }

    // Also delete from Supabase Auth (auth.users) so the account cannot log back in
    try {
      await supabase.auth.admin.deleteUser(id);
    } catch {
      // Ignored if orphan profile without auth.users entry
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to delete user.' },
      { status: 500 }
    );
  }
}

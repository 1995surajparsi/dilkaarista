import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { AdminCandidate, AdminMessage, AdminMatchRequest } from '@/data/mockAdminData';

const DEFAULT_SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qilkmbiakqwxrklpwkzm.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_ZQkNEk_Y8dF21UzPCmsmig_xh0lPz9D';
const REVOKED_LEGACY_KEY = 'sb_secret_4xqPB2ah4ndhfyl7fiTh6A_Ai42fW3U';

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (typeof window === 'undefined') {
    if (!DEFAULT_SUPABASE_URL || !DEFAULT_SUPABASE_ANON_KEY) return null;
    return createClient(DEFAULT_SUPABASE_URL, DEFAULT_SUPABASE_ANON_KEY);
  }

  // Check if admin has configured a custom key in browser storage
  const customUrl = localStorage.getItem('dkr_custom_supabase_url');
  let customKey = localStorage.getItem('dkr_custom_supabase_key');
  if (customKey?.trim() === REVOKED_LEGACY_KEY) {
    localStorage.removeItem('dkr_custom_supabase_key');
    customKey = null;
  }

  const finalUrl = customUrl?.trim() || DEFAULT_SUPABASE_URL;
  const finalKey = customKey?.trim() || DEFAULT_SUPABASE_ANON_KEY;

  if (!finalUrl || !finalKey) return null;

  if (!cachedClient) {
    cachedClient = createClient(finalUrl, finalKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }

  return cachedClient;
}

export function resetSupabaseClient(url?: string, anonKey?: string): SupabaseClient | null {
  if (typeof window !== 'undefined') {
    if (url && anonKey) {
      localStorage.setItem('dkr_custom_supabase_url', url.trim());
      localStorage.setItem('dkr_custom_supabase_key', anonKey.trim());
    } else {
      localStorage.removeItem('dkr_custom_supabase_url');
      localStorage.removeItem('dkr_custom_supabase_key');
    }
  }
  cachedClient = null;
  return getSupabaseClient();
}

export async function checkSupabaseHealth(): Promise<{
  connected: boolean;
  message: string;
  latencyMs?: number;
  profilesCount?: number;
  messagesCount?: number;
  requestsCount?: number;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { connected: false, message: 'Supabase URL or Key not configured.' };
  }

  const startTime = Date.now();
  try {
    const [pRes, mRes, rRes] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('messages').select('id', { count: 'exact', head: true }),
      supabase.from('match_requests').select('id', { count: 'exact', head: true }),
    ]);

    const latencyMs = Date.now() - startTime;

    if (pRes.error) {
      return {
        connected: false,
        message: `Supabase error: ${pRes.error.message}`,
        latencyMs,
      };
    }

    return {
      connected: true,
      message: 'Active & Synchronized with Supabase Cloud DB',
      latencyMs,
      profilesCount: pRes.count ?? 0,
      messagesCount: mRes.count ?? 0,
      requestsCount: rRes.count ?? 0,
    };
  } catch (err: any) {
    return {
      connected: false,
      message: err.message || 'Network error connecting to Supabase instance',
      latencyMs: Date.now() - startTime,
    };
  }
}

export async function fetchAllProfilesFromSupabase(): Promise<{
  success: boolean;
  candidates: AdminCandidate[];
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { success: false, candidates: [], error: 'Supabase client unavailable' };
  }

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return { success: false, candidates: [], error: error.message };
    }

    if (!data || data.length === 0) {
      return { success: true, candidates: [] };
    }

    const mapped: AdminCandidate[] = data.map((row: any) => ({
      id: row.id,
      fullName: row.full_name || 'Anonymous Candidate',
      age: row.age || 26,
      gender: row.gender === 'female' ? 'female' : 'male',
      phone: row.phone || row.mobile || '+91 98640 •••••',
      email: row.email || `${row.full_name?.toLowerCase().replace(/[^a-z]/g, '') || 'user'}@dkr-match.in`,
      city: row.city || 'Guwahati',
      state: row.state || 'Assam',
      community: row.caste || 'General / No Caste Bar',
      religion: row.religion || 'Hindu',
      education: row.education || 'Graduate',
      occupation: row.occupation || 'Professional',
      isVerified: Boolean(row.is_verified),
      kycStatus: row.is_verified ? 'approved' : 'pending',
      photoUrl: row.avatar_url || '',
      registeredDate: row.created_at
        ? new Date(row.created_at).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })
        : 'Recent',
      aboutMe: row.about_me || '',
      maritalStatus: row.marital_status || 'Never Married',
      membershipTier: row.membership_tier || 'free',
      annualIncome: row.annual_income || '',
      heightCm: row.height_cm || undefined,
      motherTongue: row.mother_tongue || '',
      caste: row.caste || '',
      gotra: row.gotra || '',
    }));

    return { success: true, candidates: mapped };
  } catch (err: any) {
    return { success: false, candidates: [], error: err.message };
  }
}

export async function fetchAllMessagesFromSupabase(profilesMap?: Map<string, string>): Promise<{
  success: boolean;
  messages: AdminMessage[];
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) return { success: false, messages: [], error: 'Supabase client unavailable' };

  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return { success: false, messages: [], error: error.message };

    const mapped: AdminMessage[] = (data || []).map((m: any) => ({
      id: m.id,
      sender_id: m.sender_id,
      receiver_id: m.receiver_id,
      content: m.content || '',
      is_read: Boolean(m.is_read),
      created_at: m.created_at,
      sender_name: profilesMap?.get(m.sender_id) || `User (${m.sender_id?.slice(0, 6)}…)`,
      receiver_name: profilesMap?.get(m.receiver_id) || `User (${m.receiver_id?.slice(0, 6)}…)`,
    }));

    return { success: true, messages: mapped };
  } catch (err: any) {
    return { success: false, messages: [], error: err.message };
  }
}

export async function fetchAllMatchRequestsFromSupabase(profilesMap?: Map<string, string>): Promise<{
  success: boolean;
  matchRequests: AdminMatchRequest[];
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) return { success: false, matchRequests: [], error: 'Supabase client unavailable' };

  try {
    const { data, error } = await supabase
      .from('match_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return { success: false, matchRequests: [], error: error.message };

    const mapped: AdminMatchRequest[] = (data || []).map((r: any) => ({
      id: r.id,
      sender_id: r.sender_id,
      receiver_id: r.receiver_id,
      status: r.status || 'pending',
      message: r.message || 'Interested in connecting with you.',
      created_at: r.created_at,
      updated_at: r.updated_at,
      sender_name: profilesMap?.get(r.sender_id) || `User (${r.sender_id?.slice(0, 6)}…)`,
      receiver_name: profilesMap?.get(r.receiver_id) || `User (${r.receiver_id?.slice(0, 6)}…)`,
    }));

    return { success: true, matchRequests: mapped };
  } catch (err: any) {
    return { success: false, matchRequests: [], error: err.message };
  }
}

export async function updateProfileVerificationInSupabase(
  id: string,
  isVerified: boolean
): Promise<{ success: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { success: false, error: 'Supabase client unavailable' };

  try {
    const { error } = await supabase
      .from('profiles')
      .update({ is_verified: isVerified })
      .eq('id', id);

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteProfileFromSupabase(
  id: string
): Promise<{ success: boolean; error?: string }> {
  // Prefer server-side admin endpoint (uses SUPABASE_SECRET_KEY to delete from profiles + auth.users)
  if (typeof window !== 'undefined') {
    try {
      const apiRes = await fetch('/api/admin/delete-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const apiData = await apiRes.json().catch(() => null);
      if (apiRes.ok && apiData?.success) {
        return { success: true };
      }
    } catch {
      // Fall through to client-side deletion
    }
  }

  const supabase = getSupabaseClient();
  if (!supabase) return { success: false, error: 'Supabase client unavailable' };

  try {
    // 1. Delete associated match requests to satisfy foreign keys
    try {
      await supabase
        .from('match_requests')
        .delete()
        .or(`sender_id.eq.${id},receiver_id.eq.${id}`);
    } catch (e) {
      console.warn('Match requests cleanup note:', e);
    }

    // 2. Delete associated messages to satisfy foreign keys
    try {
      await supabase
        .from('messages')
        .delete()
        .or(`sender_id.eq.${id},receiver_id.eq.${id}`);
    } catch (e) {
      console.warn('Messages cleanup note:', e);
    }

    // 3. Delete from profiles table
    const { error: profileError } = await supabase
      .from('profiles')
      .delete()
      .eq('id', id);

    if (profileError) {
      return { success: false, error: profileError.message };
    }

    // 4. Also attempt deleting from users table if applicable
    try {
      await supabase.from('users').delete().eq('id', id);
    } catch {
      // Ignored if auth managed
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function deleteMessageFromSupabase(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { success: false, error: 'Supabase client unavailable' };

  try {
    const { error } = await supabase.from('messages').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function updateMatchRequestStatusInSupabase(
  id: string,
  status: 'pending' | 'accepted' | 'rejected'
): Promise<{ success: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { success: false, error: 'Supabase client unavailable' };

  try {
    const { error } = await supabase
      .from('match_requests')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function createTestCandidateInSupabase(
  candidate: AdminCandidate
): Promise<{ success: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { success: false, error: 'Supabase client unavailable' };

  try {
    const { error } = await supabase.from('profiles').insert({
      id: candidate.id,
      full_name: candidate.fullName,
      gender: candidate.gender,
      age: candidate.age,
      city: candidate.city,
      state: candidate.state,
      caste: candidate.community,
      religion: candidate.religion,
      education: candidate.education,
      occupation: candidate.occupation,
      is_verified: candidate.isVerified,
      avatar_url: candidate.photoUrl,
      about_me: candidate.aboutMe || 'Profile created from Dil Kaa Rista Admin Portal.',
      membership_tier: 'gold',
    });

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export function subscribeToSupabaseChanges(onChange: () => void): (() => void) | null {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const channel = supabase
      .channel('dkr_admin_realtime_feed')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => {
        onChange();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, () => {
        onChange();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'match_requests' }, () => {
        onChange();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  } catch (err) {
    console.warn('Realtime subscription error:', err);
    return null;
  }
}

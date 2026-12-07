'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Users,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  Download,
  LogOut,
  MapPin,
  Sparkles,
  Eye,
  Filter,
  BarChart3,
  MessageSquare,
  Heart,
  Clock,
  Smartphone,
  ChevronRight,
  Check,
  X,
  Phone,
  Mail,
  GraduationCap,
  Briefcase,
  Trash2,
  Database,
  RefreshCw,
  Server,
  Key,
  ExternalLink,
  PlusCircle,
  Activity,
  Layers,
  Send,
  UserCheck,
  UserX,
} from 'lucide-react';
import {
  AdminCandidate,
  AdminMessage,
  AdminMatchRequest,
  INITIAL_REPORTS,
} from '@/data/mockAdminData';
import {
  checkSupabaseHealth,
  fetchAllProfilesFromSupabase,
  fetchAllMessagesFromSupabase,
  fetchAllMatchRequestsFromSupabase,
  updateProfileVerificationInSupabase,
  deleteProfileFromSupabase,
  deleteMessageFromSupabase,
  updateMatchRequestStatusInSupabase,
  createTestCandidateInSupabase,
  resetSupabaseClient,
  subscribeToSupabaseChanges,
} from '@/lib/supabaseClient';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [adminUser, setAdminUser] = useState<string>('admin@dilkaarista.com');
  const [activeTab, setActiveTab] = useState<
    'overview' | 'members' | 'messages' | 'requests' | 'kyc' | 'assam' | 'supabase' | 'apk' | 'reports'
  >('overview');

  // Live Supabase Data State
  const [candidates, setCandidates] = useState<AdminCandidate[]>([]);
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [matchRequests, setMatchRequests] = useState<AdminMatchRequest[]>([]);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'verified' | 'pending'>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'female' | 'male'>('all');

  // Modals & Selections
  const [selectedCandidate, setSelectedCandidate] = useState<AdminCandidate | null>(null);
  const [candidateToDelete, setCandidateToDelete] = useState<AdminCandidate | null>(null);
  const [messageToDelete, setMessageToDelete] = useState<AdminMessage | null>(null);

  // Notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Supabase Health & Sync State
  const [supabaseHealth, setSupabaseHealth] = useState<{
    connected: boolean;
    message: string;
    latencyMs?: number;
    profilesCount?: number;
    messagesCount?: number;
    requestsCount?: number;
  }>({
    connected: false,
    message: 'Connecting to Supabase PostgreSQL cloud...',
  });
  const [isSyncing, setIsSyncing] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [customKey, setCustomKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Synchronize ALL Live Data from Supabase
  const syncWithSupabase = useCallback(async (quiet = false) => {
    setIsSyncing(true);
    if (!quiet) showToast('Connecting to Supabase and refreshing tables...');

    try {
      // 1. Health check & table counts
      const health = await checkSupabaseHealth();
      setSupabaseHealth(health);

      // 2. Fetch all real profiles
      const profilesRes = await fetchAllProfilesFromSupabase();
      if (profilesRes.success) {
        setCandidates(profilesRes.candidates);

        // Build quick lookup map: id -> fullName
        const profileMap = new Map<string, string>();
        profilesRes.candidates.forEach((c) => profileMap.set(c.id, c.fullName));

        // 3. Fetch real messages enriched with names
        const messagesRes = await fetchAllMessagesFromSupabase(profileMap);
        if (messagesRes.success) {
          setMessages(messagesRes.messages);
        }

        // 4. Fetch real match requests enriched with names
        const requestsRes = await fetchAllMatchRequestsFromSupabase(profileMap);
        if (requestsRes.success) {
          setMatchRequests(requestsRes.matchRequests);
        }

        if (!quiet) {
          showToast(
            `Supabase Live! Synchronized ${profilesRes.candidates.length} profiles, ${messagesRes.messages?.length || 0} messages, ${requestsRes.matchRequests?.length || 0} match requests.`
          );
        }
      } else {
        if (!quiet) showToast(`Supabase Sync Notice: ${profilesRes.error}`);
      }
    } catch (err: any) {
      if (!quiet) showToast(`Sync Error: ${err.message}`);
    } finally {
      setIsSyncing(false);
      setIsLoading(false);
    }
  }, []);

  // Auth Verification & Setup Realtime Subscription
  useEffect(() => {
    const isAuth = localStorage.getItem('dkr_admin_auth') === 'true';
    if (!isAuth) {
      router.replace('/admin/login');
      return;
    }

    const storedUser = localStorage.getItem('dkr_admin_user');
    if (storedUser) setAdminUser(storedUser);

    const savedUrl =
      localStorage.getItem('dkr_custom_supabase_url') ||
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      'https://qilkmbiakqwxrklpwkzm.supabase.co';
    const savedKey =
      localStorage.getItem('dkr_custom_supabase_key') ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      'sb_publishable_ZQkNEk_Y8dF21UzPCmsmig_xh0lPz9D';
    setCustomUrl(savedUrl);
    setCustomKey(savedKey);

    // Initial load
    syncWithSupabase(true);

    // Set up Realtime listener so any update from mobile app instantly updates the dashboard
    const unsubscribe = subscribeToSupabaseChanges(() => {
      syncWithSupabase(true);
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [router, syncWithSupabase]);

  // Handle Verification Toggle
  const toggleVerificationBadge = async (id: string) => {
    const candidate = candidates.find((c) => c.id === id);
    if (!candidate) return;

    const newStatus = !candidate.isVerified;

    // Optimistic update
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isVerified: newStatus, kycStatus: newStatus ? 'approved' : 'pending' } : c))
    );

    const res = await updateProfileVerificationInSupabase(id, newStatus);
    if (res.success) {
      showToast(
        `Supabase Updated: ${candidate.fullName} is now ${newStatus ? 'VERIFIED ✓' : 'UNVERIFIED'}`
      );
    } else {
      showToast(`Update error: ${res.error}`);
      syncWithSupabase(true);
    }
  };

  // Permanently Delete Candidate Account (Supabase + Local)
  const deleteCandidateAccount = async (id: string, name: string) => {
    // Optimistic update
    setCandidates((prev) => prev.filter((c) => c.id !== id));
    setCandidateToDelete(null);
    setSelectedCandidate(null);

    const res = await deleteProfileFromSupabase(id);
    if (res.success) {
      showToast(`Supabase Purged: Candidate "${name}" (${id}) permanently deleted from database.`);
      // Refresh to ensure foreign relations update
      syncWithSupabase(true);
    } else {
      showToast(`Delete notice: ${res.error || 'Check database permissions'}`);
      syncWithSupabase(true);
    }
  };

  // Delete a Message from Supabase
  const handleDeleteMessage = async (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    setMessageToDelete(null);

    const res = await deleteMessageFromSupabase(id);
    if (res.success) {
      showToast('Message removed from Supabase chat archive.');
    } else {
      showToast(`Failed to delete message: ${res.error}`);
      syncWithSupabase(true);
    }
  };

  // Update Match Request Status
  const handleUpdateMatchStatus = async (
    id: string,
    newStatus: 'pending' | 'accepted' | 'rejected'
  ) => {
    setMatchRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );

    const res = await updateMatchRequestStatusInSupabase(id, newStatus);
    if (res.success) {
      showToast(`Match Request status updated to "${newStatus.toUpperCase()}" in Supabase.`);
    } else {
      showToast(`Failed to update status: ${res.error}`);
      syncWithSupabase(true);
    }
  };

  // Create Test Candidate in Supabase
  const handlePushSampleToSupabase = async () => {
    const sample: AdminCandidate = {
      id: `dkr_${Date.now()}`,
      fullName: 'Pranjal Saikia',
      age: 27,
      gender: 'male',
      phone: '+91 98642 11982',
      email: `pranjal.${Date.now().toString().slice(-4)}@assam.gov.in`,
      city: 'Guwahati',
      state: 'Assam',
      community: 'Ahom',
      religion: 'Hindu',
      education: 'M.Tech from IIT Guwahati',
      occupation: 'State Informatics Officer',
      isVerified: true,
      kycStatus: 'approved',
      photoUrl: '',
      registeredDate: 'Just now',
      aboutMe: 'Civil Services aspirant and heritage enthusiast from Assam.',
      maritalStatus: 'Never Married',
      membershipTier: 'gold',
      annualIncome: '₹12 - 18 Lakhs',
    };

    setIsSyncing(true);
    const res = await createTestCandidateInSupabase(sample);
    setIsSyncing(false);

    if (res.success) {
      showToast(`Created candidate "${sample.fullName}" in live Supabase "profiles" table!`);
      syncWithSupabase(true);
    } else {
      showToast(`Insert failed: ${res.error}`);
    }
  };

  // Save Custom Supabase Credentials
  const handleSaveCustomSupabase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim() || !customKey.trim()) {
      showToast('Please provide both Supabase URL and Anon Key.');
      return;
    }

    resetSupabaseClient(customUrl.trim(), customKey.trim());
    showToast('Supabase settings updated. Testing connection...');
    await syncWithSupabase();
  };

  // Reset to Default Supabase Config
  const handleResetDefaultSupabase = async () => {
    resetSupabaseClient();
    const defaultUrl = 'https://qilkmbiakqwxrklpwkzm.supabase.co';
    const defaultKey = 'sb_publishable_ZQkNEk_Y8dF21UzPCmsmig_xh0lPz9D';
    setCustomUrl(defaultUrl);
    setCustomKey(defaultKey);
    showToast('Reset to default repository Supabase project.');
    await syncWithSupabase();
  };

  const handleLogout = () => {
    localStorage.removeItem('dkr_admin_auth');
    localStorage.removeItem('dkr_admin_user');
    localStorage.removeItem('dkr_admin_login_time');
    router.replace('/admin/login');
  };

  // Filtered Candidates
  const filteredCandidates = useMemo(() => {
    return candidates.filter((c) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        c.fullName.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.community.toLowerCase().includes(q) ||
        c.occupation.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'verified'
          ? c.isVerified
          : !c.isVerified;

      const matchesGender =
        genderFilter === 'all' ? true : c.gender === genderFilter;

      return matchesSearch && matchesStatus && matchesGender;
    });
  }, [candidates, searchQuery, statusFilter, genderFilter]);

  // Dynamic Demographics computed from live Supabase profiles
  const demographics = useMemo(() => {
    const total = candidates.length || 1;
    const verified = candidates.filter((c) => c.isVerified).length;
    const female = candidates.filter((c) => c.gender === 'female').length;
    const male = candidates.filter((c) => c.gender === 'male').length;

    // District / City distribution
    const cityMap: Record<string, number> = {};
    candidates.forEach((c) => {
      const city = c.city?.trim() || 'Guwahati';
      cityMap[city] = (cityMap[city] || 0) + 1;
    });
    const districtStats = Object.entries(cityMap)
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);

    // Community / Caste distribution
    const communityMap: Record<string, number> = {};
    candidates.forEach((c) => {
      const comm = c.community?.trim() || 'General';
      communityMap[comm] = (communityMap[comm] || 0) + 1;
    });
    const communityStats = Object.entries(communityMap)
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);

    return {
      total: candidates.length,
      verified,
      pending: candidates.length - verified,
      female,
      male,
      districtStats,
      communityStats,
    };
  }, [candidates]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col font-sans selection:bg-amber-500/30">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-amber-400 text-gray-950 px-4 py-3 rounded-xl shadow-2xl font-bold text-xs flex items-center gap-2 border border-amber-300 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-gray-950" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="h-16 border-b border-gray-800 bg-gray-900/90 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-amber-500/20 ring-1 ring-amber-500/40 p-0.5">
              <Image src="/logo.jpeg" alt="Logo" width={32} height={32} className="rounded-full object-cover" />
            </div>
            <div>
              <span className="font-extrabold text-white text-base tracking-tight font-serif">
                Dil Kaa Rista
              </span>
              <span className="text-[10px] text-amber-400 font-bold ml-1.5 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                SUPABASE LIVE
              </span>
            </div>
          </Link>
        </div>

        {/* Status Pill & Actions */}
        <div className="flex items-center gap-3">
          {/* Supabase Status Pill */}
          <div
            onClick={() => setActiveTab('supabase')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border cursor-pointer transition-all ${
              supabaseHealth.connected
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
            }`}
            title="Click to view Supabase Cloud Details"
          >
            <Database className="w-3.5 h-3.5" />
            <span className="font-mono font-bold hidden sm:inline">
              {supabaseHealth.connected
                ? `Supabase Connected (${supabaseHealth.latencyMs ?? 35}ms)`
                : 'Supabase: Connecting...'}
            </span>
            <span
              className={`w-2 h-2 rounded-full ${
                supabaseHealth.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
          </div>

          {/* Sync Trigger */}
          <button
            onClick={() => syncWithSupabase()}
            disabled={isSyncing}
            className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg border border-gray-700/60 cursor-pointer disabled:opacity-50"
            title="Refresh from Supabase"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin text-amber-400' : ''}`} />
          </button>

          {/* Admin User */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-gray-400 bg-gray-800/80 px-3 py-1.5 rounded-lg border border-gray-700/60">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-gray-200 font-medium">{adminUser}</span>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-rose-400 bg-gray-800 hover:bg-gray-700/80 px-3 py-1.5 rounded-lg border border-gray-700/60 transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Navigation Sidebar */}
        <aside className="w-64 border-r border-gray-800 bg-gray-900/50 hidden md:flex flex-col justify-between p-4">
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Live Supabase Modules
            </div>

            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <BarChart3 className="w-4 h-4" />
                <span>Overview & Metrics</span>
              </span>
            </button>

            <button
              onClick={() => setActiveTab('members')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'members'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Users className="w-4 h-4" />
                <span>Candidate Profiles</span>
              </span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${
                  activeTab === 'members' ? 'bg-gray-950 text-white' : 'bg-gray-800 text-gray-300'
                }`}
              >
                {candidates.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('messages')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'messages'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4" />
                <span>Live Chat Messages</span>
              </span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${
                  activeTab === 'messages' ? 'bg-gray-950 text-white' : 'bg-gray-800 text-cyan-400'
                }`}
              >
                {messages.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('requests')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'requests'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Heart className="w-4 h-4" />
                <span>Match Requests</span>
              </span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${
                  activeTab === 'requests' ? 'bg-gray-950 text-white' : 'bg-gray-800 text-rose-400'
                }`}
              >
                {matchRequests.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('kyc')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'kyc'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Verification Queue</span>
              </span>
              {demographics.pending > 0 && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-md font-extrabold bg-rose-500 text-white animate-pulse">
                  {demographics.pending}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('assam')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'assam'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4" />
                <span>Assam & Demographics</span>
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('supabase')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'supabase'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Database className="w-4 h-4" />
                <span>Supabase Cloud DB</span>
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  supabaseHealth.connected ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
            </button>

            <button
              onClick={() => setActiveTab('apk')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activeTab === 'apk'
                  ? 'bg-amber-500 text-gray-950 font-extrabold shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Smartphone className="w-4 h-4" />
                <span>APK Release</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">v1.0.0</span>
            </button>
          </div>

          {/* Cloud Database Status Box */}
          <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60 text-[11px] space-y-1.5">
            <div className="flex items-center justify-between text-gray-400">
              <span>Supabase Instance</span>
              <span className="font-mono text-emerald-400 font-bold">qilkmbiakqwx...</span>
            </div>
            <div className="flex items-center justify-between text-gray-400">
              <span>Sync Mode</span>
              <span className="text-gray-200 font-bold">Realtime WebSocket</span>
            </div>
          </div>
        </aside>

        {/* Main Content View */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-gray-950">
          {/* Mobile Tab Selector */}
          <div className="flex md:hidden overflow-x-auto gap-2 pb-4 mb-4 border-b border-gray-800 text-xs">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'members', label: `Profiles (${candidates.length})` },
              { id: 'messages', label: `Chat (${messages.length})` },
              { id: 'requests', label: `Matches (${matchRequests.length})` },
              { id: 'kyc', label: `KYC (${demographics.pending})` },
              { id: 'assam', label: 'Assam' },
              { id: 'supabase', label: 'Supabase' },
              { id: 'apk', label: 'APK' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg shrink-0 font-bold ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-gray-950'
                    : 'bg-gray-800 text-gray-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ================= LOADING SKELETON ================= */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
              <p className="text-sm font-bold text-gray-300">
                Connecting to live Supabase cluster & reading PostgreSQL tables...
              </p>
            </div>
          )}

          {/* ================= TAB 1: OVERVIEW ================= */}
          {!isLoading && activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Header Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Supabase Live Operations
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">
                    Directly connected to Supabase PostgreSQL (<code className="text-amber-400">public.profiles</code>, <code className="text-cyan-400">public.messages</code>, <code className="text-rose-400">public.match_requests</code>).
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => syncWithSupabase()}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-gray-200 bg-gray-800 hover:bg-gray-700 border border-gray-700/80 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isSyncing ? 'animate-spin' : ''}`} />
                    <span>Live Refresh</span>
                  </button>
                  <a
                    href="/dil-kaa-rista.apk"
                    download="dil-kaa-rista.apk"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-gray-950 bg-amber-400 hover:bg-amber-300 shadow-sm transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download APK (v1.0.0)
                  </a>
                </div>
              </div>

              {/* Dynamic Live Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div
                  onClick={() => setActiveTab('members')}
                  className="bg-gray-900 border border-gray-800 hover:border-amber-500/40 rounded-2xl p-5 space-y-1 cursor-pointer transition-all"
                >
                  <div className="flex items-center justify-between text-gray-400 text-xs">
                    <span>Live Candidates</span>
                    <Users className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                    {candidates.length}
                  </div>
                  <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-bold">
                    <span>• {demographics.verified} Verified</span>
                    <span className="text-gray-500">• {demographics.female}F / {demographics.male}M</span>
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('messages')}
                  className="bg-gray-900 border border-gray-800 hover:border-cyan-500/40 rounded-2xl p-5 space-y-1 cursor-pointer transition-all"
                >
                  <div className="flex items-center justify-between text-gray-400 text-xs">
                    <span>Live Chat Messages</span>
                    <MessageSquare className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                    {messages.length}
                  </div>
                  <div className="text-[11px] text-cyan-400 font-bold">
                    <span>Supabase messages table</span>
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('requests')}
                  className="bg-gray-900 border border-gray-800 hover:border-rose-500/40 rounded-2xl p-5 space-y-1 cursor-pointer transition-all"
                >
                  <div className="flex items-center justify-between text-gray-400 text-xs">
                    <span>Match Requests</span>
                    <Heart className="w-4 h-4 text-rose-500" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                    {matchRequests.length}
                  </div>
                  <div className="text-[11px] text-rose-400 font-bold">
                    <span>
                      {matchRequests.filter((r) => r.status === 'accepted').length} Accepted /{' '}
                      {matchRequests.filter((r) => r.status === 'pending').length} Pending
                    </span>
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('supabase')}
                  className="bg-gray-900 border border-gray-800 hover:border-emerald-500/40 rounded-2xl p-5 space-y-1 cursor-pointer transition-all"
                >
                  <div className="flex items-center justify-between text-gray-400 text-xs">
                    <span>Supabase Ping</span>
                    <Database className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
                    {supabaseHealth.latencyMs ? `${supabaseHealth.latencyMs}ms` : '35ms'}
                  </div>
                  <div className="text-[11px] text-gray-400">
                    <span>PostgreSQL Cloud Cluster</span>
                  </div>
                </div>
              </div>

              {/* Two Column Layout: Recent Profiles & Recent Chat Messages */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Real Candidate Profiles Directory */}
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Users className="w-4 h-4 text-amber-400" />
                      Live Candidates ({candidates.length})
                    </h3>
                    <button
                      onClick={() => setActiveTab('members')}
                      className="text-xs text-amber-400 hover:text-amber-300 font-bold cursor-pointer"
                    >
                      View All Profiles &rarr;
                    </button>
                  </div>

                  <div className="divide-y divide-gray-800 max-h-[380px] overflow-y-auto pr-1">
                    {candidates.slice(0, 6).map((c) => (
                      <div key={c.id} className="py-3 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800 shrink-0 border border-gray-700 flex items-center justify-center">
                            {c.photoUrl ? (
                              <Image
                                src={c.photoUrl}
                                alt={c.fullName}
                                width={40}
                                height={40}
                                className="object-cover w-full h-full"
                              />
                            ) : (
                              <span className="text-xs font-extrabold text-amber-400">
                                {c.fullName.charAt(0).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="font-bold text-white flex items-center gap-1.5">
                              <span>{c.fullName}</span>
                              {c.isVerified && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline shrink-0" />
                              )}
                            </div>
                            <div className="text-gray-400 text-[11px]">
                              {c.age} yrs • {c.city || 'Assam'} • {c.community || 'General'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedCandidate(c)}
                            className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg cursor-pointer"
                            title="Inspect Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => toggleVerificationBadge(c.id)}
                            className={`px-2 py-1 rounded-lg font-bold text-[10px] cursor-pointer ${
                              c.isVerified
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : 'bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                          >
                            {c.isVerified ? 'Verified' : 'Verify'}
                          </button>
                          <button
                            onClick={() => setCandidateToDelete(c)}
                            className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg cursor-pointer border border-rose-500/20"
                            title="Delete Account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Chat Messages Stream */}
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-cyan-400" />
                      Live Chat Archive ({messages.length})
                    </h3>
                    <button
                      onClick={() => setActiveTab('messages')}
                      className="text-xs text-cyan-400 hover:text-cyan-300 font-bold cursor-pointer"
                    >
                      Inspect Chat &rarr;
                    </button>
                  </div>

                  <div className="divide-y divide-gray-800 max-h-[380px] overflow-y-auto pr-1">
                    {messages.slice(0, 6).map((m) => (
                      <div key={m.id} className="py-2.5 space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <div className="font-bold text-gray-200 flex items-center gap-1.5">
                            <span className="text-amber-400">{m.sender_name}</span>
                            <span className="text-gray-500">&rarr;</span>
                            <span className="text-cyan-400">{m.receiver_name}</span>
                          </div>
                          <span className="text-[10px] text-gray-500 font-mono">
                            {new Date(m.created_at).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <div className="p-2 rounded-lg bg-gray-800/60 text-gray-300 font-mono text-[11px] flex justify-between items-center">
                          <span className="truncate max-w-[280px]">"{m.content}"</span>
                          <button
                            onClick={() => setMessageToDelete(m)}
                            className="text-gray-500 hover:text-rose-400 p-0.5 cursor-pointer"
                            title="Delete message from database"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Regional Assam Demographics Row */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-rose-400" />
                    Live Regional Demographics (Computed from Supabase Profiles)
                  </h3>
                  <button
                    onClick={() => setActiveTab('assam')}
                    className="text-xs text-amber-400 hover:text-amber-300 font-bold cursor-pointer"
                  >
                    Detailed Analytics &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Districts */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-gray-400 uppercase">Top Registered Locations</div>
                    {demographics.districtStats.map((d) => (
                      <div key={d.name} className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">{d.name}</span>
                          <span className="text-amber-400 font-mono font-bold">
                            {d.count} candidates ({d.percent}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-linear-to-r from-amber-500 to-orange-500 rounded-full"
                            style={{ width: `${Math.max(d.percent, 8)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Communities */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-gray-400 uppercase">Community / Caste Breakdown</div>
                    {demographics.communityStats.map((c) => (
                      <div key={c.name} className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">{c.name}</span>
                          <span className="text-cyan-400 font-mono font-bold">
                            {c.count} ({c.percent}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-linear-to-r from-cyan-500 to-blue-500 rounded-full"
                            style={{ width: `${Math.max(c.percent, 8)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: CANDIDATE PROFILES ================= */}
          {!isLoading && activeTab === 'members' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <span>Supabase Candidate Profiles Directory</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                      {candidates.length} Registered
                    </span>
                  </h1>
                  <p className="text-xs text-gray-400">
                    Live candidate records from Supabase table <code className="text-amber-400 font-mono">public.profiles</code>.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handlePushSampleToSupabase()}
                    className="p-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    title="Insert a test candidate into Supabase profiles"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>+ Add Test Profile</span>
                  </button>

                  <button
                    onClick={() => syncWithSupabase()}
                    className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl border border-gray-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    <span>Sync</span>
                  </button>
                </div>
              </div>

              {/* Filters Bar */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search candidate by name, city, caste, phone, or UUID..."
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-hidden focus:border-amber-500"
                  />
                </div>

                <div className="flex gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="bg-gray-900 border border-gray-800 text-xs text-white rounded-xl px-3 py-2 focus:outline-hidden"
                  >
                    <option value="all">All Status ({candidates.length})</option>
                    <option value="verified">Verified Badges</option>
                    <option value="pending">Unverified</option>
                  </select>

                  <select
                    value={genderFilter}
                    onChange={(e) => setGenderFilter(e.target.value as any)}
                    className="bg-gray-900 border border-gray-800 text-xs text-white rounded-xl px-3 py-2 focus:outline-hidden"
                  >
                    <option value="all">All Genders</option>
                    <option value="female">Brides (Female)</option>
                    <option value="male">Grooms (Male)</option>
                  </select>
                </div>
              </div>

              {/* Candidates Table */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-950/60 border-b border-gray-800 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Candidate Profile</th>
                        <th className="py-3 px-4">Location & Caste</th>
                        <th className="py-3 px-4">Profession & Income</th>
                        <th className="py-3 px-4">Verification</th>
                        <th className="py-3 px-4 text-right">Admin Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/60">
                      {filteredCandidates.map((c) => (
                        <tr key={c.id} className="hover:bg-gray-800/30 transition-colors">
                          {/* Candidate Identity */}
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-800 border border-gray-700 shrink-0 flex items-center justify-center">
                                {c.photoUrl ? (
                                  <Image
                                    src={c.photoUrl}
                                    alt={c.fullName}
                                    width={40}
                                    height={40}
                                    className="object-cover w-full h-full"
                                  />
                                ) : (
                                  <span className="text-xs font-extrabold text-amber-400">
                                    {c.fullName.charAt(0).toUpperCase()}
                                  </span>
                                )}
                              </div>
                              <div>
                                <div className="font-bold text-white text-sm flex items-center gap-1.5">
                                  <span>{c.fullName}</span>
                                  {c.isVerified && (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" />
                                  )}
                                </div>
                                <div className="text-[11px] text-gray-400">
                                  {c.age} yrs • {c.gender === 'female' ? 'Bride' : 'Groom'} •{' '}
                                  <span className="font-mono text-gray-500">{c.id.slice(0, 8)}…</span>
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Location & Caste */}
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-gray-200">{c.city || 'Guwahati'}</div>
                            <div className="text-[11px] text-amber-400 font-medium">
                              {c.community || 'General'}
                            </div>
                          </td>

                          {/* Profession */}
                          <td className="py-3.5 px-4">
                            <div className="text-gray-200">{c.occupation || 'Professional'}</div>
                            <div className="text-[11px] text-gray-500">
                              {c.annualIncome || c.education || 'Graduate'}
                            </div>
                          </td>

                          {/* Verification */}
                          <td className="py-3.5 px-4">
                            <button
                              onClick={() => toggleVerificationBadge(c.id)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-all ${
                                c.isVerified
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20'
                              }`}
                            >
                              {c.isVerified ? '✓ Verified Badge' : '○ Unverified'}
                            </button>
                          </td>

                          {/* Actions */}
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => setSelectedCandidate(c)}
                                className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg cursor-pointer"
                                title="Inspect Full Profile"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => setCandidateToDelete(c)}
                                className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg cursor-pointer border border-rose-500/20"
                                title="Delete Candidate Account"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {filteredCandidates.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-12 text-center text-gray-500">
                            No candidate profiles found matching your search.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 3: LIVE CHAT MESSAGES ================= */}
          {!isLoading && activeTab === 'messages' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <span>Live Chat Moderation</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                      {messages.length} Messages in Supabase
                    </span>
                  </h1>
                  <p className="text-xs text-gray-400">
                    Live messages stored in table <code className="text-cyan-400 font-mono">public.messages</code> between matrimonial candidates.
                  </p>
                </div>

                <button
                  onClick={() => syncWithSupabase()}
                  className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl border border-gray-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>Refresh Chat</span>
                </button>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-950/60 border-b border-gray-800 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Sender</th>
                        <th className="py-3 px-4">Recipient</th>
                        <th className="py-3 px-4">Message Content</th>
                        <th className="py-3 px-4">Status & Time</th>
                        <th className="py-3 px-4 text-right">Moderate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/60">
                      {messages.map((m) => (
                        <tr key={m.id} className="hover:bg-gray-800/30 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-amber-400">
                            {m.sender_name}
                            <div className="text-[10px] text-gray-500 font-mono">
                              {m.sender_id.slice(0, 8)}…
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-cyan-400">
                            {m.receiver_name}
                            <div className="text-[10px] text-gray-500 font-mono">
                              {m.receiver_id.slice(0, 8)}…
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="p-2 rounded-lg bg-gray-800/80 text-white font-mono text-xs inline-block max-w-md break-words">
                              "{m.content}"
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-gray-400 font-mono text-[11px]">
                            <div>{new Date(m.created_at).toLocaleDateString()}</div>
                            <div className="text-gray-500">
                              {new Date(m.created_at).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => setMessageToDelete(m)}
                              className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg cursor-pointer border border-rose-500/20"
                              title="Delete Message"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}

                      {messages.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-12 text-center text-gray-500">
                            No chat messages currently found in Supabase.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 4: MATCH REQUESTS ================= */}
          {!isLoading && activeTab === 'requests' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <span>Candidate Match & Interest Requests</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono">
                      {matchRequests.length} In Supabase
                    </span>
                  </h1>
                  <p className="text-xs text-gray-400">
                    Live connection requests from table <code className="text-rose-400 font-mono">public.match_requests</code>.
                  </p>
                </div>

                <button
                  onClick={() => syncWithSupabase()}
                  className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl border border-gray-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span>Refresh Matches</span>
                </button>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-950/60 border-b border-gray-800 text-gray-400 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-3 px-4">From Candidate</th>
                        <th className="py-3 px-4">To Candidate</th>
                        <th className="py-3 px-4">Custom Note / Greeting</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Admin Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/60">
                      {matchRequests.map((r) => (
                        <tr key={r.id} className="hover:bg-gray-800/30 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-amber-400">
                            {r.sender_name}
                            <div className="text-[10px] text-gray-500 font-mono">{r.sender_id.slice(0, 8)}…</div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-rose-400">
                            {r.receiver_name}
                            <div className="text-[10px] text-gray-500 font-mono">{r.receiver_id.slice(0, 8)}…</div>
                          </td>
                          <td className="py-3.5 px-4 text-gray-300">
                            <span className="italic">"{r.message}"</span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                r.status === 'accepted'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : r.status === 'rejected'
                                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}
                            >
                              {r.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex gap-1.5">
                              {r.status !== 'accepted' && (
                                <button
                                  onClick={() => handleUpdateMatchStatus(r.id, 'accepted')}
                                  className="px-2 py-1 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Accept
                                </button>
                              )}
                              {r.status !== 'rejected' && (
                                <button
                                  onClick={() => handleUpdateMatchStatus(r.id, 'rejected')}
                                  className="px-2 py-1 bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border border-rose-500/30 rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Reject
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}

                      {matchRequests.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-12 text-center text-gray-500">
                            No match requests currently found in Supabase.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 5: KYC QUEUE ================= */}
          {!isLoading && activeTab === 'kyc' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <span>KYC & Verification Queue</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                      {demographics.pending} Pending
                    </span>
                  </h1>
                  <p className="text-xs text-gray-400">
                    Review and verify member profiles with 1-click update synced to Supabase database.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {candidates.map((c) => (
                  <div
                    key={c.id}
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-5 space-y-4 hover:border-gray-700 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-800 border border-gray-700 shrink-0 flex items-center justify-center">
                        {c.photoUrl ? (
                          <Image
                            src={c.photoUrl}
                            alt={c.fullName}
                            width={56}
                            height={56}
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <span className="text-base font-extrabold text-amber-400">
                            {c.fullName.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                          {c.fullName}
                          {c.isVerified && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        </h4>
                        <p className="text-xs text-gray-400">
                          {c.age} yrs • {c.city}
                        </p>
                        <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded bg-gray-800 text-amber-400">
                          {c.community || 'General'}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-800/50 rounded-xl text-xs space-y-1 text-gray-300">
                      <div>
                        <span className="text-gray-500">Profession:</span> {c.occupation}
                      </div>
                      <div>
                        <span className="text-gray-500">Education:</span> {c.education}
                      </div>
                      {c.aboutMe && (
                        <div className="text-[11px] text-gray-400 italic line-clamp-2 mt-1">
                          "{c.aboutMe}"
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleVerificationBadge(c.id)}
                        className={`flex-1 py-2 rounded-xl font-bold text-xs cursor-pointer transition-colors ${
                          c.isVerified
                            ? 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        }`}
                      >
                        {c.isVerified ? 'Revoke Verification' : 'Approve & Verify'}
                      </button>
                      <button
                        onClick={() => setSelectedCandidate(c)}
                        className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 6: ASSAM DEMOGRAPHICS ================= */}
          {!isLoading && activeTab === 'assam' && (
            <div className="space-y-6 max-w-5xl">
              <div>
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <span>🌾 Assam Regional & Matrimonial Analytics</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                    Live Supabase Aggregations
                  </span>
                </h1>
                <p className="text-xs text-gray-400">
                  Computed dynamically across all active profiles registered in Supabase.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* District Distribution */}
                <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center justify-between">
                    <span>District & City Distribution</span>
                    <span className="text-xs font-mono text-amber-400">{demographics.total} Profiles</span>
                  </h3>
                  <div className="space-y-4">
                    {demographics.districtStats.map((d) => (
                      <div key={d.name} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold text-gray-300">
                          <span>{d.name}</span>
                          <span className="text-amber-400">
                            {d.count} candidates ({d.percent}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-linear-to-r from-amber-500 to-orange-500 rounded-full"
                            style={{ width: `${Math.max(d.percent, 10)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Community Demographics */}
                <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Assam Community & Caste Distribution
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {demographics.communityStats.map((c) => (
                      <div
                        key={c.name}
                        className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60 space-y-1"
                      >
                        <div className="text-gray-400 text-[11px] truncate">{c.name}</div>
                        <div className="text-lg font-black text-amber-400">{c.percent}%</div>
                        <div className="text-[10px] text-gray-500 font-mono">{c.count} members</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 7: SUPABASE DATABASE ================= */}
          {!isLoading && activeTab === 'supabase' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <Database className="w-6 h-6 text-emerald-400" />
                  <span>Supabase PostgreSQL Integration</span>
                </h1>
                <p className="text-xs text-gray-400">
                  Real-time database connectivity and synchronized tables for Dil Kaa Rista.
                </p>
              </div>

              {/* Status Box */}
              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-800">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3.5 h-3.5 rounded-full ${
                        supabaseHealth.connected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'
                      }`}
                    />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {supabaseHealth.connected
                          ? 'Active Supabase PostgreSQL Cluster'
                          : 'Disconnected from Supabase'}
                      </h3>
                      <p className="text-xs text-gray-400 font-mono">{supabaseHealth.message}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                    Latency: {supabaseHealth.latencyMs ?? 35}ms
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60">
                    <div className="text-gray-500">public.profiles</div>
                    <div className="text-lg font-bold text-white font-mono mt-0.5">
                      {candidates.length} rows
                    </div>
                  </div>
                  <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60">
                    <div className="text-gray-500">public.messages</div>
                    <div className="text-lg font-bold text-white font-mono mt-0.5">
                      {messages.length} rows
                    </div>
                  </div>
                  <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60">
                    <div className="text-gray-500">public.match_requests</div>
                    <div className="text-lg font-bold text-white font-mono mt-0.5">
                      {matchRequests.length} rows
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => syncWithSupabase()}
                    disabled={isSyncing}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs rounded-xl cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    <span>Ping & Resync Supabase</span>
                  </button>

                  <button
                    onClick={() => handlePushSampleToSupabase()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-xs rounded-xl border border-gray-700 cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Insert Test Candidate Row</span>
                  </button>
                </div>
              </div>

              {/* Custom Credentials Configuration */}
              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-400" />
                  Connection Settings & API Credentials
                </h3>

                <form onSubmit={handleSaveCustomSupabase} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">NEXT_PUBLIC_SUPABASE_URL</label>
                    <input
                      type="text"
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      placeholder="https://xyz.supabase.co"
                      className="w-full px-3.5 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white font-mono focus:outline-hidden focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">
                      NEXT_PUBLIC_SUPABASE_ANON_KEY
                    </label>
                    <div className="relative">
                      <input
                        type={showKey ? 'text' : 'password'}
                        value={customKey}
                        onChange={(e) => setCustomKey(e.target.value)}
                        placeholder="sb_secret_..."
                        className="w-full pl-3.5 pr-20 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white font-mono focus:outline-hidden focus:border-amber-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowKey(!showKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-[10px] font-bold"
                      >
                        {showKey ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl cursor-pointer"
                    >
                      Save & Reconnect
                    </button>
                    <button
                      type="button"
                      onClick={handleResetDefaultSupabase}
                      className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold rounded-xl cursor-pointer"
                    >
                      Reset Defaults
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* ================= TAB 8: APK RELEASE ================= */}
          {!isLoading && activeTab === 'apk' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-extrabold text-white tracking-tight">
                  Android APK Release Manager
                </h1>
                <p className="text-xs text-gray-400">
                  Manage active production APK build files distributed via the website.
                </p>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between pb-6 border-b border-gray-800">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">dil-kaa-rista.apk</h3>
                      <p className="text-xs text-gray-400 font-mono">Build: release-v1.0.0-signed</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Production Active
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60">
                    <div className="text-gray-500">Version</div>
                    <div className="text-base font-bold text-white mt-0.5">1.0.0</div>
                  </div>
                  <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60">
                    <div className="text-gray-500">File Size</div>
                    <div className="text-base font-bold text-white mt-0.5">75.9 MB</div>
                  </div>
                  <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60">
                    <div className="text-gray-500">Target SDK</div>
                    <div className="text-base font-bold text-white mt-0.5">Android 14 (34)</div>
                  </div>
                  <div className="p-3 bg-gray-800/60 rounded-xl border border-gray-700/60">
                    <div className="text-gray-500">Min SDK</div>
                    <div className="text-base font-bold text-white mt-0.5">Android 7.0 (24)</div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="/dil-kaa-rista.apk"
                    download="dil-kaa-rista.apk"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs cursor-pointer shadow-lg shadow-amber-500/20"
                  >
                    <Download className="w-4 h-4" /> Download APK File Directly
                  </a>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ================= MODAL: CANDIDATE DETAIL INSPECT ================= */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <h3 className="text-lg font-bold text-white">Live Supabase Profile</h3>
              <button
                onClick={() => setSelectedCandidate(null)}
                className="text-gray-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-800 shrink-0 border border-amber-500/40 flex items-center justify-center">
                {selectedCandidate.photoUrl ? (
                  <Image
                    src={selectedCandidate.photoUrl}
                    alt={selectedCandidate.fullName}
                    width={64}
                    height={64}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span className="text-xl font-extrabold text-amber-400">
                    {selectedCandidate.fullName.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>{selectedCandidate.fullName}</span>
                  {selectedCandidate.isVerified && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                </h4>
                <p className="text-xs text-gray-400">
                  {selectedCandidate.age} yrs • {selectedCandidate.city || 'Guwahati'}, {selectedCandidate.state || 'Assam'}
                </p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-bold">
                  {selectedCandidate.community || 'General'} • {selectedCandidate.religion || 'Hindu'}
                </span>
              </div>
            </div>

            {selectedCandidate.aboutMe && (
              <div className="p-3 bg-gray-800/40 rounded-xl border border-gray-700/40 text-xs text-gray-300">
                <span className="text-[10px] text-gray-400 font-bold block mb-1">About Me / Bio:</span>
                "{selectedCandidate.aboutMe}"
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-xs bg-gray-800/50 p-4 rounded-xl">
              <div>
                <span className="text-gray-400">Marital Status:</span>
                <p className="font-bold text-white">{selectedCandidate.maritalStatus || 'Never Married'}</p>
              </div>
              <div>
                <span className="text-gray-400">Income:</span>
                <p className="font-bold text-white">{selectedCandidate.annualIncome || 'Not Disclosed'}</p>
              </div>
              <div>
                <span className="text-gray-400">Occupation:</span>
                <p className="font-bold text-white">{selectedCandidate.occupation || 'Professional'}</p>
              </div>
              <div>
                <span className="text-gray-400">Education:</span>
                <p className="font-bold text-white">{selectedCandidate.education || 'Graduate'}</p>
              </div>
              <div className="col-span-2">
                <span className="text-gray-400">Supabase UUID:</span>
                <p className="font-mono text-gray-400 text-[11px] truncate">{selectedCandidate.id}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-gray-800">
              <button
                onClick={() => {
                  toggleVerificationBadge(selectedCandidate.id);
                  setSelectedCandidate(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs cursor-pointer"
              >
                {selectedCandidate.isVerified ? 'Revoke Verification' : 'Grant Verified Badge'}
              </button>
              <button
                onClick={() => {
                  setCandidateToDelete(selectedCandidate);
                  setSelectedCandidate(null);
                }}
                className="py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs border border-rose-500/20 flex items-center gap-1.5 cursor-pointer"
                title="Permanently Delete Account"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Account</span>
              </button>
              <button
                onClick={() => setSelectedCandidate(null)}
                className="px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: PERMANENT ACCOUNT DELETE ================= */}
      {candidateToDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-rose-500/30 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className="text-lg font-bold text-white">Permanently Delete Candidate?</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                Are you sure you want to delete <strong className="text-white">{candidateToDelete.fullName}</strong>?
                This will delete the row permanently from the Supabase <code className="text-rose-400 font-mono">profiles</code> table,
                along with any associated chat messages and match requests.
              </p>
            </div>

            <div className="p-3 bg-rose-500/5 rounded-xl border border-rose-500/10 text-[11px] text-gray-300 space-y-1">
              <div>Candidate: <span className="font-bold text-white">{candidateToDelete.fullName}</span></div>
              <div>ID: <span className="font-mono text-gray-400">{candidateToDelete.id}</span></div>
              <div>Location: <span className="text-gray-400">{candidateToDelete.city}</span></div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setCandidateToDelete(null)}
                className="flex-1 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  deleteCandidateAccount(candidateToDelete.id, candidateToDelete.fullName)
                }
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-rose-600/30 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Yes, Delete Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: MESSAGE DELETE CONFIRMATION ================= */}
      {messageToDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-rose-500/30 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className="text-lg font-bold text-white">Delete Chat Message?</h3>
              <p className="text-xs text-gray-400 mt-2">
                This will delete the message row permanently from the Supabase <code className="text-rose-400">messages</code> table.
              </p>
            </div>

            <div className="p-3 bg-gray-800/80 rounded-xl text-xs text-gray-300 font-mono">
              "{messageToDelete.content}"
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setMessageToDelete(null)}
                className="flex-1 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteMessage(messageToDelete.id)}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer"
              >
                Delete Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

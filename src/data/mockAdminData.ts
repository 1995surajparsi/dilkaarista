export interface AdminCandidate {
  id: string;
  fullName: string;
  age: number;
  gender: 'female' | 'male';
  phone: string;
  email: string;
  city: string;
  state: string;
  community: string;
  religion: string;
  education: string;
  occupation: string;
  isVerified: boolean;
  kycStatus: 'approved' | 'pending' | 'rejected';
  photoUrl: string;
  registeredDate: string;
  // Extended live Supabase fields
  aboutMe?: string;
  maritalStatus?: string;
  membershipTier?: string;
  annualIncome?: string;
  heightCm?: number;
  motherTongue?: string;
  caste?: string;
  gotra?: string;
}

export interface AdminMessage {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  sender_name?: string;
  receiver_name?: string;
}

export interface AdminMatchRequest {
  id: string;
  sender_id: string;
  receiver_id: string;
  status: 'pending' | 'accepted' | 'rejected';
  message: string;
  created_at: string;
  updated_at: string;
  sender_name?: string;
  receiver_name?: string;
}

export interface ModerationReport {
  id: string;
  reportedCandidateId: string;
  reportedName: string;
  reportedBy: string;
  reason: string;
  date: string;
  status: 'pending' | 'investigating' | 'resolved';
}

export const ADMIN_CREDENTIALS = {
  email: 'admin@dilkaarista.com',
  passkey: 'DilKaaRista@Admin2026',
};

export const INITIAL_REPORTS: ModerationReport[] = [
  {
    id: 'REP-101',
    reportedCandidateId: 'ec03e733-6ad6-4891-a804-7a92d5d17a16',
    reportedName: 'Bishal Sharma',
    reportedBy: 'Suraj Parsi',
    reason: 'Duplicate profile verification inquiry',
    date: '15 Nov 2026',
    status: 'resolved',
  },
  {
    id: 'REP-102',
    reportedCandidateId: '8d0563db-6251-428d-b8cc-ab79cda5ce4a',
    reportedName: 'Rahut Sing',
    reportedBy: 'Asmita',
    reason: 'Unverified profile bio details check requested',
    date: '18 Nov 2026',
    status: 'pending',
  },
];

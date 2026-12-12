export type UserRole = 'talent' | 'recruiter' | 'admin';

export type TalentCategory = 
  | 'actor'
  | 'singer'
  | 'dancer'
  | 'musician'
  | 'model'
  | 'comedian'
  | 'voice-over'
  | 'content-creator';

export type ApplicationStatus = 
  | 'applied'
  | 'under-review'
  | 'shortlisted'
  | 'audition-invited'
  | 'selected'
  | 'not-selected';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  location: string;
  createdAt: string;
}

export interface Talent extends User {
  role: 'talent';
  category: TalentCategory;
  bio: string;
  skills: string[];
  languages: string[];
  experience: string;
  followers: number;
  profileViews: number;
  achievements: string[];
  videos: Video[];
  savedCastingCalls: string[];
  applications: Application[];
  contactPreferences: ContactPreferences;
}

export interface Recruiter extends User {
  role: 'recruiter';
  company: string;
  professionalRole: string;
  phone?: string;
  companyDescription: string;
  verificationStatus: VerificationStatus;
  shortlist: string[];
  castingCalls: CastingCall[];
  messages: Message[];
}

export interface Admin extends User {
  role: 'admin';
}

export interface Video {
  id: string;
  talentId: string;
  title: string;
  description: string;
  category: TalentCategory;
  uri: string;
  thumbnail?: string;
  skills: string[];
  tags: string[];
  views: number;
  likes: number;
  uploadedAt: string;
}

export interface CastingCall {
  id: string;
  recruiterId: string;
  recruiterName: string;
  company: string;
  projectName: string;
  roleTitle: string;
  description: string;
  requiredCategory: TalentCategory;
  ageRange: string;
  languages: string[];
  location: string;
  experience: string;
  auditionInstructions: string;
  deadline: string;
  applicants: number;
  createdAt: string;
}

export interface Application {
  id: string;
  talentId: string;
  talentName: string;
  talentAvatar?: string;
  castingCallId: string;
  castingCallTitle: string;
  recruiterId: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'profile-view' | 'message' | 'invitation' | 'application-update' | 'shortlist' | 'new-casting' | 'audition-invited';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface ContactPreferences {
  showEmail: boolean;
  showPhone: boolean;
  allowMessages: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AppState {
  talents: Talent[];
  recruiters: Recruiter[];
  castingCalls: CastingCall[];
  applications: Application[];
  messages: Message[];
  conversations: Conversation[];
  notifications: Notification[];
}

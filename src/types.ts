export type Language = 'en' | 'ur';

export type UserRole = 'donor' | 'patient' | 'admin';

export type CancerType = 
  | 'Leukemia (Blood Cancer)'
  | 'Breast Cancer'
  | 'Lymphoma'
  | 'Bone Sarcoma (Osteosarcoma)'
  | 'Brain Tumor (Glioma)'
  | 'Colorectal Cancer'
  | 'Lung Cancer'
  | 'Retinoblastoma (Eye Cancer)'
  | 'Other';

export type UrgencyLevel = 'CRITICAL' | 'HIGH' | 'MODERATE';

export type VerificationStatus = 'VERIFIED' | 'PENDING_REVIEW' | 'REJECTED';

export type PaymentMethod = 'jazzcash' | 'easypaisa' | 'card' | 'payfast' | 'stripe';

export type PaymentStatus = 'INITIATED' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';

export interface MedicalRecord {
  hospitalName: string;
  mrNumber: string; // Medical Record Number
  treatingOncologist: string;
  stage: string;
  cyclesCompleted: number;
  totalCyclesNeeded: number;
  admissionDate: string;
  verifiedByDoctor: boolean;
  hospitalAddress: string;
  city: string;
}

export interface Patient {
  id: string;
  name: string;
  nameUrdu: string;
  age: number;
  gender: 'Male' | 'Female' | 'Child';
  illness: CancerType;
  illnessUrdu: string;
  hospital: string;
  hospitalCity: string;
  targetAmount: number; // in PKR
  raisedAmount: number; // in PKR
  donorCount: number;
  urgency: UrgencyLevel;
  status: VerificationStatus;
  photoUrl: string;
  story: string;
  storyUrdu: string;
  deadlineDays: number;
  medicalRecord: MedicalRecord;
  createdAt: string;
  updatedAt: string;
  isFeatured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  totalDonated: number;
  donationsCount: number;
  createdAt: string;
}

export interface Donation {
  id: string;
  transactionRef: string; // Gateway transaction ID e.g. JC-94829104
  donorId: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  patientId: string;
  patientName: string;
  amount: number; // in PKR
  currency: 'PKR' | 'USD';
  paymentMethod: PaymentMethod;
  paymentChannelDetails?: {
    mobileAccount?: string;
    cardLast4?: string;
    cardBrand?: string;
    gatewayRef?: string;
  };
  status: PaymentStatus;
  isAnonymous: boolean;
  isRecurring: boolean;
  recurringFrequency?: 'monthly';
  createdAt: string;
  confirmedAt?: string;
  receiptNumber: string;
  certificateUrl?: string;
}

export interface RecurringPlan {
  id: string;
  donorId: string;
  patientId: string;
  patientName: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentAccount: string;
  status: 'ACTIVE' | 'PAUSED' | 'CANCELLED';
  nextBillingDate: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  patientId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  createdAt: string;
  isCareCoordinator?: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: 'DONATION_CONFIRMATION' | 'RECURRING_REMINDER' | 'PATIENT_UPDATE' | 'SMS_SENT';
  title: string;
  message: string;
  channel: 'PUSH' | 'SMS' | 'EMAIL';
  isRead: boolean;
  createdAt: string;
  metadata?: Record<string, any>;
}

export interface FeedbackSubmission {
  id: string;
  name: string;
  email: string;
  rating: number;
  category: 'APP_EXPERIENCE' | 'PAYMENT_ISSUE' | 'PATIENT_VERIFICATION' | 'GENERAL';
  comment: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  targetId: string;
  timestamp: string;
  details: string;
}

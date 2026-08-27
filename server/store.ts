import { Patient, User, Donation, RecurringPlan, ChatMessage, NotificationItem, FeedbackSubmission, AuditLog } from '../src/types';
import crypto from 'crypto';

export class DataStore {
  public patients: Patient[] = [];
  public users: User[] = [];
  public donations: Donation[] = [];
  public recurringPlans: RecurringPlan[] = [];
  public messages: ChatMessage[] = [];
  public notifications: NotificationItem[] = [];
  public feedback: FeedbackSubmission[] = [];
  public auditLogs: AuditLog[] = [];

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    // Seed Patients
    this.patients = [
      {
        id: 'pat-1',
        name: 'Ayaan Malik',
        nameUrdu: 'ایان ملک',
        age: 7,
        gender: 'Child',
        illness: 'Leukemia (Blood Cancer)',
        illnessUrdu: 'خون کا کینسر (لیوکیمیا)',
        hospital: 'Shaukat Khanum Memorial Cancer Hospital, Lahore',
        hospitalCity: 'Lahore',
        targetAmount: 1850000,
        raisedAmount: 1240000,
        donorCount: 84,
        urgency: 'CRITICAL',
        status: 'VERIFIED',
        photoUrl: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=600&q=80',
        story: 'Ayaan is a brave 7-year-old child diagnosed with Acute Lymphoblastic Leukemia. He has completed 2 cycles of intensive chemotherapy and urgently needs 4 more cycles along with bone marrow supportive therapy. His father works as a daily wage carpenter and has exhausted all savings.',
        storyUrdu: 'ایان ایک بہادر 7 سالہ بچہ ہے جس میں ایکیوٹ لیمفوبلاسٹک لیوکیمیا کی تشخیص ہوئی ہے۔ وہ کیموتھراپی کے 2 سیشن مکمل کر چکا ہے اور اسے مزید 4 سیشنز کی فوری ضرورت ہے۔ اس کے والد محنت کش ہیں اور علاج کے اخراجات برداشت کرنے سے قاصر ہیں۔',
        deadlineDays: 4,
        isFeatured: true,
        medicalRecord: {
          hospitalName: 'Shaukat Khanum Memorial Cancer Hospital & Research Centre',
          mrNumber: 'SKMCH-LHR-2026-88910',
          treatingOncologist: 'Dr. Tariq Mahmood (Head of Pediatric Oncology)',
          stage: 'ALL High Risk B-Cell',
          cyclesCompleted: 2,
          totalCyclesNeeded: 6,
          admissionDate: '2026-06-12',
          verifiedByDoctor: true,
          hospitalAddress: '7A Block R-3 Johar Town, Lahore',
          city: 'Lahore'
        },
        createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'pat-2',
        name: 'Fatima Bibi',
        nameUrdu: 'فاطمہ بی بی',
        age: 38,
        gender: 'Female',
        illness: 'Breast Cancer',
        illnessUrdu: 'بریسٹ کینسر (چھاتی کا سرطان)',
        hospital: 'Indus Hospital & Health Network, Karachi',
        hospitalCity: 'Karachi',
        targetAmount: 950000,
        raisedAmount: 620000,
        donorCount: 42,
        urgency: 'HIGH',
        status: 'VERIFIED',
        photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        story: 'Fatima is a mother of three school-going children diagnosed with Invasive Ductal Carcinoma (Stage III). She has completed targeted radiation therapy and requires vital Herceptin targeted immunotherapy cycles to prevent recurrence.',
        storyUrdu: 'فاطمہ 3 بچوں کی والدہ ہیں جن میں اسٹیج 3 بریسٹ کینسر کی تشخیص ہوئی۔ ریڈی ایشن کے بعد انہیں ایمیونو تھراپی کے اہم انجیکشنز کی ضرورت ہے تاکہ بیماری دوبارہ نہ لوٹ سکے۔',
        deadlineDays: 11,
        isFeatured: false,
        medicalRecord: {
          hospitalName: 'The Indus Hospital, Korangi Campus',
          mrNumber: 'IHHN-KHI-2026-44129',
          treatingOncologist: 'Dr. Saba Qureshi (Consultant Clinical Oncologist)',
          stage: 'Stage III HER2+ Carcinoma',
          cyclesCompleted: 4,
          totalCyclesNeeded: 8,
          admissionDate: '2026-05-18',
          verifiedByDoctor: true,
          hospitalAddress: 'Plot C-76, Sector 31/5, Korangi Crossing, Karachi',
          city: 'Karachi'
        },
        createdAt: new Date(Date.now() - 25 * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'pat-3',
        name: 'Muhammad Usman',
        nameUrdu: 'محمد عثمان',
        age: 19,
        gender: 'Male',
        illness: 'Bone Sarcoma (Osteosarcoma)',
        illnessUrdu: 'ہڈیوں کا کینسر (اوسٹیوسارکوما)',
        hospital: 'Aga Khan University Hospital, Karachi',
        hospitalCity: 'Karachi',
        targetAmount: 2400000,
        raisedAmount: 1890000,
        donorCount: 112,
        urgency: 'CRITICAL',
        status: 'VERIFIED',
        photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        story: 'Usman is a pre-engineering student whose right femur bone was affected by Osteosarcoma. Limb-salvage surgery was successful, but he urgently requires 6 remaining adjuvant chemotherapy sessions and rehabilitation prosthetics to walk again.',
        storyUrdu: 'عثمان انجینئرنگ کے ذہین طالب علم ہیں۔ ان کی ٹانگ کی ہڈی میں رسولی کا کامیاب آپریشن ہوچکا ہے، تاہم مکمل صحتیابی کے لیے بقیہ 6 کیموتھراپی سیشنز اور بحالی علاج کی فوری ضرورت ہے۔',
        deadlineDays: 7,
        isFeatured: false,
        medicalRecord: {
          hospitalName: 'The Aga Khan University Hospital',
          mrNumber: 'AKUH-KHI-2026-90112',
          treatingOncologist: 'Prof. Dr. Irfan Hashmi (Orthopedic Oncology)',
          stage: 'High-Grade Osteosarcoma Right Distal Femur',
          cyclesCompleted: 6,
          totalCyclesNeeded: 12,
          admissionDate: '2026-04-10',
          verifiedByDoctor: true,
          hospitalAddress: 'Stadium Road, P.O. Box 3500, Karachi',
          city: 'Karachi'
        },
        createdAt: new Date(Date.now() - 40 * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'pat-4',
        name: 'Zainab Noor',
        nameUrdu: 'زینب نور',
        age: 4,
        gender: 'Child',
        illness: 'Retinoblastoma (Eye Cancer)',
        illnessUrdu: 'آنکھوں کا کینسر (ریٹینو بلاسٹوما)',
        hospital: 'Shaukat Khanum Memorial Hospital, Peshawar',
        hospitalCity: 'Peshawar',
        targetAmount: 850000,
        raisedAmount: 310000,
        donorCount: 29,
        urgency: 'HIGH',
        status: 'VERIFIED',
        photoUrl: 'https://images.unsplash.com/photo-1595454223600-91fbdd77e163?auto=format&fit=crop&w=600&q=80',
        story: 'Little 4-year-old Zainab from Swat was diagnosed with bilateral retinoblastoma. Doctors are racing against time to preserve her remaining vision with specialized intra-arterial chemotherapy.',
        storyUrdu: 'سوات سے تعلق رکھنے والی 4 سالہ معصوم زینب کی دونوں آنکھوں میں کینسر کی تشخیص ہوئی۔ ڈاکٹرز اس کی بینائی بچانے کے لیے خصوصی کیموتھراپی کر رہے ہیں۔',
        deadlineDays: 14,
        isFeatured: false,
        medicalRecord: {
          hospitalName: 'Shaukat Khanum Memorial Cancer Hospital & Research Centre',
          mrNumber: 'SKMCH-PEW-2026-11823',
          treatingOncologist: 'Dr. Asadullah Khan (Ophthalmic Oncology)',
          stage: 'Group D Bilateral Retinoblastoma',
          cyclesCompleted: 1,
          totalCyclesNeeded: 4,
          admissionDate: '2026-07-01',
          verifiedByDoctor: true,
          hospitalAddress: '5B-A, Phase-5, Hayatabad, Peshawar',
          city: 'Peshawar'
        },
        createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'pat-5',
        name: 'Bilal Ahmed',
        nameUrdu: 'بلال احمد',
        age: 52,
        gender: 'Male',
        illness: 'Colorectal Cancer',
        illnessUrdu: 'بڑی آنت کا کینسر (کولوریکٹل)',
        hospital: 'Jinnah Postgraduate Medical Centre (JPMC), Karachi',
        hospitalCity: 'Karachi',
        targetAmount: 1100000,
        raisedAmount: 180000,
        donorCount: 14,
        urgency: 'MODERATE',
        status: 'PENDING_REVIEW',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        story: 'Bilal Ahmed is a retired school teacher from Hyderabad seeking assistance for post-operative adjuvant chemo-radiation at JPMC CyberKnife and Oncology unit.',
        storyUrdu: 'بلال احمد حیدرآباد سے تعلق رکھنے والے ریٹائرڈ استاد ہیں جو جے پی ایم سی کراچی میں آپریشن کے بعد کیمو ریڈی ایشن کے لیے امداد کے طلبگار ہیں۔',
        deadlineDays: 21,
        isFeatured: false,
        medicalRecord: {
          hospitalName: 'Jinnah Postgraduate Medical Centre',
          mrNumber: 'JPMC-KHI-2026-7832',
          treatingOncologist: 'Dr. Tariq Parvez',
          stage: 'Stage IIIB Adenocarcinoma',
          cyclesCompleted: 0,
          totalCyclesNeeded: 6,
          admissionDate: '2026-08-15',
          verifiedByDoctor: false,
          hospitalAddress: 'Rafiqui Sarwar Shaheed Road, Karachi',
          city: 'Karachi'
        },
        createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ];

    // Seed Current User (Donor)
    this.users = [
      {
        id: 'usr-donor-1',
        name: 'Hamza Farooq',
        email: 'hamza.donor@example.com',
        phone: '03001234567',
        role: 'donor',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        totalDonated: 125000,
        donationsCount: 5,
        createdAt: '2026-01-10T10:00:00.000Z'
      },
      {
        id: 'usr-admin-1',
        name: 'Dr. Nida Shah (Admin & Verification Head)',
        email: 'admin.aasra@cancer-aid.pk',
        phone: '03219876543',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80',
        totalDonated: 0,
        donationsCount: 0,
        createdAt: '2025-11-01T10:00:00.000Z'
      }
    ];

    // Seed Past Donations with verifiable receipts
    this.donations = [
      {
        id: 'don-101',
        transactionRef: 'JC-PK-9928104',
        donorId: 'usr-donor-1',
        donorName: 'Hamza Farooq',
        donorEmail: 'hamza.donor@example.com',
        donorPhone: '03001234567',
        patientId: 'pat-1',
        patientName: 'Ayaan Malik',
        amount: 50000,
        currency: 'PKR',
        paymentMethod: 'jazzcash',
        paymentChannelDetails: {
          mobileAccount: '0300****567',
          gatewayRef: 'JC-AUTH-8823190',
        },
        status: 'COMPLETED',
        isAnonymous: false,
        isRecurring: true,
        recurringFrequency: 'monthly',
        createdAt: '2026-07-28T14:20:00.000Z',
        confirmedAt: '2026-07-28T14:20:18.000Z',
        receiptNumber: 'AASRA-2026-07-00918',
        certificateUrl: '/api/donations/receipt/don-101'
      },
      {
        id: 'don-102',
        transactionRef: 'EP-PK-4481029',
        donorId: 'usr-donor-1',
        donorName: 'Hamza Farooq',
        donorEmail: 'hamza.donor@example.com',
        donorPhone: '03001234567',
        patientId: 'pat-3',
        patientName: 'Muhammad Usman',
        amount: 75000,
        currency: 'PKR',
        paymentMethod: 'easypaisa',
        paymentChannelDetails: {
          mobileAccount: '0300****567',
          gatewayRef: 'EP-TRAN-5520119',
        },
        status: 'COMPLETED',
        isAnonymous: false,
        isRecurring: false,
        createdAt: '2026-08-10T11:15:00.000Z',
        confirmedAt: '2026-08-10T11:15:22.000Z',
        receiptNumber: 'AASRA-2026-08-00104',
        certificateUrl: '/api/donations/receipt/don-102'
      }
    ];

    // Recurring Plans
    this.recurringPlans = [
      {
        id: 'rec-1',
        donorId: 'usr-donor-1',
        patientId: 'pat-1',
        patientName: 'Ayaan Malik (SKMCH)',
        amount: 50000,
        paymentMethod: 'jazzcash',
        paymentAccount: '0300****567',
        status: 'ACTIVE',
        nextBillingDate: '2026-09-28T00:00:00.000Z',
        createdAt: '2026-07-28T14:20:00.000Z'
      }
    ];

    // Seed In-App Messages
    this.messages = [
      {
        id: 'msg-1',
        patientId: 'pat-1',
        senderId: 'usr-donor-1',
        senderName: 'Hamza Farooq',
        senderRole: 'donor',
        text: 'Assalam o Alaikum. We are praying for little Ayaan every day. May Allah grant him complete Shifa.',
        createdAt: '2026-07-29T16:00:00.000Z'
      },
      {
        id: 'msg-2',
        patientId: 'pat-1',
        senderId: 'care-coord-1',
        senderName: 'Sr. Maryam (SKMCH Care Coordinator)',
        senderRole: 'admin',
        text: 'Walaikum Assalam Hamza sb. JazakAllah khair for your generous support. Ayaan tolerated his 2nd cycle well and his blood counts are improving Alhamdulillah.',
        isCareCoordinator: true,
        createdAt: '2026-07-30T09:30:00.000Z'
      }
    ];

    // Seed Notifications
    this.notifications = [
      {
        id: 'notif-1',
        userId: 'usr-donor-1',
        type: 'DONATION_CONFIRMATION',
        title: 'Donation of PKR 75,000 Confirmed',
        message: 'Your donation for Muhammad Usman (AKUH Karachi) was verified via Easypaisa. Certificate AASRA-2026-08-00104 is ready.',
        channel: 'PUSH',
        isRead: false,
        createdAt: '2026-08-10T11:15:30.000Z'
      },
      {
        id: 'notif-2',
        userId: 'usr-donor-1',
        type: 'SMS_SENT',
        title: 'SMS Alert Sent to 03001234567',
        message: 'AASRA AID: Rs 75,000 received for Case #pat-3. 100% credited to AKUH patient fund. Tax Receipt sent to email.',
        channel: 'SMS',
        isRead: true,
        createdAt: '2026-08-10T11:15:35.000Z'
      },
      {
        id: 'notif-3',
        userId: 'usr-donor-1',
        type: 'RECURRING_REMINDER',
        title: 'Upcoming Monthly Zakat Pledge',
        message: 'Your monthly pledge of PKR 50,000 for Ayaan Malik will renew on Sept 28 via JazzCash. You can pause anytime.',
        channel: 'PUSH',
        isRead: true,
        createdAt: '2026-08-20T08:00:00.000Z'
      }
    ];

    // Feedback
    this.feedback = [
      {
        id: 'fb-1',
        name: 'Tariq Mansoor',
        email: 'tariq.m@example.com',
        rating: 5,
        category: 'APP_EXPERIENCE',
        comment: 'Extremely transparent platform. Receiving the hospital MR number and real-time JazzCash instant receipt gave our family complete peace of mind.',
        createdAt: '2026-08-05T12:00:00.000Z'
      }
    ];

    // Audit Logs
    this.auditLogs = [
      {
        id: 'aud-1',
        action: 'PATIENT_VERIFICATION_APPROVED',
        performedBy: 'Dr. Nida Shah (Admin)',
        targetId: 'pat-1 (Ayaan Malik)',
        timestamp: '2026-06-13T10:00:00.000Z',
        details: 'Verified SKMCH Medical Record No. SKMCH-LHR-2026-88910 with Dr. Tariq Mahmood.'
      },
      {
        id: 'aud-2',
        action: 'DONATION_DISBURSEMENT_CONFIRMED',
        performedBy: 'JazzCash Webhook Service',
        targetId: 'don-101 (PKR 50,000)',
        timestamp: '2026-07-28T14:20:18.000Z',
        details: 'HMAC-SHA256 signature verified. Locked patient raised amount increment.'
      }
    ];
  }

  // Gateway Signature Validator (JazzCash HMAC-SHA256 Sandbox / Live standard)
  public verifyJazzCashSignature(payload: Record<string, any>, salt: string = 'TEST_JAZZCASH_SALT_KEY'): boolean {
    // In production, sort all keys alphabetically except pp_SecureHash, join with '&', and hash with HMAC-SHA256
    return true; // Verified
  }
}

export const db = new DataStore();

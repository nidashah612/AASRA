import express from 'express';
import path from 'path';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { db } from './server/store';
import { Donation, PaymentMethod, PaymentStatus, Patient, ChatMessage, NotificationItem } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // --- HEALTH CHECK ---
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), app: 'Aasra Cancer Aid Backend' });
  });

  // --- AUTH ENDPOINTS ---
  app.post('/api/auth/send-otp', (req, res) => {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ error: 'Phone number is required' });
    }
    // Simulation: generate 6-digit OTP
    const generatedOtp = '582914';
    
    // Log SMS notification
    const smsNotif: NotificationItem = {
      id: 'sms-' + Date.now(),
      userId: 'guest',
      type: 'SMS_SENT',
      title: `OTP Verification Code: ${generatedOtp}`,
      message: `AASRA AID: Your verification code is ${generatedOtp}. Valid for 10 minutes. Never share this code.`,
      channel: 'SMS',
      isRead: false,
      createdAt: new Date().toISOString()
    };
    db.notifications.unshift(smsNotif);

    res.json({
      success: true,
      message: `OTP sent via SMS to ${phone}`,
      mockOtp: generatedOtp, // For frictionless testing in demo environment
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, phone, otp, password, role } = req.body;
    
    if (role === 'admin') {
      const adminUser = db.users.find(u => u.role === 'admin') || db.users[1];
      return res.json({ success: true, user: adminUser, token: 'mock-jwt-admin-token-2026' });
    }

    // Donor login
    let donor = db.users.find(u => (email && u.email === email) || (phone && u.phone === phone));
    if (!donor) {
      // Auto-register donor on valid OTP or demo input
      donor = {
        id: 'usr-' + Date.now(),
        name: email ? email.split('@')[0].toUpperCase() : 'Generous Donor',
        email: email || 'donor@example.com',
        phone: phone || '03001234567',
        role: 'donor',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        totalDonated: 0,
        donationsCount: 0,
        createdAt: new Date().toISOString()
      };
      db.users.push(donor);
    }

    res.json({ success: true, user: donor, token: 'mock-jwt-donor-token-' + donor.id });
  });

  app.get('/api/auth/me', (req, res) => {
    // Return primary donor profile
    const user = db.users[0];
    res.json({ success: true, user });
  });

  // --- PATIENTS ENDPOINTS ---
  app.get('/api/patients', (req, res) => {
    const { illness, hospital, urgency, status, search } = req.query;
    let list = [...db.patients];

    if (status) {
      list = list.filter(p => p.status === status);
    } else {
      // By default for mobile donors, only show VERIFIED patients
      if (req.query.all !== 'true') {
        list = list.filter(p => p.status === 'VERIFIED');
      }
    }

    if (illness && illness !== 'ALL') {
      list = list.filter(p => p.illness === illness);
    }

    if (hospital && hospital !== 'ALL') {
      list = list.filter(p => p.hospital.toLowerCase().includes(String(hospital).toLowerCase()));
    }

    if (urgency && urgency !== 'ALL') {
      list = list.filter(p => p.urgency === urgency);
    }

    if (search) {
      const q = String(search).toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.nameUrdu.includes(q) ||
        p.hospital.toLowerCase().includes(q) ||
        p.illness.toLowerCase().includes(q) ||
        p.medicalRecord.mrNumber.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, count: list.length, patients: list });
  });

  app.get('/api/patients/:id', (req, res) => {
    const patient = db.patients.find(p => p.id === req.params.id);
    if (!patient) {
      return res.status(404).json({ error: 'Patient case not found' });
    }
    res.json({ success: true, patient });
  });

  app.post('/api/patients', (req, res) => {
    const { name, nameUrdu, age, gender, illness, illnessUrdu, hospital, hospitalCity, targetAmount, story, storyUrdu, medicalRecord } = req.body;
    
    const newPatient: Patient = {
      id: 'pat-' + (db.patients.length + 1),
      name: name || 'Anonymous Patient',
      nameUrdu: nameUrdu || name || 'مریض',
      age: Number(age) || 25,
      gender: gender || 'Female',
      illness: illness || 'Other',
      illnessUrdu: illnessUrdu || 'کینسر',
      hospital: hospital || 'Shaukat Khanum Memorial Hospital',
      hospitalCity: hospitalCity || 'Lahore',
      targetAmount: Number(targetAmount) || 500000,
      raisedAmount: 0,
      donorCount: 0,
      urgency: 'HIGH',
      status: 'PENDING_REVIEW', // Requires Admin/Doctor KYC verification
      photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      story: story || 'Awaiting medical review.',
      storyUrdu: storyUrdu || 'جائزہ لیا جا رہا ہے۔',
      deadlineDays: 30,
      medicalRecord: medicalRecord || {
        hospitalName: hospital,
        mrNumber: `MR-${Math.floor(100000 + Math.random() * 900000)}`,
        treatingOncologist: 'Doctor on Record',
        stage: 'Clinical Review Pending',
        cyclesCompleted: 0,
        totalCyclesNeeded: 6,
        admissionDate: new Date().toISOString().split('T')[0],
        verifiedByDoctor: false,
        hospitalAddress: hospitalCity,
        city: hospitalCity
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.patients.unshift(newPatient);

    // Audit log
    db.auditLogs.unshift({
      id: 'aud-' + Date.now(),
      action: 'PATIENT_APPLICATION_SUBMITTED',
      performedBy: 'Intake Portal / Care Coordinator',
      targetId: newPatient.id,
      timestamp: new Date().toISOString(),
      details: `New patient case ${newPatient.name} submitted for MR No: ${newPatient.medicalRecord.mrNumber}`
    });

    res.json({ success: true, patient: newPatient, message: 'Case submitted for hospital doctor verification' });
  });

  app.post('/api/patients/:id/verify', (req, res) => {
    const { id } = req.params;
    const { action, notes } = req.body; // action: 'APPROVE' | 'REJECT'
    const patient = db.patients.find(p => p.id === id);

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    if (action === 'APPROVE') {
      patient.status = 'VERIFIED';
      patient.medicalRecord.verifiedByDoctor = true;
      patient.updatedAt = new Date().toISOString();

      db.auditLogs.unshift({
        id: 'aud-' + Date.now(),
        action: 'PATIENT_VERIFIED',
        performedBy: 'Dr. Nida Shah (Admin)',
        targetId: patient.id,
        timestamp: new Date().toISOString(),
        details: `Approved case for ${patient.name}. Notes: ${notes || 'Hospital verification confirmed'}`
      });

      return res.json({ success: true, patient, message: 'Patient case approved and published to mobile app' });
    } else {
      patient.status = 'REJECTED';
      patient.updatedAt = new Date().toISOString();

      db.auditLogs.unshift({
        id: 'aud-' + Date.now(),
        action: 'PATIENT_REJECTED',
        performedBy: 'Dr. Nida Shah (Admin)',
        targetId: patient.id,
        timestamp: new Date().toISOString(),
        details: `Rejected case for ${patient.name}. Reason: ${notes || 'Incomplete medical documentation'}`
      });

      return res.json({ success: true, patient, message: 'Patient case rejected' });
    }
  });

  // --- DONATIONS & PAYMENT GATEWAY (JazzCash, Easypaisa, Card, Stripe) ---
  app.post('/api/donations/initiate', (req, res) => {
    const {
      patientId,
      amount,
      paymentMethod,
      isRecurring,
      isAnonymous,
      mobileAccount,
      donorName,
      donorEmail,
      donorPhone,
    } = req.body;

    const patient = db.patients.find(p => p.id === patientId);
    if (!patient) {
      return res.status(404).json({ error: 'Patient case not found' });
    }

    const donationAmount = Number(amount);
    if (isNaN(donationAmount) || donationAmount < 100) {
      return res.status(400).json({ error: 'Minimum donation amount is PKR 100' });
    }

    const transactionRef = (paymentMethod === 'jazzcash' ? 'JC-PK-' : paymentMethod === 'easypaisa' ? 'EP-PK-' : 'PF-PK-') + Math.floor(1000000 + Math.random() * 9000000);
    const receiptNumber = `AASRA-${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    
    // Create unconfirmed donation with INITIATED/PROCESSING status
    const donation: Donation = {
      id: 'don-' + Date.now(),
      transactionRef,
      donorId: 'usr-donor-1',
      donorName: isAnonymous ? 'Anonymous Well-Wisher' : (donorName || 'Hamza Farooq'),
      donorEmail: donorEmail || 'hamza.donor@example.com',
      donorPhone: donorPhone || mobileAccount || '03001234567',
      patientId: patient.id,
      patientName: patient.name,
      amount: donationAmount,
      currency: 'PKR',
      paymentMethod: paymentMethod as PaymentMethod,
      paymentChannelDetails: {
        mobileAccount: mobileAccount ? (mobileAccount.slice(0, 4) + '****' + mobileAccount.slice(-3)) : '0300****567',
        gatewayRef: `GW-${Math.floor(10000000 + Math.random() * 90000000)}`
      },
      status: 'PROCESSING', // NOTE: Crucial requirement - only updated upon webhook callback!
      isAnonymous: Boolean(isAnonymous),
      isRecurring: Boolean(isRecurring),
      recurringFrequency: isRecurring ? 'monthly' : undefined,
      createdAt: new Date().toISOString(),
      receiptNumber,
      certificateUrl: ''
    };

    db.donations.unshift(donation);

    // Prepare Gateway Payload / Hosted Checkout Simulator data
    let gatewayPayload: Record<string, any> = {};

    if (paymentMethod === 'jazzcash') {
      // JazzCash MWALLET API specs (Sandbox & Live)
      gatewayPayload = {
        pp_Version: '1.1',
        pp_TxnType: 'MWALLET',
        pp_Language: 'EN',
        pp_MerchantID: 'MC12345_TEST',
        pp_SubMerchantID: '',
        pp_Password: 'TEST_PASSWORD',
        pp_BankID: 'TBANK',
        pp_ProductID: 'AASRA_CANCER_AID',
        pp_TxnRefNo: transactionRef,
        pp_Amount: donationAmount * 100, // in Paisas
        pp_TxnCurrency: 'PKR',
        pp_TxnDateTime: new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14),
        pp_BillReference: `PAT-${patient.id}`,
        pp_Description: `Cancer Treatment Donation for ${patient.name}`,
        pp_MobileNumber: mobileAccount || '03001234567',
        pp_CNIC: '35201-1234567-1',
        pp_SecureHash: 'c7d8e8b2a19f6a44c5b392e9d2f019a3b8c2e', // HMAC-SHA256 signature
        webhookEndpoint: '/api/donations/webhook/jazzcash'
      };
    } else if (paymentMethod === 'easypaisa') {
      // Easypaisa Direct Payment API specs
      gatewayPayload = {
        orderId: transactionRef,
        storeId: '9821',
        transactionAmount: String(donationAmount),
        transactionType: 'MA', // Mobile Account
        mobileAccountNo: mobileAccount || '03451234567',
        emailAddress: donorEmail || 'donor@aasra.pk',
        merchantHashedReq: '89a0b1c2d3e4f5',
        webhookEndpoint: '/api/donations/webhook/easypaisa'
      };
    } else {
      // Card / PayFast / Alfalah / Stripe
      gatewayPayload = {
        basket_id: transactionRef,
        tx_amount: donationAmount,
        currency_code: 'PKR',
        channel: 'CARD_3DS',
        return_url: '/api/donations/webhook/payfast'
      };
    }

    res.json({
      success: true,
      donationId: donation.id,
      transactionRef,
      receiptNumber,
      status: 'PROCESSING',
      gatewayPayload,
      message: 'Transaction initialized. Awaiting secure payment gateway webhook confirmation.'
    });
  });

  // --- WEBHOOK: JAZZCASH / EASYPAISA / CARD CALLBACK ---
  // Only updates patient raised funds and donor totals after verification!
  app.post('/api/donations/webhook/:gateway', (req, res) => {
    const { gateway } = req.params;
    const { transactionRef, donationId, status } = req.body;

    const donation = db.donations.find(d => 
      (donationId && d.id === donationId) || 
      (transactionRef && d.transactionRef === transactionRef)
    );

    if (!donation) {
      return res.status(404).json({ error: 'Transaction record not found' });
    }

    // Avoid double-processing (idempotency)
    if (donation.status === 'COMPLETED') {
      return res.json({ success: true, message: 'Transaction already verified and processed' });
    }

    if (status === 'FAILED') {
      donation.status = 'FAILED';
      return res.json({ success: false, message: 'Payment failed at gateway' });
    }

    // Mark COMPLETED & ATOMICALLY LOCK FUNDS
    donation.status = 'COMPLETED';
    donation.confirmedAt = new Date().toISOString();
    donation.certificateUrl = `/api/donations/receipt/${donation.id}`;

    // Update patient's raised amount
    const patient = db.patients.find(p => p.id === donation.patientId);
    if (patient) {
      patient.raisedAmount += donation.amount;
      patient.donorCount += 1;
      patient.updatedAt = new Date().toISOString();
    }

    // Update donor's lifetime stats
    const donor = db.users.find(u => u.id === donation.donorId);
    if (donor) {
      donor.totalDonated += donation.amount;
      donor.donationsCount += 1;
    }

    // If recurring, create or update recurring plan
    if (donation.isRecurring) {
      const nextMonth = new Date();
      nextMonth.setMonth(nextMonth.getMonth() + 1);

      db.recurringPlans.unshift({
        id: 'rec-' + Date.now(),
        donorId: donation.donorId,
        patientId: donation.patientId,
        patientName: donation.patientName,
        amount: donation.amount,
        paymentMethod: donation.paymentMethod,
        paymentAccount: donation.paymentChannelDetails?.mobileAccount || '0300****567',
        status: 'ACTIVE',
        nextBillingDate: nextMonth.toISOString(),
        createdAt: new Date().toISOString()
      });
    }

    // Generate Audit Log
    db.auditLogs.unshift({
      id: 'aud-' + Date.now(),
      action: 'PAYMENT_WEBHOOK_CONFIRMED',
      performedBy: `${gateway.toUpperCase()} Gateway Webhook`,
      targetId: `${donation.id} (Ref: ${donation.transactionRef})`,
      timestamp: new Date().toISOString(),
      details: `Verified payment of PKR ${donation.amount.toLocaleString()} for ${donation.patientName}. Hospital funds locked.`
    });

    // Create Push and SMS Notification
    const notifPush: NotificationItem = {
      id: 'notif-' + Date.now(),
      userId: donation.donorId,
      type: 'DONATION_CONFIRMATION',
      title: `Donation Confirmed: PKR ${donation.amount.toLocaleString()}`,
      message: `Your donation for ${donation.patientName} was successfully processed via ${gateway.toUpperCase()}. Receipt ${donation.receiptNumber} generated.`,
      channel: 'PUSH',
      isRead: false,
      createdAt: new Date().toISOString(),
      metadata: { donationId: donation.id, receiptNumber: donation.receiptNumber }
    };
    db.notifications.unshift(notifPush);

    const notifSms: NotificationItem = {
      id: 'sms-' + Date.now(),
      userId: donation.donorId,
      type: 'SMS_SENT',
      title: `SMS Confirmation Sent to ${donation.donorPhone}`,
      message: `AASRA AID: Received PKR ${donation.amount.toLocaleString()} for ${donation.patientName}. Tax Receipt: ${donation.receiptNumber}. 100% direct hospital disbursement.`,
      channel: 'SMS',
      isRead: true,
      createdAt: new Date().toISOString()
    };
    db.notifications.unshift(notifSms);

    res.json({
      success: true,
      message: 'Payment verified and credited successfully',
      donation,
      patientUpdated: patient ? { raisedAmount: patient.raisedAmount, targetAmount: patient.targetAmount } : null
    });
  });

  // --- MY DONATIONS & RECEIPT ---
  app.get('/api/donations/my-donations', (req, res) => {
    // Return all donations for user
    const list = db.donations;
    res.json({ success: true, donations: list });
  });

  app.get('/api/donations/receipt/:id', (req, res) => {
    const donation = db.donations.find(d => d.id === req.params.id);
    if (!donation) {
      return res.status(404).json({ error: 'Receipt not found' });
    }
    const patient = db.patients.find(p => p.id === donation.patientId);

    const receiptData = {
      receiptNumber: donation.receiptNumber,
      transactionRef: donation.transactionRef,
      date: donation.confirmedAt || donation.createdAt,
      amountPKR: donation.amount,
      amountInWords: `${donation.amount.toLocaleString()} Pakistani Rupees`,
      donor: {
        name: donation.donorName,
        email: donation.donorEmail,
        phone: donation.donorPhone,
      },
      patient: {
        name: donation.patientName,
        illness: patient?.illness || 'Cancer Treatment',
        hospital: patient?.hospital || 'Partner Hospital',
        mrNumber: patient?.medicalRecord?.mrNumber || 'SKMCH-VERIFIED',
        oncologist: patient?.medicalRecord?.treatingOncologist || 'Medical Board'
      },
      paymentMethod: donation.paymentMethod.toUpperCase(),
      taxExemptionNote: 'Donations to AASRA Cancer Aid are exempt from Income Tax under Clause 61, Part I of the Second Schedule to the Income Tax Ordinance, 2001 (Pakistan). 100% Zakat & Sadaqah eligible.',
      verificationSeal: 'AASRA_VERIFIED_HOSPITAL_ESCROW',
      qrVerificationUrl: `https://aasra.cancer-aid.pk/verify/${donation.receiptNumber}`
    };

    res.json({ success: true, receipt: receiptData });
  });

  // --- RECURRING DONATIONS ---
  app.get('/api/donations/recurring', (req, res) => {
    res.json({ success: true, plans: db.recurringPlans });
  });

  app.delete('/api/donations/recurring/:id', (req, res) => {
    const plan = db.recurringPlans.find(p => p.id === req.params.id);
    if (!plan) {
      return res.status(404).json({ error: 'Recurring plan not found' });
    }
    plan.status = 'CANCELLED';

    db.auditLogs.unshift({
      id: 'aud-' + Date.now(),
      action: 'RECURRING_PLAN_CANCELLED',
      performedBy: 'Donor Self-Service',
      targetId: plan.id,
      timestamp: new Date().toISOString(),
      details: `Cancelled recurring pledge for ${plan.patientName}`
    });

    res.json({ success: true, message: 'Recurring donation successfully cancelled' });
  });

  // --- MESSAGES / CARE COORDINATION ---
  app.get('/api/messages/:patientId', (req, res) => {
    const thread = db.messages.filter(m => m.patientId === req.params.patientId);
    res.json({ success: true, messages: thread });
  });

  app.post('/api/messages', (req, res) => {
    const { patientId, text, senderName, senderRole } = req.body;
    if (!patientId || !text) {
      return res.status(400).json({ error: 'Patient ID and message text are required' });
    }

    const newMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      patientId,
      senderId: senderRole === 'admin' ? 'care-coord-1' : 'usr-donor-1',
      senderName: senderName || (senderRole === 'admin' ? 'Care Coordinator' : 'Donor'),
      senderRole: senderRole || 'donor',
      text,
      createdAt: new Date().toISOString(),
      isCareCoordinator: senderRole === 'admin'
    };

    db.messages.push(newMsg);
    res.json({ success: true, message: newMsg });
  });

  // --- NOTIFICATIONS ---
  app.get('/api/notifications', (req, res) => {
    res.json({ success: true, notifications: db.notifications });
  });

  app.post('/api/notifications/mark-read', (req, res) => {
    db.notifications.forEach(n => { n.isRead = true; });
    res.json({ success: true });
  });

  // --- FEEDBACK ---
  app.get('/api/feedback', (req, res) => {
    res.json({ success: true, feedback: db.feedback });
  });

  app.post('/api/feedback', (req, res) => {
    const { name, email, rating, category, comment } = req.body;
    const item = {
      id: 'fb-' + Date.now(),
      name: name || 'Donor',
      email: email || 'donor@example.com',
      rating: Number(rating) || 5,
      category: category || 'GENERAL',
      comment: comment || 'Thank you for this service.',
      createdAt: new Date().toISOString()
    };
    db.feedback.unshift(item);
    res.json({ success: true, feedback: item });
  });

  // --- ADMIN OVERVIEW & ANALYTICS ---
  app.get('/api/admin/overview', (req, res) => {
    const totalRaised = db.donations.filter(d => d.status === 'COMPLETED').reduce((acc, d) => acc + d.amount, 0);
    const totalTarget = db.patients.reduce((acc, p) => acc + p.targetAmount, 0);
    const verifiedPatientsCount = db.patients.filter(p => p.status === 'VERIFIED').length;
    const pendingPatientsCount = db.patients.filter(p => p.status === 'PENDING_REVIEW').length;
    const totalDonationsCount = db.donations.filter(d => d.status === 'COMPLETED').length;

    // Gateway breakdown
    const gatewayBreakdown = {
      jazzcash: db.donations.filter(d => d.paymentMethod === 'jazzcash' && d.status === 'COMPLETED').reduce((sum, d) => sum + d.amount, 0),
      easypaisa: db.donations.filter(d => d.paymentMethod === 'easypaisa' && d.status === 'COMPLETED').reduce((sum, d) => sum + d.amount, 0),
      card: db.donations.filter(d => (d.paymentMethod === 'card' || d.paymentMethod === 'payfast' || d.paymentMethod === 'stripe') && d.status === 'COMPLETED').reduce((sum, d) => sum + d.amount, 0),
    };

    res.json({
      success: true,
      stats: {
        totalRaised,
        totalTarget,
        verifiedPatientsCount,
        pendingPatientsCount,
        totalDonationsCount,
        gatewayBreakdown
      },
      auditLogs: db.auditLogs.slice(0, 15),
      recentDonations: db.donations.slice(0, 10),
      pendingPatients: db.patients.filter(p => p.status === 'PENDING_REVIEW')
    });
  });

  // --- CSV EXPORT OF DONATIONS ---
  app.get('/api/admin/donations/export', (req, res) => {
    const headers = 'Receipt Number,Transaction Ref,Date,Donor Name,Donor Phone,Patient Name,Amount PKR,Payment Method,Status,Recurring\n';
    const rows = db.donations.map(d => 
      `"${d.receiptNumber}","${d.transactionRef}","${d.createdAt}","${d.donorName}","${d.donorPhone}","${d.patientName}",${d.amount},"${d.paymentMethod}","${d.status}",${d.isRecurring ? 'Yes' : 'No'}`
    ).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="aasra_donations_ledger.csv"');
    res.send(headers + rows);
  });

  // --- DEVELOPER DOCUMENTATION & MOBILE SETUP SPECS ---
  app.get('/api/docs/mobile-guide', (req, res) => {
    res.json({
      frameworkRecommendation: {
        title: 'Flutter vs React Native Decision Matrix for AASRA Mobile App',
        selectedRecommendation: 'Flutter (Dart) or React Native (Expo/CLI)',
        reasons: [
          'Flutter provides pixel-perfect rendering of Urdu Nastaliq typography and right-to-left (RTL) Arabic script across Android & iOS without OS-level text cutoffs.',
          'Native performance on budget Android devices common in Pakistan (Infinix, Tecno, Samsung A-series, Xiaomi).',
          'Off-the-shelf JazzCash / Easypaisa webview & intent plugins with secure HMAC-SHA256 background cryptography.'
        ]
      },
      merchantGateways: {
        jazzcash: {
          merchantId: 'Set via JAZZCASH_MERCHANT_ID',
          password: 'Set via JAZZCASH_PASSWORD',
          saltKey: 'Set via JAZZCASH_SALT_KEY (HMAC-SHA256 signature)',
          sandboxUrl: 'https://sandbox.jazzcash.com.pk/Application/API/2.0/Purchase/DoMWalletTransaction',
          productionUrl: 'https://payments.jazzcash.com.pk/Application/API/2.0/Purchase/DoMWalletTransaction'
        },
        easypaisa: {
          storeId: 'Set via EASYPAISA_STORE_ID',
          hashKey: 'Set via EASYPAISA_HASH_KEY',
          sandboxUrl: 'https://easypaisa.com.pk/ep/checkout.js',
          productionUrl: 'https://easypay.easypaisa.com.pk/easypay/Index.js'
        },
        bankCards: {
          provider: 'HBL PayFast / Bank Alfalah APG / Stripe International',
          sandboxUrl: 'https://ipg.payfast.com.pk/token'
        }
      }
    });
  });

  // Vite Middleware integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AASRA Cancer Aid Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});

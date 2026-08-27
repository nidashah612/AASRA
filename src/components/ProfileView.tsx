import React, { useState } from 'react';
import { 
  User, Phone, Mail, ShieldCheck, CheckCircle2, Smartphone, 
  Heart, Download, Bell, EyeOff, FileText, Check, MessageSquare, Building2
} from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface ProfileViewProps {
  lang: Language;
  onOpenDocs?: () => void;
  onOpenFeedback: () => void;
  onSwitchToAdmin: () => void;
  onOpenHospitalDetails?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  lang,
  onOpenFeedback,
  onSwitchToAdmin,
  onOpenHospitalDetails,
}) => {
  const [phoneNumber, setPhoneNumber] = useState('03001234567');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpMessage, setOtpMessage] = useState('');
  
  // Donor Preferences state
  const [anonymousGiving, setAnonymousGiving] = useState(false);
  const [smsReceipts, setSmsReceipts] = useState(true);
  const [monthlyZakatReminder, setMonthlyZakatReminder] = useState(true);
  const [downloadingTaxCert, setDownloadingTaxCert] = useState(false);
  const [taxCertDownloaded, setTaxCertDownloaded] = useState(false);

  const isUrdu = lang === 'ur';

  const handleSendOtp = async () => {
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phoneNumber }),
      });
      const data = await res.json();
      if (data.success) {
        setIsOtpSent(true);
        setOtpMessage(`SMS OTP sent! (Demo Code: ${data.mockOtp})`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadAnnualTaxStatement = () => {
    setDownloadingTaxCert(true);
    setTimeout(() => {
      setDownloadingTaxCert(false);
      setTaxCertDownloaded(true);
      setTimeout(() => setTaxCertDownloaded(false), 4000);
    }, 1200);
  };

  return (
    <div className="p-4 sm:p-6 space-y-5 text-slate-800">
      
      {/* Profile Card Header */}
      <div className="p-6 bg-gradient-to-r from-sky-600 via-sky-500 to-sky-600 rounded-3xl text-white shadow-lg flex items-center space-x-4">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
            alt="Hamza Farooq"
            className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md"
          />
          <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-2 border-white shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <h3 className="font-bold text-lg text-white font-serif">Hamza Farooq</h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-white font-semibold border border-white/30 backdrop-blur-md">
              {isUrdu ? 'تصدیق شدہ ڈونر' : 'Verified Donor'}
            </span>
          </div>
          <p className="text-xs text-sky-100 font-medium truncate">hamza.donor@example.com</p>
          <p className="text-xs text-sky-200 font-mono mt-0.5">0300-1234567</p>
        </div>
      </div>

      {/* Phone OTP & 2FA Security */}
      <div className="p-4 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-800 flex items-center space-x-1.5">
            <Smartphone className="w-4 h-4 text-sky-600" />
            <span>{isUrdu ? 'موبائل نمبر اور سیکیورٹی' : 'Phone OTP & Mobile Security'}</span>
          </span>
          <span className="text-[10px] text-emerald-600 font-semibold flex items-center space-x-1 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            <span>2FA Active</span>
          </span>
        </div>

        <p className="text-slate-500">
          {isUrdu 
            ? 'آپ کا اکاؤنٹ فوری ایس ایم ایس رسیدوں اور محفوظ لاگ ان کے لیے پاکستانی موبائل نمبر سے منسلک ہے۔' 
            : 'Your account is linked to your Pakistani mobile number for instant SMS receipts and secure transaction verification.'}
        </p>

        {otpMessage && (
          <div className="p-2.5 bg-sky-50 border border-sky-200 rounded-xl text-sky-800 font-mono text-[11px]">
            {otpMessage}
          </div>
        )}

        <div className="flex gap-2">
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white font-mono text-xs"
          />
          <button
            type="button"
            onClick={handleSendOtp}
            className="py-2 px-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
          >
            {isOtpSent ? 'Resend OTP' : 'Send Test OTP'}
          </button>
        </div>
      </div>

      {/* Giving & Notification Preferences */}
      <div className="p-4 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-3.5 text-xs">
        <h4 className="font-bold text-slate-800 flex items-center space-x-1.5 text-xs">
          <Bell className="w-4 h-4 text-sky-600" />
          <span>{isUrdu ? 'ڈونر ترجیحات اور اطلاعات' : 'Giving & Notification Preferences'}</span>
        </h4>

        <div className="space-y-3 divide-y divide-slate-100">
          
          {/* Instant SMS & WhatsApp Receipts */}
          <div className="flex items-center justify-between pt-1">
            <div className="pr-3">
              <span className="font-semibold text-slate-800 block">Instant SMS & WhatsApp Receipts</span>
              <span className="text-[11px] text-slate-500">Send electronic FBR tax receipt instantly upon donation confirmation</span>
            </div>
            <button
              type="button"
              onClick={() => setSmsReceipts(!smsReceipts)}
              className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                smsReceipts ? 'bg-sky-600 justify-end' : 'bg-slate-200 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          {/* Anonymous Giving Mode */}
          <div className="flex items-center justify-between pt-3">
            <div className="pr-3">
              <span className="font-semibold text-slate-800 flex items-center space-x-1">
                <span>Anonymous Giving Mode</span>
                <EyeOff className="w-3 h-3 text-slate-400" />
              </span>
              <span className="text-[11px] text-slate-500">Hide your full name from public hospital scrolls and live donor activity feed</span>
            </div>
            <button
              type="button"
              onClick={() => setAnonymousGiving(!anonymousGiving)}
              className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                anonymousGiving ? 'bg-sky-600 justify-end' : 'bg-slate-200 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          {/* Monthly Chemotherapy Zakat Cycle Reminder */}
          <div className="flex items-center justify-between pt-3">
            <div className="pr-3">
              <span className="font-semibold text-slate-800 block">Monthly Chemo Cycle Reminders</span>
              <span className="text-[11px] text-slate-500">Notify before sponsored patients' next chemotherapy cycle dates</span>
            </div>
            <button
              type="button"
              onClick={() => setMonthlyZakatReminder(!monthlyZakatReminder)}
              className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                monthlyZakatReminder ? 'bg-sky-600 justify-end' : 'bg-slate-200 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

        </div>
      </div>

      {/* Annual FBR Tax Exemption Statement */}
      <div className="p-4 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-800 flex items-center space-x-1.5">
            <FileText className="w-4 h-4 text-sky-600" />
            <span>Annual FBR Tax Exemption Statement</span>
          </span>
          <span className="text-[10px] text-sky-700 font-semibold bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Tax Year 2024–2025
          </span>
        </div>

        <p className="text-slate-500 leading-relaxed">
          Consolidated statement of all verified hospital escrow donations eligible for 100% tax rebate under Clause 61, Part I of the Second Schedule to the Income Tax Ordinance, 2001.
        </p>

        <button
          onClick={handleDownloadAnnualTaxStatement}
          disabled={downloadingTaxCert}
          className="w-full py-2.5 px-4 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer"
        >
          {downloadingTaxCert ? (
            <span>Generating Consolidated Statement...</span>
          ) : taxCertDownloaded ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-700">Statement Downloaded Successfully!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 text-sky-600" />
              <span>Download Consolidated Tax Year Statement (PDF)</span>
            </>
          )}
        </button>
      </div>

      {/* Hospital Support & Admin Section */}
      <div className="space-y-2 text-xs">
        <button
          id="profile-hospital-details-btn"
          type="button"
          onClick={onOpenHospitalDetails}
          className="w-full p-4 bg-white hover:bg-sky-50/70 rounded-2xl border border-sky-200/80 shadow-xs flex items-center justify-between transition-colors text-left cursor-pointer"
        >
          <div>
            <span className="font-bold text-sky-900 block flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-sky-600" />
              <span>Partner Hospital Details & Direct Escrows</span>
            </span>
            <span className="text-[11px] text-slate-500">View Shaukat Khanum, Indus, AKUH, JPMC verified oncology desks & bank IBANs</span>
          </div>
          <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-xl border border-sky-200">
            View Details
          </span>
        </button>

        <button
          id="profile-feedback-btn"
          onClick={onOpenFeedback}
          className="w-full p-4 bg-white hover:bg-sky-50/50 rounded-2xl border border-sky-100 shadow-xs flex items-center justify-between transition-colors text-left cursor-pointer"
        >
          <div>
            <span className="font-bold text-slate-800 block">Hospital Feedback & Audit Inquiries</span>
            <span className="text-[11px] text-slate-500">Submit transparency feedback or verify hospital MR number disbursements</span>
          </div>
          <Heart className="w-4 h-4 text-rose-500" />
        </button>

        <button
          id="profile-admin-btn"
          onClick={onSwitchToAdmin}
          className="w-full p-4 bg-white hover:bg-amber-50/50 rounded-2xl border border-amber-200 shadow-xs flex items-center justify-between transition-colors text-left cursor-pointer"
        >
          <div>
            <span className="font-bold text-amber-900 block">Hospital KYC Admin Desk</span>
            <span className="text-[11px] text-slate-500">Doctor verification queue, master ledger, and disbursements</span>
          </div>
          <ShieldCheck className="w-4 h-4 text-amber-600" />
        </button>
      </div>

      {/* Tax Ordinance Notice */}
      <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-[11px] text-slate-600 leading-relaxed">
        <strong className="text-slate-800">Income Tax Ordinance 2001 (Pakistan):</strong> All contributions are 100% tax deductible under Clause 61, Part I of Second Schedule. Retain your digital certificates for annual FBR tax filing.
      </div>

    </div>
  );
};

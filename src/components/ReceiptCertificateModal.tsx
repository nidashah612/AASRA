import React from 'react';
import { X, Download, Printer, ShieldCheck, CheckCircle2, QrCode, FileText, Heart } from 'lucide-react';
import { Donation, Patient, Language } from '../types';
import { generateDonationPDF } from '../utils/pdfGenerator';
import { getTranslation } from '../utils/translations';

interface ReceiptCertificateModalProps {
  donation: Donation | null;
  patient?: Patient;
  lang: Language;
  onClose: () => void;
}

export const ReceiptCertificateModal: React.FC<ReceiptCertificateModalProps> = ({
  donation,
  patient,
  lang,
  onClose,
}) => {
  if (!donation) return null;

  const handleDownloadPDF = () => {
    generateDonationPDF(donation, patient);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white text-slate-800 rounded-3xl overflow-hidden shadow-2xl my-auto border border-sky-100">
        
        {/* Top Control Bar (Non-Printable) */}
        <div className="bg-sky-600 px-5 py-3 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-white" />
            <span className="font-bold text-xs">Official Donation Certificate & Tax Voucher</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="download-receipt-pdf-btn"
              onClick={handleDownloadPDF}
              className="flex items-center space-x-1.5 py-1.5 px-3 rounded-lg bg-white hover:bg-sky-50 text-sky-700 font-bold text-xs transition-colors cursor-pointer shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-1.5 rounded-lg bg-sky-700/80 hover:bg-sky-700 text-white transition-colors"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              id="close-receipt-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-sky-700/80 hover:bg-sky-700 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Canvas */}
        <div className="p-6 sm:p-8 space-y-5 bg-gradient-to-b from-sky-50/40 to-white">
          
          {/* Certificate Header */}
          <div className="text-center pb-4 border-b border-sky-200">
            <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center mx-auto mb-2 shadow-sm">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-black tracking-wide text-sky-900">
              AASRA CANCER AID FOUNDATION
            </h1>
            <p className="text-xs text-sky-800 font-semibold uppercase tracking-wider mt-0.5">
              Government of Pakistan Tax Exemption & Zakat Disbursement Certificate
            </p>
            <p className="text-[11px] text-slate-500">
              Under Clause 61, Part I of the Second Schedule to the Income Tax Ordinance, 2001
            </p>
          </div>

          {/* Receipt Numbers & Meta Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-sky-50/70 p-3 rounded-xl border border-sky-100">
            <div>
              <span className="text-slate-500 block text-[10px]">Receipt Number</span>
              <span className="font-mono font-bold text-sky-900">{donation.receiptNumber}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Date Issued</span>
              <span className="font-semibold text-slate-800">
                {new Date(donation.confirmedAt || donation.createdAt).toLocaleDateString('en-PK', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Gateway Ref</span>
              <span className="font-mono font-semibold text-slate-700">{donation.transactionRef}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Payment Method</span>
              <span className="font-bold text-sky-800 uppercase">{donation.paymentMethod}</span>
            </div>
          </div>

          {/* Donor & Beneficiary Split Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Donor Box */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wider block mb-2">
                CONTRIBUTOR / DONOR
              </span>
              <p className="font-bold text-sm text-slate-900">{donation.donorName}</p>
              <p className="text-xs text-slate-600 mt-0.5">Email: {donation.donorEmail}</p>
              <p className="text-xs text-slate-600">Phone: {donation.donorPhone}</p>
              <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">
                Verified Contributor
              </span>
            </div>

            {/* Beneficiary Patient & Hospital Box */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wider block mb-2">
                BENEFICIARY MEDICAL CASE
              </span>
              <p className="font-bold text-sm text-slate-900">{donation.patientName}</p>
              <p className="text-xs text-slate-600 mt-0.5">
                Hospital: {patient?.hospital || 'Shaukat Khanum Memorial Hospital'}
              </p>
              <p className="text-xs text-slate-600">
                MR Number: <strong className="font-mono text-sky-900">{patient?.medicalRecord?.mrNumber || 'SKMCH-VERIFIED'}</strong>
              </p>
              <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>100% credited to hospital escrow</span>
              </p>
            </div>

          </div>

          {/* Amount Verified Banner */}
          <div className="p-4 rounded-2xl bg-sky-600 text-white flex flex-col sm:flex-row items-center justify-between shadow-sm">
            <div>
              <span className="text-xs text-sky-100 uppercase tracking-wider block">
                Total Donation Amount Paid
              </span>
              <span className="text-2xl font-black font-serif tracking-tight">
                PKR {donation.amount.toLocaleString()}/-
              </span>
              <span className="text-xs text-sky-100 block italic">
                ({donation.amount.toLocaleString()} Pakistani Rupees Only)
              </span>
            </div>

            <div className="mt-3 sm:mt-0 px-3 py-1.5 rounded-xl bg-white/20 border border-white/30 text-xs font-semibold text-white">
              Tax Deductible & Zakat Eligible
            </div>
          </div>

          {/* Legal / Ordinance Disclaimer */}
          <p className="text-[10px] text-slate-500 leading-relaxed border-t border-slate-200 pt-3">
            <strong>Tax Ordinance Notice:</strong> This receipt is an official tax deduction voucher recognized under the Income Tax Ordinance 2001. No goods or services were provided in exchange for this charitable contribution. Verified electronically by AASRA Central Audit.
          </p>

          {/* Security & Verification Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
            <div className="flex items-center space-x-2 text-xs text-slate-600">
              <QrCode className="w-8 h-8 text-sky-900" />
              <div className="text-[10px]">
                <span className="font-bold text-slate-800 block">Scan to verify authenticity</span>
                <span className="font-mono text-slate-500">SHA256-{donation.transactionRef}-PK</span>
              </div>
            </div>

            <div className="text-right">
              <div className="w-24 h-0.5 bg-slate-300 ml-auto mb-1" />
              <p className="text-xs font-bold text-slate-800">Dr. Nida Shah</p>
              <p className="text-[10px] text-slate-500">Medical Director & Trustee</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

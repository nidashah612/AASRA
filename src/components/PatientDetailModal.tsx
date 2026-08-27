import React from 'react';
import { X, ShieldCheck, Heart, Share2, MessageCircle, Building2, User, Activity, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Patient, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface PatientDetailModalProps {
  patient: Patient | null;
  lang: Language;
  onClose: () => void;
  onDonate: (patient: Patient) => void;
  onChat: (patient: Patient) => void;
  onViewHospital?: (hospitalName: string) => void;
}

export const PatientDetailModal: React.FC<PatientDetailModalProps> = ({
  patient,
  lang,
  onClose,
  onDonate,
  onChat,
  onViewHospital,
}) => {
  if (!patient) return null;

  const isUrdu = lang === 'ur';
  const progressPercent = Math.min(100, Math.round((patient.raisedAmount / patient.targetAmount) * 100));
  const remaining = Math.max(0, patient.targetAmount - patient.raisedAmount);

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `🎗️ Urgent Cancer Treatment Appeal: Please support ${patient.name} (${patient.age} yrs), under treatment at ${patient.hospital} for ${patient.illness}. Target: PKR ${patient.targetAmount.toLocaleString()}. 100% direct hospital fund disbursement. View & Donate: https://aasra.cancer-aid.pk/patient/${patient.id}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white border border-sky-100 rounded-3xl overflow-hidden shadow-2xl text-slate-800 my-auto">
        
        {/* Modal Header Bar */}
        <div className="relative bg-gradient-to-r from-sky-600 via-sky-500 to-sky-600 p-5 sm:p-6 text-white flex flex-col justify-between">
          <div className="flex justify-between items-center z-10 mb-4">
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-white" />
              <span>{getTranslation(lang, 'verifiedHospital')}</span>
            </div>
            
            <button
              id="close-patient-modal-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-end gap-4 z-10">
            <img
              src={patient.photoUrl}
              alt={patient.name}
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-lg"
            />
            <div>
              <h2 className="text-xl font-bold text-white font-serif">
                {isUrdu ? patient.nameUrdu : patient.name}
              </h2>
              <p className="text-xs text-sky-100 font-medium mt-0.5">
                {patient.age} yrs • {patient.gender} • {isUrdu ? patient.illnessUrdu : patient.illness}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          
          {/* Financial Progress Bar Box */}
          <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-100">
            <div className="flex justify-between items-baseline mb-2">
              <div>
                <span className="text-xs text-slate-500 block">{getTranslation(lang, 'totalDonated')}</span>
                <span className="text-lg font-bold text-sky-700">PKR {patient.raisedAmount.toLocaleString()}</span>
                <span className="text-xs text-slate-400"> / PKR {patient.targetAmount.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-sky-700">{progressPercent}% Funded</span>
                <span className="text-xs text-slate-500 block">{patient.donorCount} {getTranslation(lang, 'donors')}</span>
              </div>
            </div>

            <div className="w-full bg-sky-200/60 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-sky-400 to-sky-600 h-full rounded-full transition-all"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-xs text-sky-800 mt-2 font-semibold">
              PKR {remaining.toLocaleString()} needed within {patient.deadlineDays} days to secure upcoming chemotherapy cycle.
            </p>
          </div>

          {/* Hospital & Verified Doctor Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                <Building2 className="w-4 h-4 text-sky-600" />
                <span>{getTranslation(lang, 'hospitalRecord')}</span>
              </h4>

              <button
                id="patient-detail-hospital-btn"
                type="button"
                onClick={() => {
                  if (onViewHospital) onViewHospital(patient.medicalRecord.hospitalName);
                }}
                className="py-1 px-2.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 text-[11px] font-semibold flex items-center space-x-1 transition-colors cursor-pointer"
              >
                <Building2 className="w-3.5 h-3.5 text-sky-600" />
                <span>Hospital & Escrow Details</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block font-medium">Hospital Facility</span>
                <span className="font-semibold text-slate-800">{patient.medicalRecord.hospitalName}</span>
                <span className="text-[11px] text-slate-500 block mt-0.5">{patient.medicalRecord.city}, Pakistan</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block font-medium">{getTranslation(lang, 'mrNo')}</span>
                <span className="font-mono font-bold text-sky-700">{patient.medicalRecord.mrNumber}</span>
                <span className="text-[10px] text-emerald-600 flex items-center space-x-1 mt-0.5 font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Hospital Database Verified</span>
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block font-medium">{getTranslation(lang, 'oncologist')}</span>
                <span className="font-semibold text-slate-800">{patient.medicalRecord.treatingOncologist}</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block font-medium">{getTranslation(lang, 'chemoProgress')}</span>
                <span className="font-semibold text-sky-700">
                  Cycle {patient.medicalRecord.cyclesCompleted} of {patient.medicalRecord.totalCyclesNeeded} Completed
                </span>
              </div>
            </div>
          </div>

          {/* Full Patient Narrative / Story */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              {getTranslation(lang, 'storyHeadline')}
            </h4>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
              <p>{patient.story}</p>
              {patient.storyUrdu && (
                <p className="pt-2 border-t border-slate-200 text-slate-600 text-right font-serif">
                  {patient.storyUrdu}
                </p>
              )}
            </div>
          </div>

          {/* Direct WhatsApp Share & Message CTA */}
          <div className="flex gap-2">
            <button
              id="patient-detail-whatsapp-btn"
              onClick={handleShareWhatsApp}
              className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-emerald-600" />
              <span>{getTranslation(lang, 'shareWhatsApp')}</span>
            </button>

            <button
              id="patient-detail-chat-btn"
              onClick={() => onChat(patient)}
              className="flex-1 py-2.5 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-sky-600" />
              <span>{getTranslation(lang, 'sendMessage')}</span>
            </button>
          </div>

        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="p-4 sm:p-5 bg-white border-t border-sky-100 flex items-center gap-3">
          <button
            id="patient-modal-donate-btn"
            onClick={() => onDonate(patient)}
            className="flex-1 py-3 px-6 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm sm:text-base flex items-center justify-center space-x-2 shadow-md shadow-sky-600/20 transition-all transform active:scale-98 cursor-pointer"
          >
            <Heart className="w-5 h-5 fill-white" />
            <span>{getTranslation(lang, 'donateNow')} (JazzCash / EasyPaisa / Card)</span>
          </button>
        </div>

      </div>
    </div>
  );
};


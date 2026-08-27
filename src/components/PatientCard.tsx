import React from 'react';
import { ShieldCheck, Heart, Clock, Share2, MessageCircle, Eye, Building2 } from 'lucide-react';
import { Patient, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface PatientCardProps {
  patient: Patient;
  lang: Language;
  onDonate: (patient: Patient) => void;
  onSelect: (patient: Patient) => void;
  onChat: (patient: Patient) => void;
  onViewHospital?: (hospitalName: string) => void;
}

export const PatientCard: React.FC<PatientCardProps> = ({
  patient,
  lang,
  onDonate,
  onSelect,
  onChat,
  onViewHospital,
}) => {
  const isUrdu = lang === 'ur';
  const progressPercent = Math.min(100, Math.round((patient.raisedAmount / patient.targetAmount) * 100));

  const handleShareWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = encodeURIComponent(
      `🎗️ AASRA Cancer Aid Appeal: Please help ${patient.name} (${patient.age} yrs), diagnosed with ${patient.illness} at ${patient.hospital}. Target: PKR ${patient.targetAmount.toLocaleString()}. 100% direct hospital disbursement via JazzCash/Easypaisa. Donate & View Case: https://aasra.cancer-aid.pk/patient/${patient.id}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div
      id={`patient-card-${patient.id}`}
      onClick={() => onSelect(patient)}
      className="group bg-white rounded-2xl p-4 border border-slate-200 hover:border-blue-300 transition-all duration-200 shadow-xs cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Top Header: Hospital Badge & Urgency */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onViewHospital) onViewHospital(patient.hospital);
            }}
            className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-700 text-[11px] font-medium truncate max-w-[220px] transition-colors cursor-pointer"
            title="Click to view verified Hospital Escrow & Oncology Desk Details"
          >
            <Building2 className="w-3 h-3 text-blue-600 shrink-0" />
            <span className="truncate">{patient.hospitalCity} • {patient.hospital.split(',')[0]}</span>
          </button>

          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-wider">
            {patient.urgency}
          </span>
        </div>

        {/* Patient Info Row */}
        <div className="flex gap-3 items-start">
          <div className="relative shrink-0">
            <img
              src={patient.photoUrl}
              alt={patient.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-xl object-cover border border-slate-200 group-hover:border-blue-400 transition-colors"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                {isUrdu ? patient.nameUrdu : patient.name}
              </h4>
              <span className="text-[11px] text-slate-500">{patient.age}y • {patient.gender}</span>
            </div>

            <p className="text-xs text-blue-700 font-medium truncate mt-0.5">
              {isUrdu ? patient.illnessUrdu : patient.illness}
            </p>

            <p className="text-[11px] text-slate-600 line-clamp-2 mt-1 leading-relaxed">
              {isUrdu ? patient.storyUrdu : patient.story}
            </p>
          </div>
        </div>

        {/* Progress Bar & Financials */}
        <div className="mt-3 pt-2.5 border-t border-slate-100">
          <div className="flex justify-between items-baseline text-xs mb-1">
            <span className="text-slate-600 font-medium">
              <strong className="text-slate-900 font-bold">PKR {patient.raisedAmount.toLocaleString()}</strong> <span className="text-[10px] text-slate-400 font-normal">/ {patient.targetAmount.toLocaleString()}</span>
            </span>
            <span className="text-xs font-bold text-blue-700">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200/60">
            <div
              className="bg-blue-600 h-full rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1.5">
            <span className="flex items-center space-x-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{patient.deadlineDays} {getTranslation(lang, 'daysLeft')}</span>
            </span>
            <span>{patient.donorCount} {getTranslation(lang, 'donors')}</span>
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-2">
        <button
          id={`card-donate-btn-${patient.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onDonate(patient);
          }}
          className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5 fill-white" />
          <span>{getTranslation(lang, 'donateNow')}</span>
        </button>

        <button
          id={`card-msg-btn-${patient.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onChat(patient);
          }}
          className="p-2 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-colors cursor-pointer"
          title="Send prayer or message"
        >
          <MessageCircle className="w-4 h-4 text-blue-600" />
        </button>

        <button
          id={`card-share-btn-${patient.id}`}
          onClick={handleShareWhatsApp}
          className="p-2 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-200 transition-colors cursor-pointer"
          title="Share case on WhatsApp"
        >
          <Share2 className="w-4 h-4 text-blue-600" />
        </button>
      </div>

    </div>
  );
};

import React from 'react';
import { Clock, AlertCircle, ShieldCheck, Heart, ArrowRight, Building2 } from 'lucide-react';
import { Patient, Language } from '../types';
import { getTranslation } from '../utils/translations';

interface UrgentHeroBannerProps {
  patient: Patient;
  lang: Language;
  onDonateClick: (patient: Patient) => void;
  onViewDetails: (patient: Patient) => void;
  onViewHospital?: (hospitalName: string) => void;
}

export const UrgentHeroBanner: React.FC<UrgentHeroBannerProps> = ({
  patient,
  lang,
  onDonateClick,
  onViewDetails,
  onViewHospital,
}) => {
  const isUrdu = lang === 'ur';
  const progressPercent = Math.min(100, Math.round((patient.raisedAmount / patient.targetAmount) * 100));
  const remainingPKR = Math.max(0, patient.targetAmount - patient.raisedAmount);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white border border-sky-100 p-4 sm:p-5 text-slate-800 shadow-sm">
      
      {/* Top Banner Tag */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
          <AlertCircle className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
          <span>{getTranslation(lang, 'featuredAppeal')}</span>
        </div>

        <div className="flex items-center space-x-1 text-xs text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
          <Clock className="w-3.5 h-3.5 text-rose-600" />
          <span className="font-semibold">{patient.deadlineDays} {getTranslation(lang, 'daysLeft')}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        
        {/* Patient Photo Thumbnail */}
        <div className="relative shrink-0">
          <img
            src={patient.photoUrl}
            alt={patient.name}
            referrerPolicy="no-referrer"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-sky-200 shadow-sm"
          />
          <div className="absolute -bottom-1.5 -right-1.5 bg-sky-600 text-white p-1 rounded-full border-2 border-white shadow-xs" title="Verified Hospital Case">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Story Snippet & Hospital Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-base sm:text-lg text-slate-900 truncate">
              {isUrdu ? patient.nameUrdu : patient.name}
            </h3>
            <span className="text-xs text-slate-500">({patient.age} yrs, {patient.gender})</span>
          </div>

          <div className="flex items-center space-x-2 mt-0.5 flex-wrap gap-y-1">
            <p className="text-xs font-semibold text-sky-700">
              {isUrdu ? patient.illnessUrdu : patient.illness}
            </p>
            <span className="text-slate-300">•</span>
            <button
              type="button"
              onClick={() => {
                if (onViewHospital) onViewHospital(patient.hospital);
              }}
              className="text-xs font-medium text-sky-600 hover:text-sky-800 hover:underline flex items-center space-x-1 cursor-pointer"
              title="Click to view hospital profile & escrow"
            >
              <Building2 className="w-3 h-3" />
              <span>{patient.hospital}</span>
            </button>
          </div>

          <p className="text-xs text-slate-600 line-clamp-2 mt-1.5 leading-relaxed">
            {isUrdu ? patient.storyUrdu : patient.story}
          </p>
        </div>
      </div>

      {/* Financial Goal & Progress Bar */}
      <div className="mt-4 pt-3 border-t border-slate-100">
        <div className="flex justify-between items-baseline text-xs mb-1.5">
          <span className="text-slate-600">
            <strong className="text-sky-700 font-bold text-sm">PKR {patient.raisedAmount.toLocaleString()}</strong> {getTranslation(lang, 'raisedOf')} PKR {patient.targetAmount.toLocaleString()}
          </span>
          <span className="font-bold text-sky-800 text-xs">
            {progressPercent}% • {patient.donorCount} {getTranslation(lang, 'donors')}
          </span>
        </div>

        {/* Progress Tracker */}
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="bg-gradient-to-r from-sky-500 to-sky-600 h-full rounded-full transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex justify-between items-center mt-1.5 text-[11px] text-slate-500">
          <span>MR: <strong className="font-mono text-slate-700">{patient.medicalRecord.mrNumber}</strong></span>
          <span className="text-rose-600 font-semibold">PKR {remainingPKR.toLocaleString()} remaining for Chemo Cycle</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-3.5 flex flex-col sm:flex-row gap-2">
        <button
          id={`urgent-donate-btn-${patient.id}`}
          onClick={() => onDonateClick(patient)}
          className="flex-1 py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-sm shadow-sky-500/20 transition-all transform active:scale-98 cursor-pointer"
        >
          <Heart className="w-4 h-4 fill-white" />
          <span>{getTranslation(lang, 'donateNow')} (JazzCash • EasyPaisa • Card)</span>
        </button>

        <button
          id={`urgent-view-btn-${patient.id}`}
          onClick={() => onViewDetails(patient)}
          className="py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 font-semibold text-xs border border-slate-200 hover:border-sky-200 flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
        >
          <span>{isUrdu ? 'مکمل رپورٹ اور کیس تفصیلات' : 'View Medical Case & Reports'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};

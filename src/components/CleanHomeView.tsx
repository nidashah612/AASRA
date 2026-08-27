import React from 'react';
import { ShieldCheck, ArrowRight, Building2, Heart } from 'lucide-react';
import { Patient, Language } from '../types';

interface CleanHomeViewProps {
  featuredPatient?: Patient;
  patients: Patient[];
  lang: Language;
  onExplorePatients: () => void;
  onSelectPatient: (patient: Patient) => void;
  onDonatePatient: (patient: Patient) => void;
  onOpenHospitalsTab: () => void;
}

export const CleanHomeView: React.FC<CleanHomeViewProps> = ({
  featuredPatient,
  patients,
  lang,
  onExplorePatients,
  onSelectPatient,
  onDonatePatient,
  onOpenHospitalsTab,
}) => {
  const isUrdu = lang === 'ur';

  // Use the primary verified patient for gentle context
  const patient = featuredPatient || patients[0];
  const progressPercent = patient ? Math.min(100, Math.round((patient.raisedAmount / patient.targetAmount) * 100)) : 0;

  return (
    <div className={`min-h-full flex flex-col justify-between p-6 sm:p-8 space-y-8 max-w-xl mx-auto bg-white ${isUrdu ? 'text-right' : 'text-left'}`}>
      
      {/* 1. HEADLINE + SHORT SUPPORTING LINE (App's Purpose) */}
      <div className="space-y-4 pt-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
          <span>{isUrdu ? 'براہِ راست کینسر علاج فنڈ' : 'Direct Cancer Care Support'}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 leading-tight">
          {isUrdu ? (
            'حقیقی امید، حقیقی زندگی۔ آپ کا عطیہ کسی کی جان بچا سکتا ہے۔'
          ) : (
            'Real patients. Real hope. Your donation matters.'
          )}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          {isUrdu ? (
            'ہم آپ کو پاکستان کے کینسر ہسپتالوں میں زیرِ علاج مستحق مریضوں سے براہِ راست جوڑتے ہیں۔'
          ) : (
            'We connect you directly with verified cancer patients undergoing chemotherapy and surgery across Pakistan.'
          )}
        </p>

        {/* 2. ONE PRIMARY ACTION BUTTON */}
        <div className="pt-2">
          <button
            id="home-primary-action-btn"
            onClick={onExplorePatients}
            className="w-full sm:w-auto py-3.5 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm sm:text-base flex items-center justify-center space-x-2.5 shadow-xs transition-colors cursor-pointer"
          >
            <span>{isUrdu ? 'مریضوں کی فہرست دیکھیں' : 'See Patients'}</span>
            <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* REASSURING CONTEXT: Single Spotlight Case */}
      {patient && (
        <div className="bg-slate-50/80 rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              {isUrdu ? 'حالیہ تصدیق شدہ کیس' : 'Featured Verified Case'}
            </span>
            <button
              onClick={onOpenHospitalsTab}
              className="text-blue-600 hover:text-blue-800 font-medium hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{patient.hospital.split('(')[0].trim()}</span>
            </button>
          </div>

          <div
            onClick={() => onSelectPatient(patient)}
            className="flex items-center space-x-3.5 cursor-pointer group"
          >
            <img
              src={patient.photoUrl}
              alt={patient.name}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                  {isUrdu ? patient.nameUrdu : patient.name}
                </h3>
                <span className="text-xs text-slate-500 font-normal">({patient.age} yrs)</span>
              </div>
              <p className="text-xs text-slate-600 font-medium truncate">
                {isUrdu ? patient.illnessUrdu : patient.illness}
              </p>
              <p className="text-xs text-slate-500 line-clamp-1 font-normal">
                {isUrdu ? patient.storyUrdu : patient.story}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between text-xs text-slate-600">
              <span>
                <strong className="font-semibold text-slate-900">PKR {patient.raisedAmount.toLocaleString()}</strong> of PKR {patient.targetAmount.toLocaleString()}
              </span>
              <span className="font-semibold text-blue-600">{progressPercent}% funded</span>
            </div>
            
            <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. TRUST ELEMENT (One Line Only) */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="font-medium text-slate-700">
            {isUrdu ? '100% تصدیق شدہ مریض اور براہِ راست ہسپتال اکاؤنٹس' : '100% verified patients • Direct hospital trust escrow'}
          </span>
        </div>

        <button
          onClick={onOpenHospitalsTab}
          className="text-blue-600 hover:text-blue-800 font-medium text-xs hidden sm:inline-block cursor-pointer"
        >
          {isUrdu ? 'ہسپتال نیٹ ورک →' : 'View Hospitals →'}
        </button>
      </div>

    </div>
  );
};

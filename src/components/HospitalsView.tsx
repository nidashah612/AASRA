import React, { useState } from 'react';
import { 
  Building2, MapPin, Phone, Mail, ShieldCheck, CheckCircle2, 
  Search, Copy, Check, Heart, ArrowRight, UserCheck, Landmark
} from 'lucide-react';
import { HOSPITALS_DATA, HospitalInfo } from './HospitalDetailModal';
import { Patient, Language } from '../types';

interface HospitalsViewProps {
  patients: Patient[];
  lang: Language;
  onSelectPatient: (patient: Patient) => void;
  onDonateToPatient: (patient: Patient) => void;
}

export const HospitalsView: React.FC<HospitalsViewProps> = ({
  patients,
  lang,
  onSelectPatient,
  onDonateToPatient,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [copiedIban, setCopiedIban] = useState<string | null>(null);
  const [expandedHospitalId, setExpandedHospitalId] = useState<string | null>(null);

  const isUrdu = lang === 'ur';

  const cities = ['all', 'Lahore & Peshawar', 'Karachi', 'Islamabad'];

  const filteredHospitals = HOSPITALS_DATA.filter((hospital) => {
    const matchesSearch = 
      hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.accreditation.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = selectedCity === 'all' || hospital.city.toLowerCase().includes(selectedCity.toLowerCase());

    return matchesSearch && matchesCity;
  });

  const handleCopyIban = (iban: string) => {
    navigator.clipboard.writeText(iban);
    setCopiedIban(iban);
    setTimeout(() => setCopiedIban(null), 2500);
  };

  return (
    <div className={`p-4 sm:p-6 space-y-6 max-w-4xl mx-auto ${isUrdu ? 'text-right' : 'text-left'}`}>
      
      {/* Header Banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>{isUrdu ? 'منظور شدہ ہسپتال نیٹ ورک' : 'Verified Partner Hospital Escrows'}</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
          {isUrdu ? 'پارٹنر کینسر ہسپتال اور بینک اکاؤنٹس' : 'Partner Hospitals & Direct Escrow'}
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          {isUrdu
            ? 'تمام فنڈز براہ راست پاکستان کے تسلیم شدہ ہسپتالوں کے نامزد ٹرسٹ اکاؤنٹس میں کیموتھراپی اور سرجری کے لیے منتقل کیے جاتے ہیں۔'
            : 'Donations are transferred directly to verified hospital trust escrow accounts for patient chemotherapy, surgery, and radiation therapies.'}
        </p>
      </div>

      {/* Search & City Filter */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isUrdu ? 'ہسپتال یا شہر تلاش کریں...' : 'Search partner hospitals by name or city...'}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCity === city
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {city === 'all' ? (isUrdu ? 'تمام شہر' : 'All Cities') : city}
            </button>
          ))}
        </div>
      </div>

      {/* Hospitals List */}
      <div className="space-y-4">
        {filteredHospitals.map((hospital) => {
          // Find active patients admitted in this hospital
          const hospitalPatients = patients.filter((p) => 
            p.hospital.toLowerCase().includes(hospital.name.toLowerCase()) ||
            hospital.name.toLowerCase().includes(p.hospital.toLowerCase()) ||
            (hospital.id === 'skmch' && p.hospital.includes('Shaukat Khanum')) ||
            (hospital.id === 'ihhn' && p.hospital.includes('Indus')) ||
            (hospital.id === 'akuh' && p.hospital.includes('Aga Khan'))
          );

          const isExpanded = expandedHospitalId === hospital.id;

          return (
            <div
              key={hospital.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-blue-200 transition-all"
            >
              {/* Main Card Summary */}
              <div className="p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-base shrink-0 border border-blue-100">
                      <Building2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-slate-900">
                        {isUrdu ? hospital.nameUrdu : hospital.name}
                      </h3>
                      <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{hospital.city}</span>
                        </span>
                        <span>•</span>
                        <span className="text-blue-700 font-medium">{hospital.accreditation.split('•')[0]}</span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center space-x-1 self-start px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>{hospitalPatients.length} Active Cases</span>
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {isUrdu ? hospital.descriptionUrdu : hospital.description}
                </p>

                {/* Direct Escrow Bank Details Strip */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 flex items-center space-x-1.5">
                      <Landmark className="w-3.5 h-3.5 text-blue-600" />
                      <span>{hospital.escrowBank.bankName}</span>
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">{hospital.escrowBank.ntnNumber}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/60">
                    <div className="text-xs text-slate-600 truncate font-mono">
                      <span className="text-slate-400 font-sans mr-1">IBAN:</span>
                      <strong className="text-slate-900">{hospital.escrowBank.iban}</strong>
                    </div>

                    <button
                      onClick={() => handleCopyIban(hospital.escrowBank.iban)}
                      className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 flex items-center space-x-1 transition-colors cursor-pointer shrink-0"
                      title="Copy IBAN"
                    >
                      {copiedIban === hospital.escrowBank.iban ? (
                        <>
                          <Check className="w-3 h-3 text-blue-600" />
                          <span className="text-blue-700 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-slate-500" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Hospital Action Strip */}
                <div className="pt-2 flex items-center justify-between text-xs">
                  <div className="text-slate-500 text-[11px]">
                    <span className="font-medium text-slate-700">{hospital.onDutyHead}</span>
                  </div>

                  <button
                    onClick={() => setExpandedHospitalId(isExpanded ? null : hospital.id)}
                    className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
                  >
                    {isExpanded 
                      ? (isUrdu ? 'مریض چھپائیں ↑' : 'Hide Admitted Patients ↑') 
                      : (isUrdu ? `زیرِ علاج مریض دیکھیں (${hospitalPatients.length}) ↓` : `View Admitted Patients (${hospitalPatients.length}) ↓`)}
                  </button>
                </div>
              </div>

              {/* Admitted Patients Dropdown */}
              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    {isUrdu ? 'اس ہسپتال میں زیرِ علاج تصدیق شدہ مریض' : 'Verified Patients Undergoing Treatment Here'}
                  </h4>

                  {hospitalPatients.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-2">
                      {isUrdu ? 'فی الوقت کوئی نیا مریض رجسٹرڈ نہیں ہے۔' : 'No active patient campaigns currently listed for this hospital.'}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {hospitalPatients.map((patient) => {
                        const progressPercent = Math.min(100, Math.round((patient.raisedAmount / patient.targetAmount) * 100));
                        return (
                          <div
                            key={patient.id}
                            className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2 hover:border-blue-300 transition-colors"
                          >
                            <div className="flex items-center space-x-2.5">
                              <img
                                src={patient.photoUrl}
                                alt={patient.name}
                                referrerPolicy="no-referrer"
                                className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <h5 className="font-bold text-xs text-slate-900 truncate">
                                  {isUrdu ? patient.nameUrdu : patient.name}
                                </h5>
                                <p className="text-[11px] text-slate-500 truncate">{patient.illness}</p>
                              </div>
                            </div>

                            {/* Mini Progress */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[10px] text-slate-500">
                                <span>PKR {patient.raisedAmount.toLocaleString()}</span>
                                <span className="font-semibold text-blue-700">{progressPercent}%</span>
                              </div>
                              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                                <div className="bg-blue-600 h-full rounded-full" style={{ width: `${progressPercent}%` }} />
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[11px]">
                              <button
                                onClick={() => onSelectPatient(patient)}
                                className="text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
                              >
                                View Case
                              </button>
                              <button
                                onClick={() => onDonateToPatient(patient)}
                                className="px-2 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium cursor-pointer"
                              >
                                Donate
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};

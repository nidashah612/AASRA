import React, { useState } from 'react';
import { 
  X, Building2, MapPin, Phone, Mail, ShieldCheck, CheckCircle2, 
  ExternalLink, Heart, Users, FileText, Landmark, Award, Activity, Search
} from 'lucide-react';
import { Patient, Language } from '../types';
import { getTranslation } from '../utils/translations';

export interface HospitalInfo {
  id: string;
  name: string;
  nameUrdu: string;
  city: string;
  address: string;
  accreditation: string;
  established: string;
  onDutyHead: string;
  deskPhone: string;
  email: string;
  escrowBank: {
    bankName: string;
    accountTitle: string;
    iban: string;
    ntnNumber: string;
    shariahAudit: string;
  };
  specialties: string[];
  bannerUrl: string;
  description: string;
  descriptionUrdu: string;
}

export const HOSPITALS_DATA: HospitalInfo[] = [
  {
    id: 'skmch',
    name: 'Shaukat Khanum Memorial Cancer Hospital & Research Centre',
    nameUrdu: 'شوکت خانم میموریل کینسر ہسپتال اینڈ ریسرچ سینٹر',
    city: 'Lahore & Peshawar',
    address: '7A Block R-3, Johar Town, Lahore, Punjab 54700',
    accreditation: 'JCI Accredited (USA) • PMDC Certified • ISO 9001',
    established: '1994',
    onDutyHead: 'Dr. Tariq Mahmood (Chief Medical Officer & Clinical Oncology)',
    deskPhone: '+92 (42) 3590-5000 / Ext 4110',
    email: 'oncology-escrow@shaukatkhanum.org.pk',
    escrowBank: {
      bankName: 'Habib Bank Limited (HBL) - Islamic Banking',
      accountTitle: 'AASRA AID - SKMCH Patient Escrow Trust',
      iban: 'PK44HABB0001092837482910',
      ntnNumber: '0710382-7 (FBR 100% Tax Deductible)',
      shariahAudit: 'Certified 100% Tamleek Compliant for Zakat Disbursals',
    },
    specialties: [
      'Pediatric & Adult Hematology-Oncology',
      'Bone Marrow Transplant (BMT)',
      'TrueBeam & CyberKnife Radiotherapy',
      'Molecular Genetic Sequencing & PET-CT',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80',
    description: 'Pakistan’s premier charitable tertiary cancer hospital providing comprehensive free and subsidised cancer treatment to over 75% of underprivileged patients across Punjab, KPK, and Balochistan.',
    descriptionUrdu: 'پاکستان کا سب سے بڑا فلاحی کینسر ہسپتال جو 75 فیصد سے زائد مستحق مریضوں کو جدید ترین اور مفت علاج فراہم کرتا ہے۔',
  },
  {
    id: 'ihhn',
    name: 'The Indus Hospital & Health Network (IHHN)',
    nameUrdu: 'دی انڈس ہسپتال اینڈ ہیلتھ نیٹ ورک',
    city: 'Karachi',
    address: 'Plot C-76, Sector 31/5, Korangi Crossing, Karachi, Sindh 74900',
    accreditation: '100% Free Health Network • CPSP Recognized • Shariah Certified',
    established: '2007',
    onDutyHead: 'Dr. Saba Qureshi (Consultant Medical Oncologist)',
    deskPhone: '+92 (21) 111-111-880 / Ext 205',
    email: 'zakat.patients@indushospital.org.pk',
    escrowBank: {
      bankName: 'Meezan Bank Limited - Korangi Branch',
      accountTitle: 'AASRA - Indus Oncology Relief Fund',
      iban: 'PK89MEZN0099238472910482',
      ntnNumber: '3024820-1 (FBR Clause 61 Exempt)',
      shariahAudit: 'Audited by Shariah Supervisory Committee for Direct Patient Zakat',
    },
    specialties: [
      'Pediatric Oncology & Daycare Chemotherapy',
      'Solid Tumor Surgical Resection',
      'Palliative & Pain Management Clinic',
      'Free Pharmacy & Targeted Immunotherapy',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    description: 'Dedicated to providing quality healthcare absolutely free of cost with dignity. IHHN oncology unit supports underprivileged children and adults battling complex malignancies without charging a single rupee.',
    descriptionUrdu: 'بغیر کسی معاوضے کے عزت اور احترام کے ساتھ کینسر کے مستحق مریضوں کا مکمل علاج کرنے والا ملک گیر نیٹ ورک۔',
  },
  {
    id: 'akuh',
    name: 'Aga Khan University Hospital (AKUH)',
    nameUrdu: 'آغا خان یونیورسٹی ہسپتال',
    city: 'Karachi',
    address: 'Stadium Road, P.O. Box 3500, Karachi, Sindh 74800',
    accreditation: 'Joint Commission International (JCI) Accredited • CAP Certified',
    established: '1985',
    onDutyHead: 'Dr. Munir Ahmed (Director of Oncology Care & Bone Marrow)',
    deskPhone: '+92 (21) 3486-4550 / Ext 12',
    email: 'patient-welfare@aku.edu',
    escrowBank: {
      bankName: 'Standard Chartered Bank (Pakistan) Ltd',
      accountTitle: 'AASRA Patient Welfare - AKUH Oncology Escrow',
      iban: 'PK12SCBL0000008892019483',
      ntnNumber: '0698241-9 (Approved Non-Profit Entity)',
      shariahAudit: 'Independently Audited Patient Welfare Escrow',
    },
    specialties: [
      'Stereotactic Radiosurgery (SRS/SBRT)',
      'Pediatric Bone Marrow Transplant',
      'Advanced Cancer Genetics & Histopathology',
      'Multidisciplinary Tumor Board Consultation',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    description: 'Internationally recognized academic medical centre offering cutting-edge oncology treatments, targeted therapies, and clinical trials for complex pediatric and adult cases.',
    descriptionUrdu: 'بین الاقوامی معیار کا حامل تعلیمی و طبی مرکز جو کینسر کے پیچیدہ کیسز کے لیے جدید ترین ریسرچ اور ٹریٹمنٹ پیش کرتا ہے۔',
  },
  {
    id: 'jpmc',
    name: 'JPMC CyberKnife & Stereotactic Radiosurgery Unit',
    nameUrdu: 'جناح ہسپتال سائبر نائف روبوٹک کینسر یونٹ',
    city: 'Karachi',
    address: 'Rafiqui Shaheed Road, JPMC Campus, Karachi, Sindh 75510',
    accreditation: 'Government of Sindh & Patients Aid Foundation (PAF)',
    established: '2012',
    onDutyHead: 'Prof. Dr. Tariq Mahmood (Head of CyberKnife & Radiology)',
    deskPhone: '+92 (21) 9920-1300 / Ext 244',
    email: 'cyberknife.registry@jpmc.edu.pk',
    escrowBank: {
      bankName: 'National Bank of Pakistan (NBP) - JPMC Branch',
      accountTitle: 'Patients Aid Foundation - AASRA Cancer Escrow',
      iban: 'PK90NBPA0028472910394821',
      ntnNumber: '1482910-3 (100% Tax Exempt Trust)',
      shariahAudit: 'Approved by Sindh Zakat Council & PAF Trustees',
    },
    specialties: [
      'Robotic CyberKnife Radiosurgery',
      'Non-Invasive Brain & Spine Tumor Ablation',
      'PET-CT & 3T MRI Molecular Diagnostics',
      '100% Free Robotic Surgery for Needy Patients',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    description: 'The world’s only centre offering completely free robotic CyberKnife cancer surgeries to patients from across 15 countries, funded through transparent philanthropic partnerships.',
    descriptionUrdu: 'دنیا کا واحد کینسر سینٹر جہاں روبوٹک سائبر نائف سرجری بغیر کسی لاگت کے 100 فیصد مفت کی جاتی ہے۔',
  },
  {
    id: 'shifa',
    name: 'Shifa International Hospital',
    nameUrdu: 'شفا انٹرنیشنل ہسپتال',
    city: 'Islamabad',
    address: 'Pitras Bukhari Road, Sector H-8/4, Islamabad 44000',
    accreditation: 'JCI Accredited • College of American Pathologists (CAP)',
    established: '1993',
    onDutyHead: 'Dr. Ayaz Mir (Head of Oncology & Stem Cell Therapy)',
    deskPhone: '+92 (51) 846-3000 / Ext 1500',
    email: 'shifa-welfare@shifa.com.pk',
    escrowBank: {
      bankName: 'Bank Alfalah Islamic - Islamabad Branch',
      accountTitle: 'AASRA - Shifa Cancer Relief Escrow',
      iban: 'PK33ALFH0091827364529182',
      ntnNumber: '0812930-4 (Approved FBR NGO)',
      shariahAudit: 'Certified Shariah Compliant Patient Support',
    },
    specialties: [
      'Comprehensive Breast Care Centre',
      'Autologous & Allogeneic Stem Cell Transplant',
      'Medical & Surgical Oncology',
      'Dedicated Pediatric Chemotherapy Unit',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80',
    description: 'Leading tertiary care institution in Islamabad offering specialized multi-disciplinary cancer treatment plans, robotic diagnostics, and structured financial support programs.',
    descriptionUrdu: 'وفاقی دارالحکومت کا نمایاں کینسر ہسپتال جہاں جدید آنکولوجی اور ٹرانسپلانٹ کی سہولیات میسر ہیں۔',
  },
  {
    id: 'nori',
    name: 'NORI Cancer Hospital (PAEC)',
    nameUrdu: 'نوری کینسر ہسپتال (اٹامک انرجی کمیشن)',
    city: 'Islamabad',
    address: 'Hanna Road, G-8/3, Islamabad, 44000',
    accreditation: 'Pakistan Atomic Energy Commission • IAEA Regional Flagship',
    established: '1983',
    onDutyHead: 'Dr. Humera Mahmood (Director & Chief Radiation Oncologist)',
    deskPhone: '+92 (51) 926-0611',
    email: 'nori.welfare@paec.gov.pk',
    escrowBank: {
      bankName: 'Askari Bank Limited - Islamic Banking',
      accountTitle: 'NORI Cancer Patients Welfare Association - AASRA',
      iban: 'PK55ASBK0019283746501928',
      ntnNumber: '2910384-5 (Federal Non-Profit Registry)',
      shariahAudit: 'Direct Government & Zakat Council Monitored',
    },
    specialties: [
      'Linear Accelerators & Cobalt-60 Radiotherapy',
      'Nuclear Medicine & Radioisotope Therapy',
      'Breast Cancer Early Detection Mammography Unit',
      'Low-Cost Chemotherapy Dispensary',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    description: 'Federal atomic energy cancer hospital handling thousands of cancer patients annually from northern Pakistan, Azad Kashmir, and Gilgit-Baltistan with subsidized radiotherapy and medical care.',
    descriptionUrdu: 'شمالی پاکستان، آزاد کشمیر اور گلگت کے مریضوں کے لیے سستی اور معیاری ریڈی ایشن اور کینسر ٹریٹمنٹ کا اہم ترین سرکاری ادارہ۔',
  }
];

interface HospitalDetailModalProps {
  hospitalNameOrId?: string | null;
  patients: Patient[];
  lang: Language;
  onClose: () => void;
  onSelectPatient: (patient: Patient) => void;
  onDonateToPatient: (patient: Patient) => void;
}

export const HospitalDetailModal: React.FC<HospitalDetailModalProps> = ({
  hospitalNameOrId,
  patients,
  lang,
  onClose,
  onSelectPatient,
  onDonateToPatient,
}) => {
  const isUrdu = lang === 'ur';

  // Find initial hospital or fallback to first
  const initialHospital = hospitalNameOrId
    ? HOSPITALS_DATA.find(
        h =>
          h.id.toLowerCase() === hospitalNameOrId.toLowerCase() ||
          h.name.toLowerCase().includes(hospitalNameOrId.toLowerCase()) ||
          hospitalNameOrId.toLowerCase().includes(h.name.toLowerCase()) ||
          h.city.toLowerCase().includes(hospitalNameOrId.toLowerCase())
      ) || HOSPITALS_DATA[0]
    : HOSPITALS_DATA[0];

  const [selectedHospital, setSelectedHospital] = useState<HospitalInfo>(initialHospital);
  const [searchCity, setSearchCity] = useState<string>('ALL');

  // Filter patients admitted at this hospital
  const admittedPatients = patients.filter(p => {
    const hospName = p.hospital.toLowerCase();
    const curHospName = selectedHospital.name.toLowerCase();
    const shortName = selectedHospital.id.toLowerCase();
    return (
      hospName.includes(curHospName) ||
      curHospName.includes(hospName.split(',')[0]) ||
      (shortName === 'skmch' && (hospName.includes('shaukat') || hospName.includes('skmch'))) ||
      (shortName === 'ihhn' && (hospName.includes('indus') || hospName.includes('ihhn'))) ||
      (shortName === 'akuh' && (hospName.includes('aga khan') || hospName.includes('akuh'))) ||
      (shortName === 'jpmc' && (hospName.includes('jpmc') || hospName.includes('cyberknife')))
    );
  });

  const filteredHospitals = searchCity === 'ALL' 
    ? HOSPITALS_DATA 
    : HOSPITALS_DATA.filter(h => h.city.toLowerCase().includes(searchCity.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-sky-100 rounded-3xl overflow-hidden shadow-2xl text-slate-800 my-auto flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-sky-700 p-5 sm:p-6 text-white shrink-0 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0 shadow-inner">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-bold font-serif">
                  {isUrdu ? 'تصدیق شدہ ہسپتال پارٹنر اور اسکرو تفصیلات' : 'Verified Hospital Network & Escrow Registry'}
                </h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500 text-white font-semibold">
                  100% Direct Disbursement
                </span>
              </div>
              <p className="text-xs text-sky-100 mt-0.5">
                {isUrdu 
                  ? 'آنکولوجی وارڈز، میڈیکل سپرنٹنڈنٹ اور بینک اکاؤنٹس کی شفاف معلومات'
                  : 'Clinical oncology desks, verified doctors, and direct hospital bank accounts.'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hospital Selector Carousel / Tabs */}
        <div className="bg-slate-50/80 px-4 sm:px-6 py-2.5 border-b border-sky-100 flex items-center gap-2 overflow-x-auto shrink-0">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0 pr-1 flex items-center gap-1">
            <Landmark className="w-3.5 h-3.5 text-sky-600" />
            <span>Hospitals:</span>
          </span>

          {HOSPITALS_DATA.map((hosp) => (
            <button
              key={hosp.id}
              onClick={() => setSelectedHospital(hosp)}
              className={`py-1.5 px-3 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedHospital.id === hosp.id
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-sky-300'
              }`}
            >
              {hosp.name.split(' ')[0]} {hosp.city.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-xs sm:text-sm">
          
          {/* Selected Hospital Hero Box */}
          <div className="p-5 bg-gradient-to-br from-sky-50 to-white rounded-3xl border border-sky-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-semibold mb-1.5">
                  <Award className="w-3.5 h-3.5 text-sky-600" />
                  <span>{selectedHospital.accreditation}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                  {isUrdu ? selectedHospital.nameUrdu : selectedHospital.name}
                </h3>
                <p className="text-xs text-slate-500 flex items-center space-x-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>{selectedHospital.address}</span>
                </p>
              </div>

              <div className="text-right shrink-0 bg-white px-3.5 py-2 rounded-2xl border border-sky-100 shadow-xs self-start">
                <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Active Admitted Cases</span>
                <span className="text-base font-bold text-sky-700">{admittedPatients.length} Verified Patients</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {isUrdu ? selectedHospital.descriptionUrdu : selectedHospital.description}
            </p>

            {/* Specialties Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedHospital.specialties.map((spec, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-white border border-sky-100 text-slate-700 text-[11px] font-medium flex items-center space-x-1">
                  <Activity className="w-3 h-3 text-sky-600" />
                  <span>{spec}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Escrow Bank & Medical Desk Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Direct Escrow Bank Details */}
            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="font-bold text-slate-800 flex items-center space-x-1.5 text-xs">
                  <Landmark className="w-4 h-4 text-sky-600" />
                  <span>Direct Hospital Escrow Bank Account</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>FBR Clause 61</span>
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Beneficiary Bank:</span>
                  <span className="font-semibold text-slate-800">{selectedHospital.escrowBank.bankName}</span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[11px]">Account Title:</span>
                  <span className="font-semibold text-slate-800">{selectedHospital.escrowBank.accountTitle}</span>
                </div>

                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px] text-sky-800">
                  <span className="text-slate-400 block text-[10px] font-sans">IBAN (International Bank Account Number):</span>
                  <strong>{selectedHospital.escrowBank.iban}</strong>
                </div>

                <div className="pt-1 text-[11px] text-slate-500 space-y-0.5">
                  <p><strong>NTN / Tax ID:</strong> {selectedHospital.escrowBank.ntnNumber}</p>
                  <p className="text-emerald-700 font-medium">✓ {selectedHospital.escrowBank.shariahAudit}</p>
                </div>
              </div>
            </div>

            {/* Verification & Oncology Desk */}
            <div className="p-4 sm:p-5 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="font-bold text-slate-800 flex items-center space-x-1.5 text-xs">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span>Hospital Oncology & MR Desk</span>
                </span>
                <span className="text-[10px] text-sky-600 font-semibold bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                  Verified Contact
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Head of Clinical Oncology:</span>
                  <span className="font-semibold text-slate-800">{selectedHospital.onDutyHead}</span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[11px]">Hospital MR & Inquiries Helpline:</span>
                  <span className="font-mono font-bold text-slate-800">{selectedHospital.deskPhone}</span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[11px]">Official Escrow Verification Email:</span>
                  <span className="font-medium text-sky-700">{selectedHospital.email}</span>
                </div>

                <div className="p-3 bg-sky-50/70 border border-sky-100 rounded-xl text-[11px] text-slate-600 leading-relaxed mt-2">
                  All funds donated through AASRA are directly deposited into this hospital account referenced with the patient’s Medical Record (MR) number.
                </div>
              </div>
            </div>

          </div>

          {/* Admitted Patients under this Hospital */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-800 flex items-center space-x-1.5 text-xs sm:text-sm">
                <Users className="w-4 h-4 text-sky-600" />
                <span>Verified Patients Admitted at {selectedHospital.name.split(' ')[0]}</span>
              </h4>
              <span className="text-xs text-slate-500 font-medium">
                {admittedPatients.length} Active Appeals
              </span>
            </div>

            {admittedPatients.length === 0 ? (
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
                No active public campaigns currently admitted at this specific facility. All previous cases have reached their chemotherapy targets!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {admittedPatients.map((pat) => {
                  const percent = Math.min(100, Math.round((pat.raisedAmount / pat.targetAmount) * 100));
                  return (
                    <div
                      key={pat.id}
                      className="p-3.5 bg-white rounded-2xl border border-sky-100 hover:border-sky-300 shadow-xs flex items-center justify-between gap-3 transition-all"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <img
                          src={pat.photoUrl}
                          alt={pat.name}
                          className="w-12 h-12 rounded-xl object-cover border border-sky-100 shrink-0"
                        />
                        <div className="min-w-0">
                          <h5 className="font-bold text-xs text-slate-800 truncate">
                            {isUrdu ? pat.nameUrdu : pat.name} ({pat.age}y)
                          </h5>
                          <p className="text-[11px] text-sky-700 truncate">{pat.illness}</p>
                          <p className="text-[10px] text-slate-400 font-mono">MR: {pat.medicalRecord.mrNumber}</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-[11px] font-bold text-sky-700">{percent}%</span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => {
                              onClose();
                              onSelectPatient(pat);
                            }}
                            className="py-1 px-2 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-700 text-[11px] font-medium border border-slate-200 transition-colors cursor-pointer"
                          >
                            View
                          </button>
                          <button
                            onClick={() => {
                              onClose();
                              onDonateToPatient(pat);
                            }}
                            className="py-1 px-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold transition-colors cursor-pointer shadow-xs"
                          >
                            Donate
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="p-4 sm:p-5 bg-white border-t border-sky-100 flex items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 hidden sm:block">
            <strong className="text-slate-700">Govt of Pakistan & FBR:</strong> Direct charity escrow under Income Tax Ordinance 2001.
          </div>
          <button
            onClick={onClose}
            className="py-2.5 px-6 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer ml-auto"
          >
            Close Hospital Details
          </button>
        </div>

      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, XCircle, Download, Plus, FileSpreadsheet, Activity, Building2, UserCheck, AlertTriangle, RefreshCw, Eye, Search } from 'lucide-react';
import { Patient, Donation, AuditLog, Language, CancerType } from '../types';
import { getTranslation } from '../utils/translations';

interface AdminPortalProps {
  lang: Language;
  onPatientApproved: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  lang,
  onPatientApproved,
}) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'KYC_QUEUE' | 'DONATIONS_LEDGER' | 'ADD_PATIENT' | 'AUDIT_LOGS'>('OVERVIEW');
  const [stats, setStats] = useState<any>(null);
  const [pendingPatients, setPendingPatients] = useState<Patient[]>([]);
  const [allDonations, setAllDonations] = useState<Donation[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Add Patient Form State
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientUrdu, setNewPatientUrdu] = useState('');
  const [newPatientAge, setNewPatientAge] = useState('28');
  const [newPatientGender, setNewPatientGender] = useState<'Male' | 'Female' | 'Child'>('Female');
  const [newPatientIllness, setNewPatientIllness] = useState<CancerType>('Breast Cancer');
  const [newPatientHospital, setNewPatientHospital] = useState('Shaukat Khanum Memorial Hospital, Lahore');
  const [newPatientCity, setNewPatientCity] = useState('Lahore');
  const [newPatientTarget, setNewPatientTarget] = useState('1200000');
  const [newPatientStory, setNewPatientStory] = useState('');
  const [newPatientStoryUrdu, setNewPatientStoryUrdu] = useState('');
  const [newPatientMR, setNewPatientMR] = useState('');
  const [newPatientDoctor, setNewPatientDoctor] = useState('');
  const [isSubmittingPatient, setIsSubmittingPatient] = useState(false);
  const [formSuccessMessage, setFormSuccessMessage] = useState('');

  const fetchAdminData = async () => {
    setIsLoading(true);
    try {
      const [overviewRes, donRes, pendingRes] = await Promise.all([
        fetch('/api/admin/overview'),
        fetch('/api/donations/my-donations'),
        fetch('/api/patients?status=PENDING_REVIEW&all=true'),
      ]);

      const overviewData = await overviewRes.json();
      const donData = await donRes.json();
      const pendingData = await pendingRes.json();

      if (overviewData.success) {
        setStats(overviewData.stats);
        setAuditLogs(overviewData.auditLogs || []);
      }
      if (donData.success) {
        setAllDonations(donData.donations || []);
      }
      if (pendingData.success) {
        setPendingPatients(pendingData.patients || []);
      }
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleVerifyPatient = async (id: string, action: 'APPROVE' | 'REJECT') => {
    const notes = prompt(`Enter doctor verification audit notes for this action (${action}):`);
    try {
      const res = await fetch(`/api/patients/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, notes }),
      });
      const data = await res.json();
      if (data.success) {
        fetchAdminData();
        onPatientApproved();
      }
    } catch (err) {
      console.error('Failed to verify patient:', err);
    }
  };

  const handleAddPatientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingPatient(true);
    setFormSuccessMessage('');
    try {
      const res = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newPatientName,
          nameUrdu: newPatientUrdu,
          age: Number(newPatientAge),
          gender: newPatientGender,
          illness: newPatientIllness,
          illnessUrdu: 'کینسر',
          hospital: newPatientHospital,
          hospitalCity: newPatientCity,
          targetAmount: Number(newPatientTarget),
          story: newPatientStory,
          storyUrdu: newPatientStoryUrdu,
          medicalRecord: {
            hospitalName: newPatientHospital,
            mrNumber: newPatientMR || `SKMCH-${Math.floor(10000 + Math.random() * 90000)}`,
            treatingOncologist: newPatientDoctor || 'Dr. Tariq Mahmood (Head of Oncology)',
            stage: 'Stage III Adjuvant Treatment',
            cyclesCompleted: 0,
            totalCyclesNeeded: 6,
            admissionDate: new Date().toISOString().split('T')[0],
            verifiedByDoctor: false,
            hospitalAddress: newPatientCity,
            city: newPatientCity,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setFormSuccessMessage('New patient case successfully submitted to doctor verification queue.');
        setNewPatientName('');
        setNewPatientUrdu('');
        setNewPatientStory('');
        fetchAdminData();
      }
    } catch (err) {
      console.error('Failed to add patient:', err);
    } finally {
      setIsSubmittingPatient(false);
    }
  };

  const filteredDonations = allDonations.filter((d) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      d.receiptNumber.toLowerCase().includes(q) ||
      d.transactionRef.toLowerCase().includes(q) ||
      d.donorName.toLowerCase().includes(q) ||
      d.patientName.toLowerCase().includes(q) ||
      d.paymentMethod.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-4 sm:p-6 space-y-6 text-slate-800 max-w-6xl mx-auto">
      
      {/* Admin Top Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-200 shadow-xs">
            <ShieldCheck className="w-6 h-6 text-sky-600" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900 font-serif">
                {getTranslation(lang, 'adminDashboard')}
              </h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                Hospital Escrow Live
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Dr. Nida Shah • Hospital KYC Medical Review & Transaction Ledger
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <a
            href="/api/admin/donations/export"
            download="aasra_donations_ledger.csv"
            className="py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center space-x-1.5 transition-colors shadow-xs"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{getTranslation(lang, 'exportDonations')}</span>
          </a>

          <button
            onClick={fetchAdminData}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer border border-slate-200"
            title="Refresh Admin Data"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex overflow-x-auto gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('OVERVIEW')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'OVERVIEW'
              ? 'bg-sky-50 text-sky-700 border border-sky-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Overview & Analytics
        </button>

        <button
          onClick={() => setActiveTab('KYC_QUEUE')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1.5 ${
            activeTab === 'KYC_QUEUE'
              ? 'bg-sky-50 text-sky-700 border border-sky-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>Patient KYC Verification</span>
          {pendingPatients.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-amber-500 text-white font-bold text-[10px] flex items-center justify-center">
              {pendingPatients.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('DONATIONS_LEDGER')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'DONATIONS_LEDGER'
              ? 'bg-sky-50 text-sky-700 border border-sky-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Master Donation Ledger ({allDonations.length})
        </button>

        <button
          onClick={() => setActiveTab('ADD_PATIENT')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-1 ${
            activeTab === 'ADD_PATIENT'
              ? 'bg-sky-50 text-sky-700 border border-sky-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Patient Intake</span>
        </button>

        <button
          onClick={() => setActiveTab('AUDIT_LOGS')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'AUDIT_LOGS'
              ? 'bg-sky-50 text-sky-700 border border-sky-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Security & Audit Trail
        </button>
      </div>

      {/* TAB 1: OVERVIEW & ANALYTICS */}
      {activeTab === 'OVERVIEW' && stats && (
        <div className="space-y-6">
          
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 block">Total Funds Raised & Locked</span>
              <span className="text-2xl font-bold text-sky-700">
                PKR {stats.totalRaised?.toLocaleString()}
              </span>
              <span className="text-[10px] text-emerald-600 block mt-1 font-medium">100% Direct Hospital Payouts</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 block">Total Hospital Required Target</span>
              <span className="text-2xl font-bold text-slate-900">
                PKR {stats.totalTarget?.toLocaleString()}
              </span>
              <span className="text-[10px] text-sky-600 block mt-1 font-medium">Across 6 Verified Cancer Centers</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 block">Verified Active Patients</span>
              <span className="text-2xl font-bold text-emerald-600">
                {stats.verifiedPatientsCount} Cases
              </span>
              <span className="text-[10px] text-slate-500 block mt-1">Hospital Oncologist Approved</span>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-xs text-slate-500 block">Pending KYC Review</span>
              <span className="text-2xl font-bold text-amber-600">
                {stats.pendingPatientsCount} Cases
              </span>
              <span className="text-[10px] text-amber-600 block mt-1 font-medium">Requires MR Verification</span>
            </div>
          </div>

          {/* Payment Gateway Volume Distribution */}
          <div className="p-5 bg-white rounded-3xl border border-slate-200 space-y-3 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Payment Gateway Volume Breakdown (Pakistan & Overseas)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-xs text-rose-600 font-bold block">JazzCash MWALLET & Cards</span>
                <span className="text-lg font-bold text-slate-900">
                  PKR {stats.gatewayBreakdown?.jazzcash?.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">HMAC-SHA256 Signed</span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-xs text-emerald-600 font-bold block">Easypaisa Mobile Wallet</span>
                <span className="text-lg font-bold text-slate-900">
                  PKR {stats.gatewayBreakdown?.easypaisa?.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Telenor Direct API</span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-xs text-sky-600 font-bold block">Bank Cards & PayFast</span>
                <span className="text-lg font-bold text-slate-900">
                  PKR {stats.gatewayBreakdown?.card?.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">3D Secure / Visa / Master</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: PATIENT KYC VERIFICATION QUEUE */}
      {activeTab === 'KYC_QUEUE' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Pending Medical Case Applications ({pendingPatients.length})
            </h3>
          </div>

          {pendingPatients.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-xs">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs text-slate-600">All submitted patient cases have been reviewed!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="p-5 bg-white rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={patient.photoUrl}
                      alt={patient.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                    />

                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-base text-slate-900">{patient.name}</h4>
                        <span className="text-xs text-slate-500">({patient.age}y, {patient.gender})</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-medium">
                          Pending Doctor Approval
                        </span>
                      </div>

                      <p className="text-xs text-sky-700 font-medium mt-0.5">
                        {patient.illness} • {patient.hospital}
                      </p>

                      <p className="text-xs text-slate-600 mt-1 max-w-xl">
                        {patient.story}
                      </p>

                      <div className="flex flex-wrap gap-3 mt-2 text-[11px] text-slate-500">
                        <span>MR: <strong className="text-sky-800 font-mono">{patient.medicalRecord.mrNumber}</strong></span>
                        <span>Doctor: <strong className="text-slate-800">{patient.medicalRecord.treatingOncologist}</strong></span>
                        <span>Goal: <strong className="text-sky-700 font-bold">PKR {patient.targetAmount.toLocaleString()}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-auto">
                    <button
                      id={`approve-patient-btn-${patient.id}`}
                      onClick={() => handleVerifyPatient(patient.id, 'APPROVE')}
                      className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer shadow-xs"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{getTranslation(lang, 'approvePatient')}</span>
                    </button>

                    <button
                      id={`reject-patient-btn-${patient.id}`}
                      onClick={() => handleVerifyPatient(patient.id, 'REJECT')}
                      className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold text-xs flex items-center space-x-1 transition-colors cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>{getTranslation(lang, 'rejectPatient')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: MASTER DONATIONS LEDGER */}
      {activeTab === 'DONATIONS_LEDGER' && (
        <div className="space-y-4">
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by receipt number, transaction ref, donor name, or patient..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Receipt No</th>
                  <th className="p-3.5">Txn Ref</th>
                  <th className="p-3.5">Donor</th>
                  <th className="p-3.5">Patient Beneficiary</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Method</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDonations.map((item) => (
                  <tr key={item.id} className="hover:bg-sky-50/50 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-sky-700">{item.receiptNumber}</td>
                    <td className="p-3.5 font-mono text-slate-500">{item.transactionRef}</td>
                    <td className="p-3.5">
                      <div className="font-semibold text-slate-900">{item.donorName}</div>
                      <div className="text-[10px] text-slate-500">{item.donorPhone}</div>
                    </td>
                    <td className="p-3.5 font-medium text-slate-900">{item.patientName}</td>
                    <td className="p-3.5 font-bold text-slate-900">PKR {item.amount.toLocaleString()}</td>
                    <td className="p-3.5 uppercase font-semibold text-slate-600">{item.paymentMethod}</td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-500">
                      {new Date(item.confirmedAt || item.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* TAB 4: ADD PATIENT INTAKE FORM */}
      {activeTab === 'ADD_PATIENT' && (
        <form onSubmit={handleAddPatientSubmit} className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">
            Hospital Patient Registration & KYC Intake Form
          </h3>

          {formSuccessMessage && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-xs font-medium">
              {formSuccessMessage}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-slate-600 block mb-1">Patient Full Name (English)</label>
              <input
                type="text"
                value={newPatientName}
                onChange={(e) => setNewPatientName(e.target.value)}
                placeholder="e.g. Saima Tariq"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="text-slate-600 block mb-1">Patient Name in Urdu (مریض کا نام)</label>
              <input
                type="text"
                value={newPatientUrdu}
                onChange={(e) => setNewPatientUrdu(e.target.value)}
                placeholder="صائمہ طارق"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white text-right"
              />
            </div>

            <div>
              <label className="text-slate-600 block mb-1">Age & Gender</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={newPatientAge}
                  onChange={(e) => setNewPatientAge(e.target.value)}
                  className="w-24 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  required
                />
                <select
                  value={newPatientGender}
                  onChange={(e) => setNewPatientGender(e.target.value as any)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  <option value="Child">Child</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-600 block mb-1">Cancer Type</label>
              <select
                value={newPatientIllness}
                onChange={(e) => setNewPatientIllness(e.target.value as CancerType)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              >
                <option value="Leukemia (Blood Cancer)">Leukemia (Blood Cancer)</option>
                <option value="Breast Cancer">Breast Cancer</option>
                <option value="Lymphoma">Lymphoma</option>
                <option value="Bone Sarcoma (Osteosarcoma)">Bone Sarcoma (Osteosarcoma)</option>
                <option value="Retinoblastoma (Eye Cancer)">Retinoblastoma (Eye Cancer)</option>
                <option value="Colorectal Cancer">Colorectal Cancer</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-slate-600 block mb-1">Hospital Facility & City</label>
              <input
                type="text"
                value={newPatientHospital}
                onChange={(e) => setNewPatientHospital(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="text-slate-600 block mb-1">Required Treatment Target Amount (PKR)</label>
              <input
                type="number"
                value={newPatientTarget}
                onChange={(e) => setNewPatientTarget(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="text-slate-600 block mb-1">Hospital MR Number</label>
              <input
                type="text"
                value={newPatientMR}
                onChange={(e) => setNewPatientMR(e.target.value)}
                placeholder="SKMCH-LHR-2026-9901"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white font-mono"
              />
            </div>

            <div>
              <label className="text-slate-600 block mb-1">Treating Oncologist</label>
              <input
                type="text"
                value={newPatientDoctor}
                onChange={(e) => setNewPatientDoctor(e.target.value)}
                placeholder="Dr. Tariq Mahmood"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-600 block mb-1 text-xs">Patient Story & Case History</label>
            <textarea
              rows={3}
              value={newPatientStory}
              onChange={(e) => setNewPatientStory(e.target.value)}
              placeholder="Clinical summary, financial background, and urgent chemotherapy schedule..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmittingPatient}
            className="py-2.5 px-5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
          >
            {isSubmittingPatient ? 'Submitting Application...' : 'Submit Patient Case for Review'}
          </button>
        </form>
      )}

      {/* TAB 5: AUDIT LOGS */}
      {activeTab === 'AUDIT_LOGS' && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Immutable Audit Trail & Webhook Activity
          </h3>

          <div className="space-y-2">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs shadow-xs"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sky-700">{log.action}</span>
                    <span className="text-[10px] text-slate-500">• By {log.performedBy}</span>
                  </div>
                  <p className="text-slate-700 mt-0.5">{log.details}</p>
                </div>

                <span className="text-[10px] text-slate-400 whitespace-nowrap font-mono">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

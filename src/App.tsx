import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MobileDeviceFrame } from './components/MobileDeviceFrame';
import { CleanHomeView } from './components/CleanHomeView';
import { HospitalsView } from './components/HospitalsView';
import { PatientCard } from './components/PatientCard';
import { PatientDetailModal } from './components/PatientDetailModal';
import { HospitalDetailModal } from './components/HospitalDetailModal';
import { PaymentModal } from './components/PaymentModal';
import { ReceiptCertificateModal } from './components/ReceiptCertificateModal';
import { DonorDashboard } from './components/DonorDashboard';
import { ChatModal } from './components/ChatModal';
import { AdminPortal } from './components/AdminPortal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { DeveloperDocsModal } from './components/DeveloperDocsModal';
import { FeedbackModal } from './components/FeedbackModal';
import { ProfileView } from './components/ProfileView';
import { Patient, Donation, Language, UserRole, CancerType } from './types';
import { getTranslation } from './utils/translations';
import { Search, Filter, ShieldCheck, Heart, Sparkles, Building2, AlertCircle, ArrowRight, Activity, Users, FileCheck2, HandHeart } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [viewMode, setViewMode] = useState<'mobile' | 'web'>('mobile');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [userRole, setUserRole] = useState<UserRole>('donor');

  // Patients Data
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoadingPatients, setIsLoadingPatients] = useState<boolean>(true);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCancerType, setSelectedCancerType] = useState<string>('ALL');
  const [selectedHospital, setSelectedHospital] = useState<string>('ALL');
  const [selectedUrgency, setSelectedUrgency] = useState<string>('ALL');

  // Modals
  const [selectedPatientForDetail, setSelectedPatientForDetail] = useState<Patient | null>(null);
  const [donatingPatient, setDonatingPatient] = useState<Patient | null>(null);
  const [chatPatient, setChatPatient] = useState<Patient | null>(null);
  const [viewingReceiptDonation, setViewingReceiptDonation] = useState<Donation | null>(null);

  // Hospital Details Modal
  const [selectedHospitalForModal, setSelectedHospitalForModal] = useState<string | null>(null);
  const [isHospitalModalOpen, setIsHospitalModalOpen] = useState<boolean>(false);

  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isDocsOpen, setIsDocsOpen] = useState<boolean>(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState<boolean>(false);
  const [unreadNotifsCount, setUnreadNotifsCount] = useState<number>(2);

  const handleOpenHospitalDetails = (hospitalName?: string) => {
    setSelectedHospitalForModal(hospitalName || null);
    setIsHospitalModalOpen(true);
  };

  // Fetch Patients List
  const fetchPatients = async () => {
    setIsLoadingPatients(true);
    try {
      let url = `/api/patients?`;
      if (selectedCancerType !== 'ALL') url += `&illness=${encodeURIComponent(selectedCancerType)}`;
      if (selectedHospital !== 'ALL') url += `&hospital=${encodeURIComponent(selectedHospital)}`;
      if (selectedUrgency !== 'ALL') url += `&urgency=${encodeURIComponent(selectedUrgency)}`;
      if (searchQuery.trim()) url += `&search=${encodeURIComponent(searchQuery.trim())}`;
      if (userRole === 'admin') url += `&all=true`;

      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setPatients(data.patients || []);
      }
    } catch (err) {
      console.error('Failed to load patients:', err);
    } finally {
      setIsLoadingPatients(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [selectedCancerType, selectedHospital, selectedUrgency, searchQuery, userRole]);

  const featuredPatient = patients.find((p) => p.isFeatured && p.status === 'VERIFIED') || patients[0];

  const handleRoleToggle = () => {
    if (userRole === 'donor') {
      setUserRole('admin');
      setActiveTab('admin');
      setViewMode('web');
    } else {
      setUserRole('donor');
      setActiveTab('home');
    }
  };

  const handlePaymentSuccess = (donation: Donation) => {
    setDonatingPatient(null);
    setViewingReceiptDonation(donation);
    fetchPatients(); // refresh raised amounts
    setUnreadNotifsCount((prev) => prev + 1);
  };

  // Content Renderer based on activeTab
  const renderTabContent = () => {
    if (userRole === 'admin' || activeTab === 'admin') {
      return (
        <AdminPortal
          lang={lang}
          onPatientApproved={() => fetchPatients()}
        />
      );
    }

    if (activeTab === 'donations') {
      return (
        <DonorDashboard
          lang={lang}
          onViewReceipt={(d) => setViewingReceiptDonation(d)}
          onExplorePatients={() => setActiveTab('patients')}
        />
      );
    }

    if (activeTab === 'hospitals') {
      return (
        <HospitalsView
          patients={patients}
          lang={lang}
          onSelectPatient={(p) => setSelectedPatientForDetail(p)}
          onDonateToPatient={(p) => setDonatingPatient(p)}
        />
      );
    }

    if (activeTab === 'profile') {
      return (
        <ProfileView
          lang={lang}
          onOpenDocs={() => setIsDocsOpen(true)}
          onOpenFeedback={() => setIsFeedbackOpen(true)}
          onOpenHospitalDetails={() => handleOpenHospitalDetails()}
          onSwitchToAdmin={() => {
            setUserRole('admin');
            setActiveTab('admin');
            setViewMode('web');
          }}
        />
      );
    }

    // HOME TAB: Minimal, uncluttered homepage with instant 3-second clarity
    if (activeTab === 'home') {
      return (
        <CleanHomeView
          featuredPatient={featuredPatient}
          patients={patients}
          lang={lang}
          onExplorePatients={() => setActiveTab('patients')}
          onSelectPatient={(p) => setSelectedPatientForDetail(p)}
          onDonatePatient={(p) => setDonatingPatient(p)}
          onOpenHospitalsTab={() => setActiveTab('hospitals')}
        />
      );
    }

    // PATIENTS DIRECTORY TAB: Full Search, Filters, and Patient Cards
    return (
      <div className="p-4 sm:p-6 space-y-5 text-slate-800">
        
        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-blue-600 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={getTranslation(lang, 'searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
            />
          </div>

          {/* Filter Selects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            
            {/* Cancer Type Filter */}
            <select
              value={selectedCancerType}
              onChange={(e) => setSelectedCancerType(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-700 focus:outline-none focus:border-blue-600 text-xs font-medium"
            >
              <option value="ALL">{getTranslation(lang, 'allTypes')}</option>
              <option value="Leukemia (Blood Cancer)">Leukemia (Blood Cancer)</option>
              <option value="Breast Cancer">Breast Cancer</option>
              <option value="Bone Sarcoma (Osteosarcoma)">Bone Sarcoma</option>
              <option value="Retinoblastoma (Eye Cancer)">Eye Cancer (Retinoblastoma)</option>
              <option value="Colorectal Cancer">Colorectal Cancer</option>
            </select>

            {/* Hospital Filter */}
            <select
              value={selectedHospital}
              onChange={(e) => setSelectedHospital(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-700 focus:outline-none focus:border-blue-600 text-xs font-medium"
            >
              <option value="ALL">{getTranslation(lang, 'allHospitals')}</option>
              <option value="Shaukat Khanum">Shaukat Khanum (SKMCH)</option>
              <option value="Indus Hospital">Indus Hospital Karachi</option>
              <option value="Aga Khan">Aga Khan University Hospital</option>
              <option value="JPMC">JPMC CyberKnife</option>
            </select>

            {/* Urgency Filter */}
            <select
              value={selectedUrgency}
              onChange={(e) => setSelectedUrgency(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-slate-700 focus:outline-none focus:border-blue-600 text-xs font-medium"
            >
              <option value="ALL">All Urgency Levels</option>
              <option value="CRITICAL">Critical Urgency</option>
              <option value="HIGH">High Priority</option>
              <option value="MODERATE">Standard Need</option>
            </select>

          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 font-serif">
              {lang === 'ur' ? 'تصدیق شدہ کینسر کے مریض' : 'Verified Cancer Patient Campaigns'}
            </h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
              {patients.length} Cases
            </span>
          </div>

          <span className="text-[11px] text-blue-700 font-semibold">
            100% Shariah Compliant Zakat
          </span>
        </div>

        {/* Patients Grid */}
        {isLoadingPatients ? (
          <div className="p-12 text-center text-xs text-slate-400">
            Loading verified hospital cases...
          </div>
        ) : patients.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 shadow-xs">
            <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs text-slate-500">No patient cases found matching current filters.</p>
          </div>
        ) : (
          <div className={`grid gap-4 ${viewMode === 'web' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {patients.map((pat) => (
              <PatientCard
                key={pat.id}
                patient={pat}
                lang={lang}
                onDonate={(p) => setDonatingPatient(p)}
                onSelect={(p) => setSelectedPatientForDetail(p)}
                onChat={(p) => setChatPatient(p)}
                onViewHospital={(hosp) => handleOpenHospitalDetails(hosp)}
              />
            ))}
          </div>
        )}

      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Global Application Top Bar */}
      <Header
        lang={lang}
        onLanguageChange={(l) => setLang(l)}
        viewMode={viewMode}
        onViewModeChange={(m) => setViewMode(m)}
        activeTab={activeTab}
        onTabChange={(t) => setActiveTab(t)}
        unreadNotifsCount={unreadNotifsCount}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenDocs={() => setIsDocsOpen(true)}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
        onOpenHospitalDetails={() => handleOpenHospitalDetails()}
        userRole={userRole}
        onRoleToggle={handleRoleToggle}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {viewMode === 'mobile' ? (
          <MobileDeviceFrame
            activeTab={activeTab}
            onTabChange={(t) => setActiveTab(t)}
            lang={lang}
            unreadMessagesCount={1}
          >
            {renderTabContent()}
          </MobileDeviceFrame>
        ) : (
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {renderTabContent()}
          </div>
        )}
      </main>

      {/* Modals & Overlays */}
      <PatientDetailModal
        patient={selectedPatientForDetail}
        lang={lang}
        onClose={() => setSelectedPatientForDetail(null)}
        onDonate={(p) => {
          setSelectedPatientForDetail(null);
          setDonatingPatient(p);
        }}
        onChat={(p) => {
          setSelectedPatientForDetail(null);
          setChatPatient(p);
        }}
        onViewHospital={(hosp) => handleOpenHospitalDetails(hosp)}
      />

      {isHospitalModalOpen && (
        <HospitalDetailModal
          hospitalNameOrId={selectedHospitalForModal}
          patients={patients}
          lang={lang}
          onClose={() => setIsHospitalModalOpen(false)}
          onSelectPatient={(p) => {
            setIsHospitalModalOpen(false);
            setSelectedPatientForDetail(p);
          }}
          onDonateToPatient={(p) => {
            setIsHospitalModalOpen(false);
            setDonatingPatient(p);
          }}
        />
      )}

      <PaymentModal
        patient={donatingPatient}
        lang={lang}
        onClose={() => setDonatingPatient(null)}
        onSuccess={handlePaymentSuccess}
      />

      <ReceiptCertificateModal
        donation={viewingReceiptDonation}
        patient={patients.find((p) => p.id === viewingReceiptDonation?.patientId)}
        lang={lang}
        onClose={() => setViewingReceiptDonation(null)}
      />

      <ChatModal
        patient={chatPatient}
        lang={lang}
        userRole={userRole}
        onClose={() => setChatPatient(null)}
      />

      <NotificationDrawer
        isOpen={isNotificationsOpen}
        lang={lang}
        onClose={() => setIsNotificationsOpen(false)}
        onSelectNotification={() => setIsNotificationsOpen(false)}
      />

      <DeveloperDocsModal
        isOpen={isDocsOpen}
        lang={lang}
        onClose={() => setIsDocsOpen(false)}
      />

      <FeedbackModal
        isOpen={isFeedbackOpen}
        lang={lang}
        onClose={() => setIsFeedbackOpen(false)}
      />

    </div>
  );
}


import React from 'react';
import { Home, Users, Building2, HeartHandshake, User, Wifi, Battery, Signal } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

interface MobileDeviceFrameProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  lang: Language;
  unreadMessagesCount?: number;
}

export const MobileDeviceFrame: React.FC<MobileDeviceFrameProps> = ({
  children,
  activeTab,
  onTabChange,
  lang,
}) => {
  const isUrdu = lang === 'ur';

  return (
    <div className="flex justify-center items-center py-4 px-2">
      {/* Smartphone Outer Chassis */}
      <div className="relative w-full max-w-[430px] h-[860px] max-h-[92vh] bg-slate-900 rounded-[50px] p-3.5 shadow-2xl shadow-blue-900/10 border-4 border-slate-700 flex flex-col">
        
        {/* Physical hardware details (Side buttons simulated) */}
        <div className="absolute -left-5 top-28 w-1.5 h-12 bg-slate-700 rounded-l-md hidden sm:block" />
        <div className="absolute -left-5 top-44 w-1.5 h-12 bg-slate-700 rounded-l-md hidden sm:block" />
        <div className="absolute -right-5 top-32 w-1.5 h-16 bg-slate-700 rounded-r-md hidden sm:block" />

        {/* Screen Bezel & Container */}
        <div className="relative w-full h-full bg-slate-50 rounded-[40px] overflow-hidden flex flex-col border border-slate-200 shadow-inner">
          
          {/* Top Status Bar & Dynamic Notch */}
          <div className="relative bg-white px-6 pt-3 pb-2 flex items-center justify-between text-slate-800 text-[12px] font-semibold tracking-wider select-none shrink-0 z-30 border-b border-slate-100">
            <span>9:41</span>
            
            {/* Dynamic Island / Notch */}
            <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-24 h-4 bg-slate-900 rounded-full flex items-center justify-end px-2">
              <div className="w-2 h-2 rounded-full bg-slate-700" />
            </div>

            <div className="flex items-center space-x-1.5 text-slate-600">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4 text-blue-600" />
            </div>
          </div>

          {/* Main App Content Viewport (Scrollable) */}
          <div className={`flex-1 overflow-y-auto overflow-x-hidden bg-slate-50 text-slate-800 pb-20 ${isUrdu ? 'text-right' : 'text-left'}`}>
            {children}
          </div>

          {/* Bottom Native Mobile Navigation Tab Bar (Home | Patients | Hospitals | Donations | Profile) */}
          <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1.5 py-2 flex items-center justify-around z-30 shadow-lg">
            
            <button
              id="mobile-tab-home"
              onClick={() => onTabChange('home')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'home'
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Home className={`w-5 h-5 mb-0.5 ${activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
              <span className="text-[10px] tracking-tight">{getTranslation(lang, 'home')}</span>
            </button>

            <button
              id="mobile-tab-patients"
              onClick={() => onTabChange('patients')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'patients'
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Users className={`w-5 h-5 mb-0.5 ${activeTab === 'patients' ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
              <span className="text-[10px] tracking-tight">{getTranslation(lang, 'patients')}</span>
            </button>

            <button
              id="mobile-tab-hospitals"
              onClick={() => onTabChange('hospitals')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'hospitals'
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Building2 className={`w-5 h-5 mb-0.5 ${activeTab === 'hospitals' ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
              <span className="text-[10px] tracking-tight">{getTranslation(lang, 'hospitals')}</span>
            </button>

            <button
              id="mobile-tab-donations"
              onClick={() => onTabChange('donations')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'donations'
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <HeartHandshake className={`w-5 h-5 mb-0.5 ${activeTab === 'donations' ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
              <span className="text-[10px] tracking-tight">{getTranslation(lang, 'myDonations')}</span>
            </button>

            <button
              id="mobile-tab-profile"
              onClick={() => onTabChange('profile')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <User className={`w-5 h-5 mb-0.5 ${activeTab === 'profile' ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
              <span className="text-[10px] tracking-tight">{getTranslation(lang, 'profile')}</span>
            </button>

          </div>

          {/* Home indicator bar */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 rounded-full z-40 pointer-events-none" />

        </div>
      </div>
    </div>
  );
};

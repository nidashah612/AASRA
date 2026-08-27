import React from 'react';
import { Heart, Smartphone, Monitor, Globe, Bell, FileCode2, MessageSquare, ShieldCheck, User as UserIcon, Building2 } from 'lucide-react';
import { Language, UserRole } from '../types';
import { getTranslation } from '../utils/translations';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  viewMode: 'mobile' | 'web';
  onViewModeChange: (mode: 'mobile' | 'web') => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  unreadNotifsCount: number;
  onOpenNotifications: () => void;
  onOpenDocs: () => void;
  onOpenFeedback: () => void;
  onOpenHospitalDetails?: () => void;
  userRole: UserRole;
  onRoleToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageChange,
  viewMode,
  onViewModeChange,
  activeTab,
  onTabChange,
  unreadNotifsCount,
  onOpenNotifications,
  onOpenDocs,
  onOpenFeedback,
  onOpenHospitalDetails,
  userRole,
  onRoleToggle,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-100 text-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('home')}>
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-xs">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight text-slate-900 font-serif">AASRA</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                  {lang === 'ur' ? 'کینسر ایڈ' : 'Cancer Aid'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {lang === 'ur' ? 'پاکستان میں کینسر کے مریضوں کے لیے شفاف امداد' : 'Transparent Cancer Patient Funding in Pakistan'}
              </p>
            </div>
          </div>

          {/* Navigation Controls & Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* View Mode Switcher: Mobile Device Frame vs Web Desktop */}
            <div className="hidden md:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                id="view-mode-mobile"
                onClick={() => onViewModeChange('mobile')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  viewMode === 'mobile'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Simulate iOS / Android Mobile App Container"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile App</span>
              </button>
              <button
                id="view-mode-web"
                onClick={() => onViewModeChange('web')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  viewMode === 'web'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Expanded Web / Desktop Workspace"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Full Web</span>
              </button>
            </div>

            {/* Language Switcher */}
            <button
              id="lang-toggle-btn"
              onClick={() => onLanguageChange(lang === 'en' ? 'ur' : 'en')}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-slate-600" />
              <span>{lang === 'en' ? 'اردو' : 'English'}</span>
            </button>

            {/* Notifications Bell */}
            <button
              id="notifications-btn"
              onClick={onOpenNotifications}
              className="relative p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white font-bold text-[10px] rounded-full flex items-center justify-center">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {/* Role Switcher Pill */}
            <button
              id="role-switch-btn"
              onClick={onRoleToggle}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                userRole === 'admin'
                  ? 'bg-blue-50 text-blue-800 border-blue-300 hover:bg-blue-100'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
              }`}
              title="Toggle between Donor View and Hospital Admin Verification Desk"
            >
              {userRole === 'admin' ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Admin Portal</span>
                </>
              ) : (
                <>
                  <UserIcon className="w-3.5 h-3.5 text-slate-600" />
                  <span>Donor</span>
                </>
              )}
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

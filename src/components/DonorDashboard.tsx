import React, { useState, useEffect } from 'react';
import { Heart, Download, RefreshCw, Sparkles, CheckCircle2, Clock, XCircle, AlertCircle, FileText, ChevronRight } from 'lucide-react';
import { Donation, RecurringPlan, Language, Patient } from '../types';
import { getTranslation } from '../utils/translations';

interface DonorDashboardProps {
  lang: Language;
  onViewReceipt: (donation: Donation) => void;
  onExplorePatients: () => void;
}

export const DonorDashboard: React.FC<DonorDashboardProps> = ({
  lang,
  onViewReceipt,
  onExplorePatients,
}) => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [recurringPlans, setRecurringPlans] = useState<RecurringPlan[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const isUrdu = lang === 'ur';

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [donRes, recRes] = await Promise.all([
        fetch('/api/donations/my-donations'),
        fetch('/api/donations/recurring'),
      ]);
      const donData = await donRes.json();
      const recData = await recRes.json();

      if (donData.success) setDonations(donData.donations || []);
      if (recData.success) setRecurringPlans(recData.plans || []);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCancelRecurring = async (planId: string) => {
    if (!confirm('Are you sure you want to cancel this monthly recurring pledge?')) return;
    setCancellingId(planId);
    try {
      const res = await fetch(`/api/donations/recurring/${planId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setRecurringPlans((prev) =>
          prev.map((p) => (p.id === planId ? { ...p, status: 'CANCELLED' } : p))
        );
      }
    } catch (err) {
      console.error('Failed to cancel recurring plan:', err);
    } finally {
      setCancellingId(null);
    }
  };

  const completedDonations = donations.filter((d) => d.status === 'COMPLETED');
  const totalDonatedAmount = completedDonations.reduce((sum, d) => sum + d.amount, 0);
  const uniquePatientsCount = new Set(completedDonations.map((d) => d.patientId)).size;
  const activeRecurringCount = recurringPlans.filter((p) => p.status === 'ACTIVE').length;

  return (
    <div className="space-y-5 p-4 sm:p-6 text-slate-800">
      
      {/* Overview Metric Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-sky-600 p-6 rounded-3xl text-white shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-serif">
                {getTranslation(lang, 'myDonations')}
              </h2>
              <p className="text-xs text-sky-100 font-medium mt-0.5">
                Verified Direct Hospital Giving Record
              </p>
            </div>
          </div>

          <button
            onClick={fetchDashboardData}
            className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
            title="Refresh Ledger"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <span className="text-[11px] text-sky-100 block font-medium">{getTranslation(lang, 'totalDonated')}</span>
            <span className="text-xl font-extrabold text-white">PKR {totalDonatedAmount.toLocaleString()}</span>
            <span className="text-[10px] text-sky-100 block mt-0.5 font-semibold">100% Hospital Escrowed</span>
          </div>

          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <span className="text-[11px] text-sky-100 block font-medium">{getTranslation(lang, 'casesSupported')}</span>
            <span className="text-xl font-extrabold text-white">{uniquePatientsCount} Patients</span>
            <span className="text-[10px] text-sky-100 block mt-0.5 font-semibold">Under Active Chemo</span>
          </div>

          <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <span className="text-[11px] text-sky-100 block font-medium">{getTranslation(lang, 'activeRecurring')}</span>
            <span className="text-xl font-extrabold text-white">{activeRecurringCount} Monthly Pledges</span>
            <span className="text-[10px] text-sky-100 block mt-0.5 font-semibold">Automated Zakat</span>
          </div>
        </div>
      </div>

      {/* Active Monthly Recurring Pledges */}
      {recurringPlans.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{getTranslation(lang, 'activeRecurring')}</span>
          </h3>

          <div className="space-y-2">
            {recurringPlans.map((plan) => (
              <div
                key={plan.id}
                className="p-4 rounded-2xl bg-white border border-sky-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-slate-800">{plan.patientName}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        plan.status === 'ACTIVE'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {plan.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 mt-1">
                    Amount: <strong className="text-sky-700">PKR {plan.amount.toLocaleString()} / Month</strong> • Via {plan.paymentMethod.toUpperCase()} ({plan.paymentAccount})
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Next billing renewal: {new Date(plan.nextBillingDate).toLocaleDateString('en-PK', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>

                {plan.status === 'ACTIVE' && (
                  <button
                    id={`cancel-recurring-btn-${plan.id}`}
                    onClick={() => handleCancelRecurring(plan.id)}
                    disabled={cancellingId === plan.id}
                    className="py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    {cancellingId === plan.id ? 'Cancelling...' : getTranslation(lang, 'cancelPlan')}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Donation History Table / List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
            <FileText className="w-3.5 h-3.5 text-sky-600" />
            <span>Donation History & Certificates</span>
          </h3>

          <button
            onClick={onExplorePatients}
            className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center space-x-1 cursor-pointer"
          >
            <span>Donate to more patients</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {donations.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-sky-100 shadow-xs">
            <Heart className="w-8 h-8 text-sky-300 mx-auto mb-2" />
            <p className="text-xs text-slate-500">No donation transactions found yet.</p>
            <button
              onClick={onExplorePatients}
              className="mt-3 py-2 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Browse Verified Patients
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {donations.map((item) => (
              <div
                key={item.id}
                id={`donation-history-item-${item.id}`}
                className="p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-slate-800 font-serif">{item.patientName}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        item.status === 'COMPLETED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : item.status === 'PROCESSING'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span className="font-bold text-sky-700 text-sm">PKR {item.amount.toLocaleString()}</span>
                    <span>• Method: <strong className="uppercase text-slate-700">{item.paymentMethod}</strong></span>
                    <span>• Ref: <span className="font-mono text-slate-600">{item.transactionRef}</span></span>
                    <span>
                      • Date: {new Date(item.confirmedAt || item.createdAt).toLocaleDateString('en-PK', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    id={`view-receipt-btn-${item.id}`}
                    onClick={() => onViewReceipt(item)}
                    className="flex items-center space-x-1.5 py-1.5 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Receipt / Certificate</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

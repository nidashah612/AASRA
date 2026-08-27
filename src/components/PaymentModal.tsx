import React, { useState } from 'react';
import { X, ShieldCheck, Heart, Smartphone, CreditCard, Lock, CheckCircle2, Loader2, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Patient, Language, PaymentMethod, Donation } from '../types';
import { getTranslation } from '../utils/translations';

interface PaymentModalProps {
  patient: Patient | null;
  lang: Language;
  onClose: () => void;
  onSuccess: (donation: Donation) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  patient,
  lang,
  onClose,
  onSuccess,
}) => {
  if (!patient) return null;

  const isUrdu = lang === 'ur';

  // Form State
  const [selectedAmount, setSelectedAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('jazzcash');
  const [isRecurring, setIsRecurring] = useState<boolean>(false);
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [mobileNumber, setMobileNumber] = useState<string>('03001234567');
  const [donorName, setDonorName] = useState<string>('Hamza Farooq');
  const [donorEmail, setDonorEmail] = useState<string>('hamza.donor@example.com');
  const [mpinInput, setMpinInput] = useState<string>('');

  // Payment Processing Step State
  const [step, setStep] = useState<'FORM' | 'GATEWAY_HANDSHAKE' | 'SUCCESS'>('FORM');
  const [processingStatusText, setProcessingStatusText] = useState<string>('');
  const [gatewayPayloadPreview, setGatewayPayloadPreview] = useState<Record<string, any> | null>(null);
  const [createdDonation, setCreatedDonation] = useState<Donation | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const effectiveAmount = customAmount ? Number(customAmount) : selectedAmount;

  const presetAmounts = [1000, 3000, 5000, 15000, 50000];

  const handleInitiateDonation = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!effectiveAmount || effectiveAmount < 100) {
      setErrorMessage('Minimum donation amount is PKR 100');
      return;
    }

    if ((paymentMethod === 'jazzcash' || paymentMethod === 'easypaisa') && !mobileNumber) {
      setErrorMessage('Please enter a valid 11-digit mobile wallet number (e.g. 03001234567)');
      return;
    }

    setStep('GATEWAY_HANDSHAKE');
    setProcessingStatusText(`Initiating secure ${paymentMethod.toUpperCase()} transaction session...`);

    try {
      // Step 1: Call API to initiate payment record
      const initRes = await fetch('/api/donations/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: patient.id,
          amount: effectiveAmount,
          paymentMethod,
          isRecurring,
          isAnonymous,
          mobileAccount: mobileNumber,
          donorName,
          donorEmail,
          donorPhone: mobileNumber,
        }),
      });

      const initData = await initRes.json();
      if (!initData.success) {
        throw new Error(initData.error || 'Failed to initialize payment');
      }

      setGatewayPayloadPreview(initData.gatewayPayload);

      // Step 2: Simulate Gateway MPIN Push Authorization & Hosted Webhook Callback
      setProcessingStatusText(
        paymentMethod === 'jazzcash'
          ? 'Connecting to JazzCash MWALLET API & triggering handset MPIN push...'
          : paymentMethod === 'easypaisa'
          ? 'Sending Instant Approval Prompt to Easypaisa Account...'
          : 'Processing 3D-Secure Card Authorization with Bank Gateway...'
      );

      await new Promise((r) => setTimeout(r, 1600));

      setProcessingStatusText('Awaiting verified Payment Provider Webhook handshake...');
      await new Promise((r) => setTimeout(r, 1400));

      // Step 3: Trigger Server Webhook Callback to confirm transaction & lock patient funds
      const webhookRes = await fetch(`/api/donations/webhook/${paymentMethod}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionRef: initData.transactionRef,
          donationId: initData.donationId,
          status: 'COMPLETED',
        }),
      });

      const webhookData = await webhookRes.json();
      if (!webhookData.success) {
        throw new Error(webhookData.message || 'Webhook verification failed');
      }

      setCreatedDonation(webhookData.donation);
      setStep('SUCCESS');

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0ea5e9', '#38bdf8', '#0284c7'],
        });
      } catch (err) {
        // Safe fallback
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Payment processing failed');
      setStep('FORM');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white border border-sky-100 rounded-3xl overflow-hidden shadow-2xl text-slate-800 my-auto">
        
        {/* Modal Header */}
        <div className="bg-sky-50/80 px-5 py-4 border-b border-sky-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-xs">
              <Heart className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900 font-serif">
                {getTranslation(lang, 'donateNow')} • {isUrdu ? patient.nameUrdu : patient.name}
              </h3>
              <p className="text-[11px] text-slate-500">
                100% Direct Hospital Medical Fund Disbursement
              </p>
            </div>
          </div>

          <button
            id="close-payment-modal"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white hover:bg-sky-100 text-slate-500 transition-colors cursor-pointer border border-sky-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 max-h-[75vh] overflow-y-auto">
          
          {step === 'FORM' && (
            <form onSubmit={handleInitiateDonation} className="space-y-4">
              
              {/* Error Alert */}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  {errorMessage}
                </div>
              )}

              {/* Donation Type: One-Time vs Monthly Recurring Zakat */}
              <div className="grid grid-cols-2 gap-2 bg-sky-50/70 p-1 rounded-2xl border border-sky-100">
                <button
                  type="button"
                  onClick={() => setIsRecurring(false)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
                    !isRecurring
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {getTranslation(lang, 'oneTimeDonation')}
                </button>
                <button
                  type="button"
                  onClick={() => setIsRecurring(true)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center space-x-1 ${
                    isRecurring
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{getTranslation(lang, 'monthlyRecurring')}</span>
                </button>
              </div>

              {/* Amount Selection */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  {getTranslation(lang, 'enterAmount')}
                </label>
                
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-2.5">
                  {presetAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedAmount === amt && !customAmount
                          ? 'bg-sky-50 border-sky-500 text-sky-700 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                      }`}
                    >
                      PKR {amt >= 1000 ? `${amt / 1000}k` : amt}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-xs text-slate-400 font-semibold">PKR</span>
                  <input
                    type="number"
                    min="100"
                    placeholder="Custom amount (e.g. 25000)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-12 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Payment Gateway Picker */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  {getTranslation(lang, 'paymentGateway')}
                </label>

                <div className="space-y-2">
                  
                  {/* JazzCash Option */}
                  <label
                    className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'jazzcash'
                        ? 'bg-sky-50/80 border-sky-400 text-slate-900 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-sky-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="jazzcash"
                        checked={paymentMethod === 'jazzcash'}
                        onChange={() => setPaymentMethod('jazzcash')}
                        className="accent-sky-600"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-rose-600">JazzCash</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-medium">
                            Mobile Account / MPIN
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {getTranslation(lang, 'jazzCashDesc')}
                        </p>
                      </div>
                    </div>
                    <Smartphone className="w-5 h-5 text-rose-500 shrink-0" />
                  </label>

                  {/* Easypaisa Option */}
                  <label
                    className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'easypaisa'
                        ? 'bg-sky-50/80 border-sky-400 text-slate-900 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-sky-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="easypaisa"
                        checked={paymentMethod === 'easypaisa'}
                        onChange={() => setPaymentMethod('easypaisa')}
                        className="accent-sky-600"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-emerald-600">Easypaisa</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                            Telenor / All Networks
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {getTranslation(lang, 'easypaisaDesc')}
                        </p>
                      </div>
                    </div>
                    <Smartphone className="w-5 h-5 text-emerald-600 shrink-0" />
                  </label>

                  {/* Bank Debit/Credit Card / PayFast */}
                  <label
                    className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-sky-50/80 border-sky-400 text-slate-900 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-sky-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="accent-sky-600"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs text-sky-700">Bank Cards & PayFast</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 font-medium">
                            Visa / Mastercard / PayPak
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {getTranslation(lang, 'cardDesc')}
                        </p>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-sky-600 shrink-0" />
                  </label>

                </div>
              </div>

              {/* Mobile Account Input for Wallets */}
              {(paymentMethod === 'jazzcash' || paymentMethod === 'easypaisa') && (
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {getTranslation(lang, 'mobileNumber')}
                  </label>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="03001234567"
                    className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 focus:outline-none focus:border-sky-500"
                    required
                  />
                  <p className="text-[10px] text-slate-500 flex items-center space-x-1">
                    <Lock className="w-3 h-3 text-sky-600" />
                    <span>{getTranslation(lang, 'enterMpin')}</span>
                  </p>
                </div>
              )}

              {/* Donor Contact & Receipt Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-slate-500 block mb-1 font-medium">Donor Full Name</label>
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-3 text-xs text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="text-slate-500 block mb-1 font-medium">Email (for PDF Tax Receipt)</label>
                  <input
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-1.5 px-3 text-xs text-slate-800 focus:outline-none focus:border-sky-500 focus:bg-white"
                    required
                  />
                </div>
              </div>

              {/* Anonymous checkbox */}
              <label className="flex items-center space-x-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded border-slate-300 accent-sky-600"
                />
                <span>Make donation anonymous on public patient donor ledger</span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                id="submit-payment-btn"
                className="w-full py-3 px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-md shadow-sky-600/20 transition-all transform active:scale-98 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>
                  Confirm & Pay PKR {effectiveAmount.toLocaleString()}{' '}
                  {isRecurring ? '/ Month' : ''}
                </span>
              </button>

              <p className="text-[10px] text-slate-400 text-center">
                {getTranslation(lang, 'paymentSecurityNotice')}
              </p>

            </form>
          )}

          {/* GATEWAY HANDSHAKE ANIMATION */}
          {step === 'GATEWAY_HANDSHAKE' && (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mx-auto animate-pulse border border-sky-200">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-800 font-serif">
                  Processing Gateway Handshake
                </h4>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  {processingStatusText}
                </p>
              </div>

              {/* Simulated Gateway Payload Info Box */}
              {gatewayPayloadPreview && (
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-left text-[11px] font-mono text-slate-600 max-w-sm mx-auto overflow-x-auto space-y-1">
                  <div className="text-sky-700 font-bold">HMAC Signature & Webhook Verified</div>
                  <div>TxnRef: {gatewayPayloadPreview.pp_TxnRefNo || gatewayPayloadPreview.orderId || gatewayPayloadPreview.basket_id}</div>
                  <div>Gateway: {paymentMethod.toUpperCase()} MWALLET API</div>
                  <div>Lock Status: Awaiting Server Webhook confirmation</div>
                </div>
              )}
            </div>
          )}

          {/* SUCCESS SCREEN */}
          {step === 'SUCCESS' && createdDonation && (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-900 font-serif">
                  JazakAllah Khair! Donation Confirmed
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  PKR {createdDonation.amount.toLocaleString()} successfully transferred to{' '}
                  <strong className="text-slate-800">{patient.hospital}</strong> for {patient.name}.
                </p>
              </div>

              <div className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100 text-xs text-slate-700 space-y-1.5 text-left">
                <div className="flex justify-between">
                  <span className="text-slate-500">Receipt No:</span>
                  <span className="font-mono text-sky-700 font-bold">{createdDonation.receiptNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction ID:</span>
                  <span className="font-mono text-slate-700">{createdDonation.transactionRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Gateway:</span>
                  <span className="uppercase text-slate-800 font-semibold">{createdDonation.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tax Exemption:</span>
                  <span className="text-emerald-700 font-semibold">Clause 61, Part I Eligible</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  id="view-receipt-btn"
                  onClick={() => onSuccess(createdDonation)}
                  className="flex-1 py-3 px-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md shadow-sky-600/20 transition-colors cursor-pointer"
                >
                  <span>View & Download Tax Receipt (PDF)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};


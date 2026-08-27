import React, { useState } from 'react';
import { X, FileCode2, Copy, Check, Smartphone, Key, Server, Database, Shield, ExternalLink } from 'lucide-react';
import { Language } from '../types';

interface DeveloperDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const DeveloperDocsModal: React.FC<DeveloperDocsModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [activeSection, setActiveSection] = useState<'FRAMEWORK' | 'GATEWAYS' | 'DATABASE' | 'APP_STORE'>('FRAMEWORK');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const flutterSampleCode = `// lib/services/jazzcash_service.dart
import 'dart:convert';
import 'package:crypto/crypto.dart';
import 'package:dio/dio.dart';

class JazzCashGatewayService {
  final String merchantId;
  final String password;
  final String saltKey;

  JazzCashGatewayService({
    required this.merchantId,
    required this.password,
    required this.saltKey,
  });

  /// Calculates official HMAC-SHA256 checksum for JazzCash MWALLET API
  String calculateSecureHash(Map<String, String> fields) {
    // 1. Sort keys alphabetically
    final sortedKeys = fields.keys.toList()..sort();
    
    // 2. Concatenate sorted key values with '&'
    final joinedString = sortedKeys
        .where((k) => k != 'pp_SecureHash' && fields[k]!.isNotEmpty)
        .map((k) => fields[k])
        .join('&');
    
    final fullStringToHash = '$saltKey&$joinedString';
    
    // 3. HMAC-SHA256 calculation
    final hmac = Hmac(sha256, utf8.encode(saltKey));
    final digest = hmac.convert(utf8.encode(fullStringToHash));
    return digest.toString().toUpperCase();
  }

  Future<Map<String, dynamic>> initiateMobileAccountPayment({
    required String patientId,
    required int amountPKR,
    required String mobileNumber,
    required String cnicLast6,
  }) async {
    final dio = Dio();
    final txnRef = 'JC-PK-\${DateTime.now().millisecondsSinceEpoch}';
    
    final payload = {
      'pp_Version': '1.1',
      'pp_TxnType': 'MWALLET',
      'pp_Language': 'EN',
      'pp_MerchantID': merchantId,
      'pp_Password': password,
      'pp_ProductID': 'AASRA_CANCER_AID',
      'pp_TxnRefNo': txnRef,
      'pp_Amount': '\${amountPKR * 100}', // in paisas
      'pp_TxnCurrency': 'PKR',
      'pp_TxnDateTime': DateTime.now().toUtc().toIso8601String(),
      'pp_BillReference': 'PAT-$patientId',
      'pp_Description': 'Direct Hospital Cancer Donation',
      'pp_MobileNumber': mobileNumber,
      'pp_CNIC': cnicLast6,
    };

    payload['pp_SecureHash'] = calculateSecureHash(payload);

    final response = await dio.post(
      'https://sandbox.jazzcash.com.pk/Application/API/2.0/Purchase/DoMWalletTransaction',
      data: payload,
      options: Options(headers: {'Content-Type': 'application/json'}),
    );

    return response.data;
  }
}`;

  const reactNativeSampleCode = `// src/services/easypaisa.ts
import axios from 'axios';

export async function initiateEasypaisaPayment(orderId: string, amount: number, mobileAccount: string) {
  const payload = {
    orderId,
    storeId: process.env.EXPO_PUBLIC_EASYPAISA_STORE_ID,
    transactionAmount: amount.toString(),
    transactionType: 'MA', // Mobile Account
    mobileAccountNo: mobileAccount,
    emailAddress: 'donor@aasra.pk',
  };

  const response = await axios.post('/api/donations/initiate', {
    amount,
    paymentMethod: 'easypaisa',
    mobileAccount,
  });

  return response.data;
}`;

  const postgresSchema = `-- PostgreSQL Database Schema for AASRA Cancer Aid
CREATE TABLE users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(32) NOT NULL,
    role VARCHAR(32) DEFAULT 'donor',
    password_hash VARCHAR(255),
    total_donated BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE patients (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_urdu VARCHAR(255),
    age INT NOT NULL,
    gender VARCHAR(16) NOT NULL,
    illness VARCHAR(128) NOT NULL,
    hospital VARCHAR(255) NOT NULL,
    target_amount BIGINT NOT NULL,
    raised_amount BIGINT DEFAULT 0,
    status VARCHAR(32) DEFAULT 'PENDING_REVIEW', -- 'VERIFIED', 'REJECTED'
    mr_number VARCHAR(64) UNIQUE NOT NULL,
    treating_oncologist VARCHAR(255),
    story TEXT,
    deadline_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE donations (
    id VARCHAR(64) PRIMARY KEY,
    transaction_ref VARCHAR(128) UNIQUE NOT NULL,
    receipt_number VARCHAR(64) UNIQUE NOT NULL,
    donor_id VARCHAR(64) REFERENCES users(id),
    patient_id VARCHAR(64) REFERENCES patients(id),
    amount BIGINT NOT NULL,
    currency VARCHAR(8) DEFAULT 'PKR',
    payment_method VARCHAR(32) NOT NULL, -- 'jazzcash', 'easypaisa', 'card'
    status VARCHAR(32) DEFAULT 'PROCESSING', -- 'COMPLETED', 'FAILED'
    is_recurring BOOLEAN DEFAULT FALSE,
    confirmed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_donations_patient ON donations(patient_id);
CREATE INDEX idx_donations_donor ON donations(donor_id);
CREATE INDEX idx_patients_status ON patients(status);`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-sky-100 rounded-3xl overflow-hidden shadow-2xl text-slate-800 my-auto flex flex-col h-[750px] max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-sky-50/80 px-6 py-4 border-b border-sky-100 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center border border-sky-200">
              <FileCode2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 font-serif">
                AASRA Mobile App & Payment Gateway Engineering Specs
              </h2>
              <p className="text-xs text-slate-500">
                Flutter / React Native architecture, JazzCash & Easypaisa credentials, and deployment guides.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white hover:bg-sky-100 text-slate-500 transition-colors border border-sky-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="bg-slate-50/60 px-6 py-2.5 border-b border-sky-100 flex gap-2 shrink-0 overflow-x-auto">
          <button
            onClick={() => setActiveSection('FRAMEWORK')}
            className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeSection === 'FRAMEWORK'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            Flutter vs React Native Decision
          </button>
          <button
            onClick={() => setActiveSection('GATEWAYS')}
            className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeSection === 'GATEWAYS'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            JazzCash & Easypaisa SDK Specs
          </button>
          <button
            onClick={() => setActiveSection('DATABASE')}
            className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeSection === 'DATABASE'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            PostgreSQL Schema & Migrations
          </button>
          <button
            onClick={() => setActiveSection('APP_STORE')}
            className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeSection === 'APP_STORE'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            Play Store & App Store Signing
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-5 text-xs text-slate-600">
          
          {/* SECTION 1: FRAMEWORK DECISION */}
          {activeSection === 'FRAMEWORK' && (
            <div className="space-y-4">
              <div className="p-4 bg-sky-50/70 border border-sky-200 rounded-2xl">
                <h4 className="font-bold text-sky-900 text-sm mb-1 font-serif">
                  Primary Recommendation: Flutter (Dart) with Clean Architecture / BLoC
                </h4>
                <p className="leading-relaxed text-slate-700">
                  For the Pakistan & South Asia market, <strong className="text-slate-900">Flutter</strong> is recommended as the first-choice cross-platform engine for AASRA for 3 critical reasons:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-slate-700">
                  <li><strong className="text-slate-900">Urdu Nastaliq Rendering:</strong> Flutter's Skia/Impeller engine handles complex Arabic/Nastaliq ligatures with pixel-perfect kerning and right-to-left layout without Android OS text truncation bugs.</li>
                  <li><strong className="text-slate-900">Low-End Android Device Optimization:</strong> Runs at consistent 60fps on low-RAM devices (Tecno, Infinix, Samsung Galaxy A04) prevalent across Pakistan.</li>
                  <li><strong className="text-slate-900">Cryptographic Security:</strong> Built-in crypto packages allow local HMAC-SHA256 signing and SSL pinning to defend against MITM attacks.</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-2 text-slate-100">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white">Flutter Mobile Implementation Sample (Dart)</span>
                  <button
                    onClick={() => copyToClipboard(flutterSampleCode, 'flutter')}
                    className="flex items-center space-x-1 text-sky-400 hover:text-sky-300 cursor-pointer"
                  >
                    {copiedKey === 'flutter' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'flutter' ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre className="p-3 bg-slate-950 rounded-xl overflow-x-auto font-mono text-[11px] text-slate-300">
                  {flutterSampleCode}
                </pre>
              </div>
            </div>
          )}

          {/* SECTION 2: GATEWAYS */}
          {activeSection === 'GATEWAYS' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* JazzCash Info */}
                <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-200 space-y-2">
                  <h4 className="font-bold text-rose-900 text-sm">JazzCash Merchant MWALLET & Card API</h4>
                  <p className="text-[11px] text-slate-600">
                    Integration requires Merchant ID, Password, and Salt Key for HMAC-SHA256.
                  </p>
                  <div className="p-2.5 bg-white border border-rose-100 rounded-xl font-mono text-[10px] space-y-1 text-slate-700">
                    <div>Sandbox URL: https://sandbox.jazzcash.com.pk/Application/API/2.0/Purchase/DoMWalletTransaction</div>
                    <div>Production: https://payments.jazzcash.com.pk/Application/API/2.0/Purchase/DoMWalletTransaction</div>
                    <div>Hash Algorithm: HMAC-SHA256 (Sorted Alphabetical Keys)</div>
                  </div>
                </div>

                {/* Easypaisa Info */}
                <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-200 space-y-2">
                  <h4 className="font-bold text-emerald-900 text-sm">Easypaisa Direct API & Hosted Checkout</h4>
                  <p className="text-[11px] text-slate-600">
                    Supports Mobile Account (MA), OTC Tokens, and QR Payments.
                  </p>
                  <div className="p-2.5 bg-white border border-emerald-100 rounded-xl font-mono text-[10px] space-y-1 text-slate-700">
                    <div>Sandbox JS: https://easypaisa.com.pk/easypay/Index.js</div>
                    <div>Store ID: Set via EASYPAISA_STORE_ID</div>
                    <div>Webhook Callback: /api/donations/webhook/easypaisa</div>
                  </div>
                </div>

              </div>

              <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-100 text-slate-700">
                <h4 className="font-bold text-slate-900 mb-1">Webhook Idempotency & Anti-Double-Spend Guarantee</h4>
                <p className="text-slate-600 leading-relaxed">
                  Our backend handles asynchronous IPN/webhooks with cryptographic signature verification. Only after the gateway confirms success is the patient’s raised amount and donor total updated in our database, completely eliminating fraudulent client-side requests.
                </p>
              </div>
            </div>
          )}

          {/* SECTION 3: DATABASE */}
          {activeSection === 'DATABASE' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900">Production PostgreSQL DDL Migration Script</span>
                <button
                  onClick={() => copyToClipboard(postgresSchema, 'pg')}
                  className="flex items-center space-x-1 text-sky-600 hover:text-sky-700 font-semibold cursor-pointer"
                >
                  {copiedKey === 'pg' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'pg' ? 'Copied' : 'Copy SQL'}</span>
                </button>
              </div>

              <pre className="p-4 bg-slate-900 rounded-2xl border border-slate-800 font-mono text-[11px] overflow-x-auto text-slate-300">
                {postgresSchema}
              </pre>
            </div>
          )}

          {/* SECTION 4: APP STORE & PLAY STORE */}
          {activeSection === 'APP_STORE' && (
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-3">
                <h4 className="font-bold text-slate-900 text-sm">Google Play Store Submission Steps</h4>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-600">
                  <li>Generate upload keystore: <code className="text-sky-700 bg-sky-50 px-1 py-0.5 rounded border border-sky-100 font-mono">keytool -genkey -v -keystore upload-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload</code></li>
                  <li>Build signed Android App Bundle (AAB): <code className="text-sky-700 bg-sky-50 px-1 py-0.5 rounded border border-sky-100 font-mono">flutter build appbundle --release</code></li>
                  <li>Upload to Google Play Console under Health / Medical Charity category. Provide NGO exemption certificates.</li>
                </ol>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-3">
                <h4 className="font-bold text-slate-900 text-sm">Apple App Store (iOS) Guidelines</h4>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-600">
                  <li>Guideline 3.2.2 (Charity & Donations): Apps collecting funds for charities must be free and collection must be processed outside Apple In-App Purchase (IAP) via external web flow or SafariViewController.</li>
                  <li>Configure provisioning profiles in Apple Developer account and archive in Xcode.</li>
                </ol>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

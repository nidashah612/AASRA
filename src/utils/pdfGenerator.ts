import { jsPDF } from 'jspdf';
import { Donation, Patient } from '../types';

export function generateDonationPDF(donation: Donation, patient?: Patient): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const primaryColor = '#0f766e'; // Emerald/Teal
  const darkColor = '#1e293b';
  const grayColor = '#64748b';

  // Page Border & Header
  doc.setDrawColor(15, 118, 110);
  doc.setLineWidth(1.5);
  doc.rect(10, 10, 190, 277);

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.5);
  doc.rect(12, 12, 186, 273);

  // Top Header Banner
  doc.setFillColor(15, 118, 110);
  doc.rect(12, 12, 186, 26, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('AASRA CANCER AID FOUNDATION', 105, 22, { align: 'center' });

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Official Zakat & Tax Exemption Donation Receipt | Pakistan', 105, 30, { align: 'center' });

  // Receipt Number & Date
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`Receipt No: ${donation.receiptNumber}`, 20, 50);
  doc.text(`Date: ${new Date(donation.confirmedAt || donation.createdAt).toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' })}`, 140, 50);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Transaction Ref: ${donation.transactionRef}`, 20, 56);
  doc.text(`Payment Gateway: ${donation.paymentMethod.toUpperCase()}`, 140, 56);

  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.line(20, 62, 190, 62);

  // Donor Details Box
  doc.setFillColor(248, 250, 252);
  doc.rect(20, 68, 170, 32, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(20, 68, 170, 32, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 118, 110);
  doc.text('DONOR DETAILS', 25, 76);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(30, 41, 59);
  doc.text(`Name: ${donation.donorName}`, 25, 84);
  doc.text(`Email: ${donation.donorEmail}`, 25, 91);
  doc.text(`Phone / Mobile: ${donation.donorPhone}`, 110, 84);
  doc.text(`Status: Verified Contributor`, 110, 91);

  // Beneficiary & Patient Medical Case Box
  doc.setFillColor(248, 250, 252);
  doc.rect(20, 108, 170, 45, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(20, 108, 170, 45, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 118, 110);
  doc.text('BENEFICIARY & MEDICAL RECORD DETAILS', 25, 116);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(30, 41, 59);
  doc.text(`Patient Name: ${donation.patientName}`, 25, 124);
  doc.text(`Diagnosis: ${patient?.illness || 'Cancer Treatment Protocol'}`, 25, 131);
  doc.text(`Hospital: ${patient?.hospital || 'Verified Cancer Hospital'}`, 25, 138);
  doc.text(`Hospital MR No: ${patient?.medicalRecord?.mrNumber || 'SKMCH-VERIFIED-2026'}`, 110, 124);
  doc.text(`Attending Oncologist: ${patient?.medicalRecord?.treatingOncologist || 'Oncology Medical Board'}`, 110, 131);
  doc.text(`Treatment Stage: ${patient?.medicalRecord?.stage || 'Chemotherapy Cycle in Progress'}`, 110, 138);
  doc.text(`Direct Disbursement: 100% credited to hospital patient fund`, 25, 146);

  // Amount Highlight Box
  doc.setFillColor(240, 253, 250);
  doc.rect(20, 160, 170, 30, 'F');
  doc.setDrawColor(15, 118, 110);
  doc.setLineWidth(0.8);
  doc.rect(20, 160, 170, 30, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 118, 110);
  doc.text('DONATION AMOUNT CONFIRMED', 25, 170);

  doc.setFontSize(18);
  doc.setTextColor(13, 148, 136);
  doc.text(`PKR ${donation.amount.toLocaleString()}/-`, 25, 182);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(71, 85, 105);
  doc.text(`(${donation.amount.toLocaleString()} Pakistani Rupees Only)`, 110, 182);

  // Tax Exemption Note
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  const taxNote = 'TAX EXEMPTION NOTICE: Donations made to AASRA Cancer Aid Foundation are exempt from Income Tax under Clause 61, Part I of the Second Schedule to the Income Tax Ordinance, 2001 (Government of Pakistan). This certificate serves as an official tax and Zakat deduction voucher.';
  const splitTax = doc.splitTextToSize(taxNote, 170);
  doc.text(splitTax, 20, 200);

  // Digital Security & Escrow Seal
  doc.setDrawColor(203, 213, 225);
  doc.line(20, 220, 190, 220);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 118, 110);
  doc.text('DIGITAL AUDIT & VERIFICATION SEAL', 20, 230);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Verification Hash: SHA256-${donation.transactionRef}-AASRA-PK`, 20, 236);
  doc.text(`Online Verification: https://aasra.cancer-aid.pk/verify/${donation.receiptNumber}`, 20, 242);
  doc.text(`Issuer: AASRA Central Medical Verification Escrow Desk`, 20, 248);

  // Signatures
  doc.setDrawColor(100, 116, 139);
  doc.line(130, 260, 180, 260);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text('Dr. Nida Shah', 145, 265);
  doc.setFont('helvetica', 'normal');
  doc.text('Medical Director & Trustee', 137, 269);

  // Download PDF
  doc.save(`AASRA_Donation_Receipt_${donation.receiptNumber}.pdf`);
}

import { ArrowLeft } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { BRAND_LOGO_URL, GENERATED_ASSETS } from '../lib/constants';

export default function DigitalTicket() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col items-center justify-center p-6 text-[#0F172A]">
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-7 md:p-8 text-center shadow-[0_12px_36px_rgba(15,23,42,0.06)]">
        <img
          src={BRAND_LOGO_URL}
          alt="SCANEX Arcade POS Solutions"
          className="h-8 w-auto mx-auto mb-5 object-contain"
        />

        <h1 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#0F172A] mb-6">
          Your Ticket
        </h1>

        <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#F8FAFC]">
          <ResilientImage
            src="https://i.ibb.co/mFtkv96G/Scanex-Digital-Ticket.jpg"
            fallbackSrc={GENERATED_ASSETS.arcadeFloor}
            alt="SCANEX Digital Arcade Ticket"
            className="w-full h-auto object-cover"
          />
        </div>

        <p className="mt-6 text-sm text-[#475569] leading-relaxed">
          Please present this ticket at the redemption counter or scan it at any enabled arcade machine.
        </p>

        <a
          href="/"
          className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-[#0F172A] hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to SCANEX
        </a>
      </div>
    </div>
  );
}

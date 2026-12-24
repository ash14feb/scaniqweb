import { PHONE_DISPLAY, buildWhatsAppUrl } from '../lib/constants';

export default function WhatsAppButton() {
  const href = buildWhatsAppUrl(
    'Hello SCANEX Cashless Systems, I would like to know more about your arcade card readers and POS solutions.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with SCANEX on WhatsApp (${PHONE_DISPLAY})`}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 md:h-13 px-3.5 md:px-4 rounded-full bg-[#25D366] text-[#052E16] shadow-[0_8px_24px_rgba(15,23,42,0.18)] hover:bg-[#22c35e] transition-transform duration-200 hover:scale-[1.03]"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-6 h-6 shrink-0 fill-current"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.15-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.9 2.16.07.15.12.32.02.51-.1.19-.15.32-.29.48-.15.17-.31.38-.44.51-.15.15-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38z" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </a>
  );
}

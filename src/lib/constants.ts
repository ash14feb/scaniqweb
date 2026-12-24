import arcadeFloorImg from '../assets/images/scanex_arcade_floor_1798138151792.jpg';
import serviceInstallImg from '../assets/images/scanex_service_install_1798138152281.jpg';
import hardwareStudioImg from '../assets/images/scanex_hardware_studio_1798138152384.jpg';

export const WHATSAPP_NUMBER = '919986439557';
export const PHONE_DISPLAY = '+91 9986439557';
export const SALES_EMAIL = 'info@scanex.in';
export const CAREERS_EMAIL = 'careers@scanexcardless.com';
export const LOCATION_DISPLAY = 'Bangalore, India';

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const BRAND_LOGO_URL = '/assets/aistudio/scannexlogo-removebg-preview_e7b827c2.png';
export const HERO_BANNER_URL = '/assets/aistudio/WhatsApp_Image_2026-12-22_at_11.33.44_AM_dd5a5b0e.jpeg';

export const GENERATED_ASSETS = {
  arcadeFloor: arcadeFloorImg,
  serviceInstall: serviceInstallImg,
  hardwareStudio: hardwareStudioImg,
} as const;

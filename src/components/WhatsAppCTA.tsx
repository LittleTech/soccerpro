import React from 'react';
import { ChevronRight } from 'lucide-react';
import { WHATSAPP_INVITE_URL } from '../config/site';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.76 14.08c-.24.68-1.39 1.29-1.92 1.37-.49.07-1.12.1-1.8-.11-.42-.13-.95-.31-1.63-.6-2.86-1.24-4.73-4.13-4.87-4.32-.14-.19-1.16-1.55-1.16-2.95 0-1.41.74-2.1 1-2.38.26-.28.57-.35.76-.35.19 0 .38.01.55.01.18 0 .41-.07.64.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.57.17.28.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.3 1.42.29.14.45.12.62-.07.17-.19.72-.84.91-1.13.19-.28.38-.24.64-.14.26.1 1.65.78 1.93.92.29.14.48.21.55.33.07.12.07.69-.17 1.37z" />
  </svg>
);

interface WhatsAppButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  showChevron?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  label = 'Join Our WhatsApp',
  size = 'md',
  fullWidth = false,
  className = '',
  showChevron = true,
}) => {
  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs font-bold gap-1.5',
    md: 'px-5 py-2.5 text-sm font-bold gap-2',
    lg: 'px-6 py-3.5 text-base font-extrabold gap-2.5',
  }[size];

  return (
    <a
      href={WHATSAPP_INVITE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#00D65B] to-[#00B84B] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_22px_rgba(0,200,83,0.32)] transition-all duration-150 hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_28px_rgba(0,200,83,0.45)] active:scale-[0.98] ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <WhatsAppIcon className={size === 'lg' ? 'h-5 w-5 shrink-0' : 'h-4 w-4 shrink-0'} />
      <span>{label}</span>
      {showChevron && <ChevronRight className="h-4 w-4 shrink-0 opacity-90" />}
    </a>
  );
};

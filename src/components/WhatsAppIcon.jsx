import React from 'react';

export default function WhatsAppIcon({ className = 'w-5 h-5', alt = 'WhatsApp' }) {
  return (
    <img
      src="/images/whatsapp-icon.png"
      alt={alt}
      className={`object-contain rounded-md shrink-0 select-none ${className}`}
    />
  );
}

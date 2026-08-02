import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/919829245292?text=${encodeURIComponent('Hello Dr. Pratik Agrawal! I have a question about dental treatments at Agrawal Dental Clinic.')}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="wa-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-110 active:scale-95"
      aria-label="Chat on WhatsApp"
      title="Chat with Dr. Pratik Agrawal on WhatsApp"
    >
      <MessageCircle size={28} fill="#FFFFFF" className="text-[#25D366]" />
    </a>
  );
}

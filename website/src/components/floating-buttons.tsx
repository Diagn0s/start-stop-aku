"use client";

import { Phone, MessageCircle } from "lucide-react";

interface FloatingButtonsProps {
  phone?: string;
  whatsapp?: string;
}

export function FloatingButtons({ phone = "+90 555 123 45 67", whatsapp }: FloatingButtonsProps) {
  const waNumber = (whatsapp || phone).replace(/\D/g, "");

  return (
    <div className="fab-container">
      <a
        href={`tel:${phone.replace(/\s/g, "")}`}
        className="fab-btn fab-phone"
        aria-label="Bizi Arayın"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={`https://wa.me/${waNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-btn fab-whatsapp"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}

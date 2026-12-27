import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onClick }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Keep the hero info strip completely unobstructed at top of page
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Chat with Forge Fitness on WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`floating-wa-pos group fixed z-40 inline-flex h-12 w-12 items-center justify-center border border-[#CAFF33]/75 bg-[#090909]/95 text-[#CAFF33] shadow-[0_8px_28px_rgba(0,0,0,0.6)] backdrop-blur-xs transition-all duration-300 hover:bg-[#CAFF33] hover:text-[#090909] sm:h-12 sm:w-auto sm:gap-2 sm:px-4 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MessageCircle
        className="h-4.5 w-4.5 shrink-0 transition-transform duration-300 group-hover:scale-105"
        strokeWidth={2.2}
      />
      <span className="hidden text-[0.72rem] font-extrabold tracking-[0.12em] uppercase sm:inline">
        WhatsApp
      </span>
    </button>
  );
};


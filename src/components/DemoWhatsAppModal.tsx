import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import type { WhatsAppEnquiryPayload } from '../utils/whatsapp';

interface DemoWhatsAppModalProps {
  payload: WhatsAppEnquiryPayload | null;
  onClose: () => void;
}

export const DemoWhatsAppModal: React.FC<DemoWhatsAppModalProps> = ({ payload, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!payload) return;
    setCopied(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [payload, onClose]);

  if (!payload) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payload.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-wa-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90svh] w-full max-w-lg overflow-y-auto border border-[#2C2C2C] bg-[#121212] text-[#F5F5F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#242424] px-6 py-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#CAFF33] uppercase">
              Demo Mode · WhatsApp Preview
            </p>
            <h3
              id="demo-wa-title"
              className="mt-1.5 text-2xl tracking-tight text-[#F5F5F5]"
            >
              {payload.label}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp preview"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#2E2E2E] text-[#A1A1A1] transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 px-6 py-5">
          <p className="text-sm leading-relaxed text-[#A1A1A1]">
            Because <span className="font-semibold text-[#F5F5F5]">demoMode</span> is enabled in{' '}
            <code className="bg-[#1C1C1C] px-1.5 py-0.5 text-xs text-[#CAFF33]">
              siteConfig.ts
            </code>
            , no external message is sent. On a live site, clicking the button opens WhatsApp
            pre-filled with the message below.
          </p>

          <div className="border border-[#242424] bg-[#0B0B0B] p-4">
            <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#1E1E1E] pb-2 text-xs text-[#A1A1A1]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#F5F5F5]">
                <MessageCircle className="h-3.5 w-3.5 text-[#CAFF33]" />
                +{payload.phoneNumber}
              </span>
              <span className="tracking-wider uppercase">Pre-filled message</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#F5F5F5]">
              {payload.message}
            </pre>
          </div>

          <div className="border border-[#1E1E1E] bg-[#0E0E0E] px-3 py-2 text-[11px] text-[#A1A1A1]">
            <span className="mr-1.5 font-semibold text-[#F5F5F5]">Encoded URL:</span>
            <span className="break-all font-mono text-[10.5px]">{payload.url}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-2.5 border-t border-[#242424] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#2F2F2F] px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#F5F5F5] uppercase transition-colors hover:border-[#CAFF33] hover:text-[#CAFF33]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#CAFF33]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied Message' : 'Copy Message'}
          </button>

          <div className="flex items-center gap-2.5">
            <a
              href={payload.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-[#2F2F2F] px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#A1A1A1] uppercase transition-colors hover:border-[#F5F5F5] hover:text-[#F5F5F5] sm:flex-initial"
            >
              Test Link
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-[#CAFF33] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#090909] uppercase transition-colors hover:bg-[#D8FF63] sm:flex-initial"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

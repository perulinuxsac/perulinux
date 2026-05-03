"use client";
import { useState } from "react";

interface Faq { q: string; a: string; }

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => (
        <div key={i} className="bg-[#0B0B0D] border border-[#2A2B30] rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            className="w-full flex justify-between items-center px-5 py-4 text-left hover:bg-[#15161A] transition-colors"
          >
            <span className="font-medium text-sm pr-4">{faq.q}</span>
            <span
              className="text-[#E8232E] text-xl shrink-0 transition-transform duration-200"
              style={{ transform: openIdx === i ? "rotate(45deg)" : "rotate(0deg)" }}
            >
              +
            </span>
          </button>
          {openIdx === i && (
            <div className="px-5 pb-5 text-[#8A8D94] text-sm leading-relaxed border-t border-[#2A2B30] pt-4">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { Language } from "./Navigation";
import { getTranslation } from "../translations";

export default function FAQ({ language }: { language: Language }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const t = getTranslation(language, "festival").faq;

  return (
    <div className="bg-black py-[120px]">
      <div className="max-w-[720px] mx-auto px-[24px]">
        <h2 className="font-['SF_Pro_Text:Medium',sans-serif] text-[48px] leading-[52px] tracking-[-0.8px] text-white mb-[48px]">
          {t.title}
        </h2>

        <div className="flex flex-col gap-[12px]">
          {t.items.map((faq, i) => (
            <div
              key={i}
              className="border border-[rgba(255,255,255,0.1)] rounded-[6px] overflow-hidden"
              style={{
                backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)"
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-[24px] py-[20px] flex items-center justify-between text-left"
              >
                <h3 className="font-['SF_Pro_Text:Medium',sans-serif] text-[18px] leading-[28px] text-white">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-[20px] h-[20px] text-white transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              {openIndex === i && (
                <div className="px-[24px] pb-[20px]">
                  <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[16px] leading-[24px] text-[rgba(255,255,255,0.6)]">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import type { Variant } from "../App";
import type { Language } from "./Navigation";
import { getTranslation } from "../translations";

export default function FinalCTA({ variant, language }: { variant: Variant; language: Language }) {
  const t = getTranslation(language, variant);

  return (
    <div className="bg-black py-[160px]">
      <div className="max-w-[720px] mx-auto px-[24px] text-center">
        <h2 className="font-['SF_Pro_Text:Medium',sans-serif] text-[56px] leading-[57.68px] tracking-[-0.629px] text-white mb-[32px]">
          {t.finalCTA.headline}
        </h2>
        <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[18px] leading-[26px] tracking-[-0.312px] text-[rgba(255,255,255,0.7)] mb-[48px]">
          {t.finalCTA.subheadline}
        </p>

        <div className="flex items-center justify-center">
          <button className="bg-white rounded-[16777200px] h-[64px] px-[48px] flex items-center justify-center hover:bg-[#e5e5e5] transition-colors">
            <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] leading-[24px] tracking-[-0.312px] text-black">
              {t.hero.cta}
            </p>
          </button>
        </div>

        <div className="mt-[80px]">
          <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[20px] text-[rgba(255,255,255,0.5)]">
            {t.finalCTA.copyright}
          </p>
        </div>
      </div>
    </div>
  );
}
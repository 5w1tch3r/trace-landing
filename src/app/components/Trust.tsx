import type { Variant } from "../App";
import type { Language } from "./Navigation";
import { getTranslation } from "../translations";

export default function Trust({ variant, language }: { variant: Variant; language: Language }) {
  const t = getTranslation(language, variant).trust;

  return (
    <div className="bg-black py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[24px]">
        <div className="max-w-[720px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Text:Medium',sans-serif] text-[48px] leading-[52px] tracking-[-0.8px] text-white">
            {t.title}
          </h2>
        </div>
      </div>
    </div>
  );
}
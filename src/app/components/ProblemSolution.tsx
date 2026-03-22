import type { Variant } from "../App";
import type { Language } from "./Navigation";
import { getTranslation } from "../translations";

export default function ProblemSolution({ variant, language }: { variant: Variant; language: Language }) {
  const t = getTranslation(language, variant);

  return (
    <div className="bg-black py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[24px]">
        {/* Problem - Centered with cards below */}
        <div className="mb-[120px]">
          <div className="max-w-[720px] mx-auto text-center mb-[64px]">
            <div className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[20px] text-[rgba(255,255,255,0.5)] mb-[16px]">
              {t.problem.label}
            </div>
            <h2 className="font-['SF_Pro_Text:Medium',sans-serif] text-[48px] leading-[52px] tracking-[-0.8px] text-white mb-[24px]">
              {t.problem.title}
            </h2>
            <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[18px] leading-[26px] tracking-[-0.312px] text-[rgba(255,255,255,0.7)]">
              {t.problem.description}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-[16px] max-w-[800px] mx-auto">
            {t.problem.items.map((item, i) => (
              <div
                key={i}
                className="border border-[rgba(255,255,255,0.1)] rounded-[6px] px-[24px] py-[20px]"
                style={{
                  backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)"
                }}
              >
                <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] leading-[24px] text-white">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Solution - Reverse layout with content on right, cards on left */}
        <div className="flex gap-[80px] items-start" id="solution">
          <div className="flex-1 flex flex-col gap-[16px]">
            {t.solution.items.map((item, i) => (
              <div
                key={i}
                className="border border-[rgba(255,255,255,0.1)] rounded-[6px] px-[24px] py-[20px]"
                style={{
                  backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)"
                }}
              >
                <div className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] leading-[24px] text-white mb-[4px]">
                  {item.title}
                </div>
                <div className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[20px] text-[rgba(255,255,255,0.6)]">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
          <div className="flex-1">
            <div className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[20px] text-[rgba(255,255,255,0.5)] mb-[16px]">
              {t.solution.label}
            </div>
            <h2 className="font-['SF_Pro_Text:Medium',sans-serif] text-[48px] leading-[52px] tracking-[-0.8px] text-white mb-[24px]">
              {t.solution.title}
            </h2>
            <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[18px] leading-[26px] tracking-[-0.312px] text-[rgba(255,255,255,0.7)]">
              {t.solution.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
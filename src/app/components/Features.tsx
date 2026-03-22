import type { Variant } from "../App";
import type { Language } from "./Navigation";
import { getTranslation } from "../translations";
import RegionalActivity from "../../imports/RegionalActivity";
import PublicSignals from "../../imports/PublicSignals";

export default function Features({ variant, language }: { variant: Variant; language: Language }) {
  const t = getTranslation(language, variant).features;

  // Map feature components to feature items
  const featureComponents = [
    RegionalActivity,      // Feature 01: Market presence
    PublicSignals,         // Feature 02: Public signal analysis
    RegionalActivity       // Feature 03: Reuse RegionalActivity for now
  ];

  return (
    <div className="bg-black py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[24px]">
        {/* Section Title */}
        <div className="mb-[80px]">
          <h2 className="font-['SF_Pro_Text:Medium',sans-serif] text-[48px] leading-[52px] tracking-[-0.8px] text-white">
            {t.title}
          </h2>
        </div>

        {/* Features Grid - Alternating Layout */}
        <div className="flex flex-col gap-[120px]">
          {t.items.map((feature, i) => {
            const isEven = i % 2 === 0;
            const FeatureComponent = featureComponents[i];
            
            return (
              <div
                key={i}
                className={`grid grid-cols-2 gap-[80px] items-center ${
                  isEven ? "" : "grid-flow-dense"
                }`}
              >
                {/* Text Content */}
                <div className={`flex flex-col gap-[24px] ${isEven ? "" : "col-start-2"}`}>
                  <div className="font-['SF_Pro_Text:Medium',sans-serif] text-[11px] leading-[16.5px] tracking-[0.55px] uppercase text-[rgba(255,255,255,0.5)]">
                    Feature {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-['SF_Pro_Text:Medium',sans-serif] text-[32px] leading-[40px] tracking-[-0.5px] text-white">
                    {feature.title}
                  </h3>
                  <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[18px] leading-[26px] tracking-[-0.312px] text-[rgba(255,255,255,0.7)] max-w-[400px]">
                    {feature.description}
                  </p>
                </div>

                {/* Visual - Product Screenshot */}
                <div className={isEven ? "col-start-2" : "col-start-1 row-start-1"}>
                  <div className="w-full h-[577px] overflow-hidden">
                    <FeatureComponent />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
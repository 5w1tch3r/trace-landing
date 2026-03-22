import { useState, useEffect } from "react";
import type { Variant } from "../App";
import type { Language } from "./Navigation";
import { getTranslation } from "../translations";
import imgSignalIcon from "figma:asset/ecddd850c54424f3c88931014847bd525ea60ed9.png";
import imgSearchIcon from "figma:asset/628112e4d767311871bb8a98eabf1dc4afd9b6bc.png";
import imgLocationIcon from "figma:asset/b8cdf982fa43aa72794c75a2d71538a0d2063389.png";
import imgVector from "figma:asset/e6c61adddb70ef726276a3f7abc05ffdda371f58.png";

export default function Hero({ variant, language }: { variant: Variant; language: Language }) {
  const t = getTranslation(language, variant);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Calculate parallax offset for each icon based on mouse position
  const getIconStyle = (baseX: number, baseY: number, intensity: number = 0.02) => {
    const offsetX = (mousePosition.x - window.innerWidth / 2) * intensity;
    const offsetY = (mousePosition.y - window.innerHeight / 2) * intensity;
    
    return {
      transform: `translate(${offsetX}px, ${offsetY}px)`,
      transition: "transform 0.1s ease-out"
    };
  };

  return (
    <div className="bg-black relative pt-[200px] pb-[200px] overflow-visible min-h-[1100px]">
      {/* 3D Icons with mouse tracking */}
      
      {/* Signal Icon - top right */}
      <div 
        className="absolute left-[calc(58.33%+10px)] top-[-50px] w-[471.968px] h-[471.968px] pointer-events-none mix-blend-screen flex items-center justify-center"
        style={getIconStyle(window.innerWidth * 0.58, -50, 0.03)}
      >
        <div className="rotate-[23.38deg] w-[358.992px] h-[358.992px]">
          <img alt="" className="w-full h-full" src={imgSignalIcon} />
        </div>
      </div>

      {/* Search Icon - bottom left */}
      <div 
        className="absolute left-[calc(8.33%+22px)] top-[500px] w-[381px] h-[381px] pointer-events-none mix-blend-screen"
        style={getIconStyle(window.innerWidth * 0.08, 500, 0.025)}
      >
        <img alt="" className="w-full h-full" src={imgSearchIcon} />
      </div>

      {/* Location Icon - bottom right */}
      <div 
        className="absolute left-[calc(58.33%+128px)] top-[520px] w-[470.586px] h-[470.586px] pointer-events-none mix-blend-screen flex items-center justify-center"
        style={getIconStyle(window.innerWidth * 0.65, 520, 0.035)}
      >
        <div className="-scale-y-100 rotate-[-152.78deg] w-[349.442px] h-[349.442px]">
          <img alt="" className="w-full h-full" src={imgLocationIcon} />
        </div>
      </div>

      {/* Vector Icon - top left */}
      <div 
        className="absolute left-[13.14%] top-[80px] w-[269.787px] h-[269.787px] pointer-events-none flex items-center justify-center"
        style={getIconStyle(window.innerWidth * 0.13, 80, 0.02)}
      >
        <div className="-scale-y-100 rotate-[156.89deg] w-full h-full">
          <img alt="" className="w-full h-full" src={imgVector} />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[991px] mx-auto px-[24px] relative z-10">
        <div className="flex flex-col gap-[56px] items-center">
          <div className="flex flex-col gap-[40px] items-center text-center">
            <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-white text-[120px] leading-[116px] tracking-[-6px]">
              <p>KNOW</p>
              <p>BEFORE</p>
              <p>YOU BOOK</p>
            </div>
            <div className="font-['Inter:Regular',sans-serif] text-[20px] leading-[28px] text-white max-w-[626px]">
              <p>Evidence-based insights to decide if an artist is worth</p>
              <p>booking — before you commit.</p>
            </div>
          </div>
          
          <button className="bg-white rounded-[16777200px] h-[64px] px-[48px] flex items-center justify-center hover:bg-[#e5e5e5] transition-colors">
            <p className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] leading-[24px] tracking-[-0.312px] text-black whitespace-nowrap">
              {t.hero.cta}
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
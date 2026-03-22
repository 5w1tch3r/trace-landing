import svgPaths from "./svg-va8cnkg7qc";
import imgVariant5 from "figma:asset/a1d3c2a2883a44a932dd8a51d575f2201ef07820.png";
import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";

function DivFlexBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative w-full">{children}</div>
    </div>
  );
}

function ButtonWFullBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)" }} className="relative rounded-[6px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center p-[25px] relative w-full">{children}</div>
      </div>
    </div>
  );
}
type DivTextSmBackgroundImageProps = {
  text: string;
  text1: string;
};

function DivTextSmBackgroundImage({ text, text1 }: DivTextSmBackgroundImageProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[20px] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap">
        <p className="mb-0">{text}</p>
        <p>{text1}</p>
      </div>
    </div>
  );
}
type DivFontMediumBackgroundImageAndTextProps = {
  text: string;
};

function DivFontMediumBackgroundImageAndText({ text }: DivFontMediumBackgroundImageAndTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
        <p className="leading-[24px]">{text}</p>
      </div>
    </div>
  );
}
type ComponentProps = {
  className?: string;
  variant?: "1" | "2" | "3" | "4" | "5" | "6" | "7";
};

function Component({ className, variant = "1" }: ComponentProps) {
  const is1Or2Or3Or4 = ["1", "2", "3", "4"].includes(variant);
  const is1Or2Or3Or4Or6Or7 = ["1", "2", "3", "4", "6", "7"].includes(variant);
  const is2 = variant === "2";
  const is3 = variant === "3";
  const is3Or4Or7 = ["3", "4", "7"].includes(variant);
  const is4 = variant === "4";
  const is5 = variant === "5";
  const is6 = variant === "6";
  const is6Or7 = ["6", "7"].includes(variant);
  const is7 = variant === "7";
  return (
    <div className={className || `relative ${is6Or7 ? "size-[18px]" : is5 ? "size-[560px]" : is4 ? "h-[19.997px] w-[14.67px]" : is3 ? "h-[19.998px] w-[18.17px]" : is2 ? "h-[20.004px] w-[18.23px]" : "size-[16px]"}`}>
      {is1Or2Or3Or4Or6Or7 && (
        <>
          <div className={`absolute ${is7 ? "inset-[8.33%_16.67%]" : is6 ? "bottom-[12.5%] left-[37.5%] right-[37.5%] top-1/2" : is4 ? "inset-[22.49%_12.5%]" : is3 ? "inset-[23.12%_79.58%_23.12%_8.23%]" : is2 ? "inset-[12.03%_16.67%]" : "inset-[8.33%_8.33%_8.34%_8.33%]"}`} data-name="Vector">
            <div className={`absolute ${is7 ? "inset-[-5%_-6.25%]" : is6 ? "inset-[-11.11%_-16.67%]" : is4 ? "inset-[-4.86%]" : is3 ? "inset-[-6.16%_-29.91%]" : is2 ? "inset-[-4.38%_-5.47%]" : "inset-[-5%]"}`}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is7 ? "0 0 13.5 16.5" : is6 ? "0 0 6 8.25" : is4 ? "0 0 12.0722 12.0722" : is3 ? "0 0 3.53936 12.0755" : is2 ? "0 0 13.4826 16.5207" : "0 0 14.6665 14.6664"}>
                <path d={is7 ? svgPaths.p3fd2d700 : is6 ? svgPaths.p32224780 : is4 ? svgPaths.p1540c680 : is3 ? svgPaths.pcd1c580 : is2 ? svgPaths.pf65ed00 : svgPaths.p4290a20} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={is7 ? "0.8" : is1Or2Or3Or4 ? "0.7" : undefined} strokeWidth={is6Or7 ? "1.5" : is4 ? "1.06969" : is3 ? "1.3249" : is2 ? "1.32927" : "1.33333"} />
              </svg>
            </div>
          </div>
          <div className={`absolute ${is7 ? "inset-[8.33%_16.67%_66.67%_58.33%]" : is6 ? "inset-[8.34%_12.5%_12.5%_12.5%]" : is4 ? "bottom-[34.71%] left-3/4 right-1/4 top-[40.83%]" : is3 ? "inset-[33.72%_67.5%_34.1%_25.31%]" : is2 ? "inset-[31.01%_37.5%_46.21%_37.5%]" : "inset-[20.83%_20.83%_62.5%_62.5%]"}`} data-name="Vector">
            <div className={`absolute ${is7 ? "inset-[-16.67%]" : is6 ? "inset-[-5.26%_-5.56%]" : is4 ? "inset-[-10.94%_-0.53px]" : is3 ? "inset-[-10.29%_-50.72%]" : is2 ? "inset-[-14.59%]" : "inset-[-25%]"}`}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is7 ? "0 0 6 6" : is6 ? "0 0 15 15.7496" : is4 ? "0 0 1.06969 5.96032" : is3 ? "0 0 2.631 7.76078" : is2 ? "0 0 5.88592 5.88592" : "0 0 4 4"}>
                <path d={is7 ? svgPaths.p28bf0de0 : is6 ? svgPaths.p3993c80 : is4 ? "M0.534844 5.42548V0.534844" : is3 ? svgPaths.p2003500 : is2 ? svgPaths.p2bb2a100 : svgPaths.p17db7800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={is7 ? "0.8" : is1Or2Or3Or4 ? "0.7" : undefined} strokeWidth={is6Or7 ? "1.5" : is4 ? "1.06969" : is3 ? "1.3249" : is2 ? "1.32927" : "1.33333"} />
              </svg>
            </div>
          </div>
        </>
      )}
      {is3Or4Or7 && (
        <>
          <div className={`absolute ${is7 ? "inset-[37.5%_58.33%_62.5%_33.33%]" : is4 ? "inset-[28.6%_45.83%_34.71%_54.17%]" : "inset-[42.43%_41.66%_42.43%_41.67%]"}`} data-name="Vector">
            <div className={`absolute ${is7 ? "inset-[-0.75px_-50%]" : is4 ? "inset-[-7.29%_-0.53px]" : "inset-[-21.87%]"}`}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is7 ? "0 0 3 1.5" : is4 ? "0 0 1.06969 8.40564" : "0 0 4.35355 4.35355"}>
                <path d={is7 ? "M2.25 0.75H0.75" : is4 ? "M0.534844 7.87079V0.534844" : svgPaths.p9653480} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={is7 ? "0.8" : "0.7"} strokeWidth={is7 ? "1.5" : is4 ? "1.06969" : "1.3249"} />
              </svg>
            </div>
          </div>
          <div className={`absolute ${is7 ? "inset-[54.17%_33.33%_45.83%_33.33%]" : is4 ? "inset-[56.11%_66.67%_34.72%_33.33%]" : "inset-[34.1%_25.31%_33.72%_67.5%]"}`} data-name="Vector">
            <div className={`absolute ${is7 ? "inset-[-0.75px_-12.5%]" : is4 ? "inset-[-29.16%_-0.53px]" : "inset-[-10.29%_-50.72%]"}`}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is7 ? "0 0 7.5 1.5" : is4 ? "0 0 1.06969 2.90367" : "0 0 2.631 7.76078"}>
                <path d={is7 ? "M6.75 0.75H0.75" : is4 ? "M0.534844 2.36883V0.534844" : svgPaths.p1384f660} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={is7 ? "0.8" : "0.7"} strokeWidth={is7 ? "1.5" : is4 ? "1.06969" : "1.3249"} />
              </svg>
            </div>
          </div>
        </>
      )}
      {["3", "7"].includes(variant) && (
        <div className={`absolute ${is7 ? "inset-[70.83%_33.33%_29.17%_33.33%]" : "inset-[23.12%_8.23%_23.5%_79.58%]"}`} data-name="Vector">
          <div className={`absolute ${is7 ? "inset-[-0.75px_-12.5%]" : "inset-[-6.21%_-29.91%]"}`}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox={is7 ? "0 0 7.5 1.5" : "0 0 3.53936 11.9998"}>
              <path d={is7 ? "M6.75 0.75H0.75" : svgPaths.p83a000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={is7 ? "0.8" : "0.7"} strokeWidth={is7 ? "1.5" : "1.3249"} />
            </svg>
          </div>
        </div>
      )}
      {is5 && <img alt="" className="absolute block max-w-none size-full" height="560" src={imgVariant5} width="560" />}
    </div>
  );
}

export default function ChooseAnAreaToReview() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Choose an area to review">
      <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] gap-[8px] items-center left-[24px] pb-[20px] pt-[12px] px-[12px] rounded-[16777200px] to-[#0a0a0a] top-[124px] via-1/2 via-[#0f0f0f] w-[76px]" data-name="aside.fixed">
        <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Home tab">
          <Component className="overflow-clip relative shrink-0 size-[18px]" variant="6" />
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Reports tab">
          <Component className="overflow-clip relative shrink-0 size-[18px]" variant="7" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[24px] rounded-[16777200px] size-[80px] top-[24px]" data-name="Go to search artist page">
        <div className="max-w-[80px] relative shrink-0 size-[80px]" data-name="TRACE logo">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgTraceLogo} />
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-start min-h-[799px] relative shrink-0 w-full" data-name="div.min-h-screen">
        <div className="content-stretch flex items-start justify-center min-h-[799px] relative shrink-0 w-full" data-name="div.relative">
          <div className="absolute content-stretch flex flex-col inset-0 items-start justify-center" data-name="div.fixed">
            <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative w-full" data-name="div.hidden">
              <div className="bg-black flex-[1_0_0] h-full min-h-px min-w-px" data-name="div.bg-black" />
              <div className="bg-gradient-to-b flex-[1_0_0] from-[#1a1a1a] h-full min-h-px min-w-px to-[#0a0a0a] via-1/2 via-[#0f0f0f]" data-name="div.bg-gradient-to-b" />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] isolate items-start min-h-[799px] min-w-px relative self-stretch" data-name="div.relative">
            <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-h-[799px] min-w-px relative z-[2]" data-name="div.w-full">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-[799px] min-w-px relative w-full" data-name="div.relative">
                <div className="content-stretch flex flex-col items-start max-w-[448px] relative shrink-0 w-[448px]" data-name="div.relative">
                  <div className="h-[664.4px] relative shrink-0 w-full" data-name="div">
                    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 right-0 top-0" data-name="div.mb-8">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.mb-3">
                        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.5)] w-full">
                          <p className="leading-[20px]">Artist</p>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="div.flex">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="h2.tracking-tight">
                          <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.6px] whitespace-nowrap">
                            <p className="leading-[28.8px]">Andrii</p>
                          </div>
                        </div>
                        <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[36px]" data-name="Edit artist name">
                          <Component className="overflow-clip relative shrink-0 size-[16px]" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[100px]" data-name="h1.mb-2">
                      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-white tracking-[-0.8px] whitespace-nowrap">
                        <p className="leading-[38.4px]">Choose an area to review</p>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[146.4px]" data-name="p.text-sm">
                      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] whitespace-nowrap">
                        <p className="leading-[20px]">Pick what you need right now. You can explore other areas later.</p>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 right-0 top-[190.4px]" data-name="div.space-y-3">
                      <ButtonWFullBackgroundImage>
                        <DivFlexBackgroundImage>
                          <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[18.23px]" data-name="svg.lucide:margin">
                            <Component className="h-[20.004px] overflow-clip relative shrink-0 w-[18.23px]" variant="2" />
                          </div>
                          <div className="content-stretch flex flex-col gap-[4px] items-start min-w-[363.7699890136719px] relative shrink-0 w-[363.77px]" data-name="div">
                            <DivFontMediumBackgroundImageAndText text="Regional activity" />
                            <DivTextSmBackgroundImage text="Where and how often the artist performs in a specific" text1="country." />
                          </div>
                        </DivFlexBackgroundImage>
                      </ButtonWFullBackgroundImage>
                      <ButtonWFullBackgroundImage>
                        <DivFlexBackgroundImage>
                          <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[18.17px]" data-name="svg.lucide:margin">
                            <Component className="h-[19.998px] overflow-clip relative shrink-0 w-[18.17px]" variant="3" />
                          </div>
                          <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[369px]" data-name="div">
                            <DivFontMediumBackgroundImageAndText text="Public signals" />
                            <DivTextSmBackgroundImage text="Statements, controversy, or public scrutiny linked to the" text1="artist." />
                          </div>
                        </DivFlexBackgroundImage>
                      </ButtonWFullBackgroundImage>
                      <ButtonWFullBackgroundImage>
                        <DivFlexBackgroundImage>
                          <div className="content-stretch flex flex-col h-[22px] items-start pt-[2px] relative shrink-0 w-[14.67px]" data-name="svg.lucide:margin">
                            <Component className="h-[19.997px] overflow-clip relative shrink-0 w-[14.67px]" variant="4" />
                          </div>
                          <div className="content-stretch flex flex-col gap-[4px] items-start min-w-[367.3299865722656px] relative shrink-0 w-[367.33px]" data-name="div">
                            <DivFontMediumBackgroundImageAndText text="Full report" />
                            <DivTextSmBackgroundImage text="Combined regional activity and public signals with a" text1="decision-ready summary." />
                          </div>
                        </DivFlexBackgroundImage>
                      </ButtonWFullBackgroundImage>
                    </div>
                    <div className="absolute content-stretch flex gap-[12px] items-center left-0 right-0 top-[600.4px]" data-name="div.mt-8">
                      <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-center justify-center min-w-[124px] px-[45.41px] relative rounded-[16777200px] shrink-0" data-name="button.rounded-full">
                        <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                          <p className="leading-[24px]">Back</p>
                        </div>
                      </div>
                      <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[64px] items-center justify-center min-h-px min-w-px opacity-40 relative rounded-[16777200px]" data-name="button.flex-1">
                        <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center whitespace-nowrap">
                          <p className="leading-[24px]">Continue</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-[1_0_0] h-full min-h-px min-w-px relative z-[1]" data-name="div.hidden">
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center px-[40px] py-[64px] relative size-full">
                  <div className="content-stretch flex flex-col items-start max-h-[560px] max-w-[560px] mix-blend-screen overflow-clip relative shrink-0" data-name="Choose icon">
                    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[560px]" data-name="glossy-map-pin.svg fill">
                      <Component className="overflow-clip relative shrink-0 size-[560px]" variant="5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
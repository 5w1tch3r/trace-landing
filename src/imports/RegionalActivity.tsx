import svgPaths from "./svg-m11mdtmdqk";
import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
import imgLocationIcon from "figma:asset/b8cdf982fa43aa72794c75a2d71538a0d2063389.png";

function ButtonWFull({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] h-[64px] relative rounded-[16777200px] shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">{children}</div>
      </div>
    </div>
  );
}

function Frame1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[18px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">{children}</g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px overflow-clip relative w-[16px]">
      <div className="absolute inset-[37.5%_20.83%_33.33%_20.83%]" data-name="Vector">
        <div className="absolute inset-[-14.29%_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 6">
            <path d={svgPaths.p21fe6c00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}
type DivMbTextProps = {
  text: string;
};

function DivMbText({ text }: DivMbTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.5)] tracking-[0.55px] uppercase w-full">
        <p className="leading-[16.5px]">{text}</p>
      </div>
    </div>
  );
}

export default function RegionalActivity() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Regional activity">
      <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] gap-[8px] items-center left-[24px] pb-[20px] pt-[12px] px-[12px] rounded-[16777200px] to-[#0a0a0a] top-[124px] via-1/2 via-[#0f0f0f] w-[76px]" data-name="aside.fixed">
        <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Home tab">
          <Frame1>
            <path d={svgPaths.pb56cd00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.pdd08040} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </Frame1>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Reports tab">
          <Frame1>
            <path d={svgPaths.p3a382d00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d={svgPaths.p678c080} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M7.5 6.75H6" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M12 9.75H6" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M12 12.75H6" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
          </Frame1>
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
                  <div className="h-[483.4px] relative shrink-0 w-full" data-name="div">
                    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 right-0 top-0" data-name="div.mb-12">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.mb-3">
                        <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.5)] w-full">
                          <p className="leading-[20px]">Artist</p>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="div.flex">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="h2.tracking-tight">
                          <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.6px] whitespace-nowrap">
                            <p className="leading-[28.8px]">Molly</p>
                          </div>
                        </div>
                        <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[36px]" data-name="Edit artist name">
                          <div className="relative shrink-0 size-[16px]" data-name="Frame">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                              <g clipPath="url(#clip0_1_770)" id="Frame">
                                <path d={svgPaths.p1ba32a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="1.33333" />
                                <path d="M10 3.33333L12.6667 6" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="1.33333" />
                              </g>
                              <defs>
                                <clipPath id="clip0_1_770">
                                  <rect fill="white" height="16" width="16" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[116px]" data-name="h1.mb-6">
                      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-white tracking-[-0.8px] whitespace-nowrap">
                        <p className="leading-[38.4px]">Check performances by country</p>
                      </div>
                    </div>
                    <div className="absolute h-[305px] left-0 right-0 top-[178.4px]" data-name="div.space-y-6">
                      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 right-0 top-0" data-name="div">
                        <DivMbText text="Countries (max 5)" />
                        <ButtonWFull>
                          <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0" data-name="span.truncate">
                            <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                              <p className="leading-[24px]">Russia, Belarus</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col h-[16px] items-start pl-[8px] relative shrink-0 w-[24px]" data-name="svg.w-4:margin">
                            <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0 size-[16px]" data-name="svg.w-4">
                              <Frame />
                            </div>
                          </div>
                        </ButtonWFull>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-0 right-0 top-[124.5px]" data-name="div">
                        <DivMbText text="Time range" />
                        <ButtonWFull>
                          <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
                            <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                              <p className="leading-[24px]">Last 5 years</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col h-[16px] items-start pl-[8px] relative shrink-0 w-[24px]" data-name="svg.w-4:margin">
                            <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0 size-[16px]" data-name="svg.w-4">
                              <Frame />
                            </div>
                          </div>
                        </ButtonWFull>
                      </div>
                      <div className="absolute content-stretch flex gap-[12px] items-center left-0 right-0 top-[241px]" data-name="div.flex">
                        <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-center justify-center min-w-[124px] px-[45.41px] relative rounded-[16777200px] shrink-0" data-name="button.rounded-full">
                          <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                            <p className="leading-[24px]">Back</p>
                          </div>
                        </div>
                        <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[64px] items-center justify-center min-h-px min-w-px relative rounded-[16777200px]" data-name="button.flex-1">
                          <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center whitespace-nowrap">
                            <p className="leading-[24px]">Continue</p>
                          </div>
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
                  <div className="max-h-[400px] max-w-[400px] mix-blend-screen relative shrink-0 size-[400px]" data-name="Location icon">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLocationIcon} />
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
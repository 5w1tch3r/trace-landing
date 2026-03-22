import svgPaths from "./svg-ciamnnua9r";
import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
import imgSearchIcon from "figma:asset/628112e4d767311871bb8a98eabf1dc4afd9b6bc.png";

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start px-[24px] relative w-full">{children}</div>
    </div>
  );
}
type InputWFullProps = {
  text: string;
};

function InputWFull({ children, text }: React.PropsWithChildren<InputWFullProps>) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[24px] py-[22.5px] relative w-full">
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full">
            <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.4)] tracking-[-0.312px] w-full">
              <p className="leading-[normal]">{text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[18px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">{children}</g>
      </svg>
    </div>
  );
}
type LabelBlockTextProps = {
  text: string;
};

function LabelBlockText({ text }: LabelBlockTextProps) {
  return (
    <Wrapper>
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.5)] tracking-[0.55px] uppercase w-full">
        <p className="leading-[16.5px]">{text}</p>
      </div>
    </Wrapper>
  );
}

export default function ReviewArtistsFootprint() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Review artists  footprint">
      <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] gap-[8px] items-center left-[24px] pb-[20px] pt-[12px] px-[12px] rounded-[16777200px] to-[#0a0a0a] top-[124px] via-1/2 via-[#0f0f0f] w-[76px]" data-name="aside.fixed">
        <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Home tab">
          <Frame>
            <path d={svgPaths.pb56cd00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.pdd08040} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </Frame>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Reports tab">
          <Frame>
            <path d={svgPaths.p3a382d00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d={svgPaths.p678c080} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M7.5 6.75H6" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M12 9.75H6" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M12 12.75H6" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
          </Frame>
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
              <div className="flex-[1_0_0] min-h-[799px] min-w-px relative w-full" data-name="div.relative">
                <div className="flex flex-row items-center justify-center min-h-[inherit] size-full">
                  <div className="content-stretch flex items-center justify-center min-h-[inherit] pb-[127.32px] pt-[126.66px] relative size-full">
                    <div className="content-stretch flex flex-col items-start max-w-[448px] relative shrink-0 w-[448px]" data-name="div.relative">
                      <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="div.content-stretch">
                        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="div.content-stretch">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="p.font-semibold">
                            <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[57.68px] not-italic relative shrink-0 text-[56px] text-white tracking-[-0.629px] w-full whitespace-pre-wrap">
                              <p className="mb-0">{`Review artists `}</p>
                              <p>footprint</p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="p.font-normal">
                            <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[26px] not-italic relative shrink-0 text-[18px] text-[rgba(255,255,255,0.7)] tracking-[-0.312px] w-full">
                              <p className="mb-0">Understand exposure, controversy, and activity</p>
                              <p>before making a booking decision.</p>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="form.content-stretch">
                          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="div.w-full">
                            <LabelBlockText text="Artist name" />
                            <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-start justify-center relative rounded-[16777200px] shrink-0 w-full" data-name="div.relative">
                              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px overflow-clip relative rounded-[16777200px] w-full" data-name="div.flex">
                                <InputWFull text="Search artist name…" />
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="div.w-full:margin">
                            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="div.w-full">
                              <LabelBlockText text="Link" />
                              <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-start justify-center relative rounded-[16777200px] shrink-0 w-full" data-name="div.relative">
                                <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px overflow-clip relative rounded-[16777200px] w-full" data-name="div.flex">
                                  <InputWFull text="Spotify, Instagram, RA, Wikipedia…" />
                                </div>
                              </div>
                              <Wrapper>
                                <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.5)] w-full">
                                  <p className="leading-[16px]">Use a link if the artist name is ambiguous.</p>
                                </div>
                              </Wrapper>
                            </div>
                          </div>
                          <div className="bg-white content-stretch flex flex-col h-[64px] items-start opacity-40 py-[20px] relative rounded-[16777200px] shrink-0 w-full" data-name="button.bg-white">
                            <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="p.font-medium">
                              <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.312px] whitespace-nowrap">
                                <p className="leading-[24px]">Continue</p>
                              </div>
                            </div>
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
                  <div className="max-h-[420px] max-w-[620px] mix-blend-screen relative shrink-0 size-[420px]" data-name="Search icon">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSearchIcon} />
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
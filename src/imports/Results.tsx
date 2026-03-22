import clsx from "clsx";
import svgPaths from "./svg-05zd49adgr";
import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
import imgAndrii from "figma:asset/52b4c2413c7fc2e43581c35347f30730707a096d.png";
import imgResidentAdvisor from "figma:asset/30fd70fc90f5c2c706a40c912c31cc763641c58e.png";
type Wrapper4Props = {
  additionalClassNames?: string;
};

function Wrapper4({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper4Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">{children}</div>
    </div>
  );
}

function Wrapper3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[16px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        {children}
      </svg>
    </div>
  );
}

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[64px] py-[48px] relative w-full">{children}</div>
      </div>
    </div>
  );
}
type ButtonInlineFlexProps = {
  additionalClassNames?: string;
};

function ButtonInlineFlex({ children, additionalClassNames = "" }: React.PropsWithChildren<ButtonInlineFlexProps>) {
  return (
    <div className={clsx("flex-[1_0_0] h-[39px] min-h-px min-w-px relative rounded-[16px]", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[9px] py-[5px] relative size-full">{children}</div>
      </div>
    </div>
  );
}

function Frame3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[18px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">{children}</g>
      </svg>
    </div>
  );
}

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <Wrapper3>
      <g id="Frame">{children}</g>
    </Wrapper3>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 w-[217.29px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pl-[20px] relative w-full">
        <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] whitespace-nowrap">
          <p className="decoration-solid leading-[24px] underline">{children}</p>
        </div>
        <Frame2 />
      </div>
    </div>
  );
}
type H3FontSemiboldTextProps = {
  text: string;
  additionalClassNames?: string;
};

function H3FontSemiboldText({ text, additionalClassNames = "" }: H3FontSemiboldTextProps) {
  return (
    <div className={clsx("content-stretch flex flex-col items-start relative", additionalClassNames)}>
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[28px] text-white tracking-[-0.7px] w-full">
        <p className="leading-[42px]">{text}</p>
      </div>
    </div>
  );
}

function AInlineBlock1() {
  return (
    <div className="content-stretch flex items-center pl-[20px] relative shrink-0 w-[217.29px]">
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] whitespace-nowrap">
        <p className="decoration-solid leading-[24px] underline">{`Festival lineup `}</p>
      </div>
      <Frame2 />
    </div>
  );
}

function AInlineBlock() {
  return <Wrapper>{`Press `}</Wrapper>;
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[15px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Frame">
          <path d="M4.375 4.375H10.625V10.625" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.25" />
          <path d="M4.375 10.625L10.625 4.375" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}
type DivText1Props = {
  text: string;
};

function DivText1({ text }: DivText1Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.65)] w-full">
        <p className="leading-[26px]">{text}</p>
      </div>
    </div>
  );
}
type DivTextProps = {
  text: string;
};

function DivText({ text }: DivTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] w-full">
        <p className="leading-[26px]">{text}</p>
      </div>
    </div>
  );
}
type Text2Props = {
  text: string;
};

function Text2({ text }: Text2Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[302.31px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap">
        <p className="leading-[30px]">{text}</p>
      </div>
    </div>
  );
}
type DivFontSemiboldTextProps = {
  text: string;
};

function DivFontSemiboldText({ text }: DivFontSemiboldTextProps) {
  return (
    <Wrapper4 additionalClassNames="w-[302.31px]">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white whitespace-nowrap">
        <p className="leading-[30px]">{text}</p>
      </div>
    </Wrapper4>
  );
}

function DivWFull() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[198.39px]">
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.5)] tracking-[0.55px] uppercase whitespace-nowrap">
        <p className="leading-[16.5px]">{`Where & When`}</p>
      </div>
    </div>
  );
}
type DivFontMediumTextProps = {
  text: string;
  additionalClassNames?: string;
};

function DivFontMediumText({ text, additionalClassNames = "" }: DivFontMediumTextProps) {
  return (
    <div className={clsx("content-stretch flex flex-col items-start relative self-stretch shrink-0", additionalClassNames)}>
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.5)] tracking-[0.55px] uppercase whitespace-nowrap">
        <p className="leading-[16.5px]">{text}</p>
      </div>
    </div>
  );
}
type SpanMtProps = {
  text: string;
  text1: string;
  text2: string;
};

function SpanMt({ text, text1, text2 }: SpanMtProps) {
  return (
    <div className="content-stretch flex font-['SF_Pro_Text:Regular',sans-serif] gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-[16px] tracking-[-0.2px] w-full whitespace-nowrap">
      <div className="flex flex-col justify-center relative shrink-0 text-white">
        <p className="leading-[24px]">{text}</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[rgba(255,255,255,0.45)]">
        <p className="leading-[24px]">{text1}</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-white">
        <p className="leading-[24px]">{text2}</p>
      </div>
    </div>
  );
}
type SpanBlockTextProps = {
  text: string;
};

function SpanBlockText({ text }: SpanBlockTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[42px] text-white tracking-[-1.05px] w-full">
        <p className="leading-[63px]">{text}</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <Wrapper1>
      <path d="M12 10L8 6L4 10" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="1.33333" />
    </Wrapper1>
  );
}
type DivFontNormalTextProps = {
  text: string;
};

function DivFontNormalText({ text }: DivFontNormalTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.5)] w-full">
        <p className="leading-[21px]">{text}</p>
      </div>
    </div>
  );
}
type AInlineFlexTextProps = {
  text: string;
  additionalClassNames?: string;
};

function AInlineFlexText({ text, additionalClassNames = "" }: AInlineFlexTextProps) {
  return (
    <div className={clsx("content-stretch flex items-center relative shrink-0", additionalClassNames)}>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.85)] whitespace-nowrap">
        <p className="decoration-solid leading-[24px] underline">{text}</p>
      </div>
      <div className="relative shrink-0 size-[14px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
          <g id="Frame">
            <path d={svgPaths.p33b0c200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.85" strokeWidth="1.16667" />
            <path d={svgPaths.p22ad4980} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.85" strokeWidth="1.16667" />
          </g>
        </svg>
      </div>
    </div>
  );
}
type Text1Props = {
  text: string;
};

function Text1({ text }: Text1Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.9)] w-full">
        <p className="leading-[24px]">{text}</p>
      </div>
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.5)] tracking-[0.55px] uppercase w-full">
        <p className="leading-[16.5px]">{text}</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <Wrapper3>
      <g clipPath="url(#clip0_1_770)" id="Frame">
        <path d={svgPaths.p1ba32a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="1.33333" />
        <path d="M10 3.33333L12.6667 6" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" strokeWidth="1.33333" />
      </g>
      <defs>
        <clipPath id="clip0_1_770">
          <rect fill="white" height="16" width="16" />
        </clipPath>
      </defs>
    </Wrapper3>
  );
}

export default function Results() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Results">
      <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] gap-[8px] items-center left-[24px] pb-[20px] pt-[12px] px-[12px] rounded-[16777200px] to-[#0a0a0a] top-[124px] via-1/2 via-[#0f0f0f] w-[76px]" data-name="aside.fixed">
        <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Home tab">
          <Frame3>
            <path d={svgPaths.pb56cd00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.pdd08040} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </Frame3>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Reports tab">
          <Frame3>
            <path d={svgPaths.p3a382d00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d={svgPaths.p678c080} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M7.5 6.75H6" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M12 9.75H6" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M12 12.75H6" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
          </Frame3>
          <div className="absolute bg-[#ff4d4f] right-[6px] rounded-[16777200px] size-[8px] top-[6px]" data-name="span.absolute" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[24px] rounded-[16777200px] size-[80px] top-[24px]" data-name="Go to search artist page">
        <div className="max-w-[80px] relative shrink-0 size-[80px]" data-name="TRACE logo">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgTraceLogo} />
          </div>
        </div>
      </div>
      <div className="bg-black h-[2202px] relative shrink-0 w-full" data-name="div.h-screen">
        <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col items-start justify-center px-[124px] relative size-full">
            <div className="flex-[1_0_0] max-w-[1480px] min-h-px min-w-px relative w-full" data-name="div.h-full">
              <div className="flex flex-col justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] p-[40px] relative size-full">
                  <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="div.grid">
                    <div className="absolute h-[2122px] inset-[0_950px_0_0] pointer-events-none">
                      <div className="h-[703px] overflow-auto pointer-events-auto sticky top-0" data-name="div.self-start">
                        <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] gap-[8px] items-start left-0 pb-[56px] pt-[48px] px-[48px] right-[8px] rounded-[24px] to-[#0a0a0a] top-0 via-1/2 via-[#0f0f0f]" data-name="div.mb-8">
                          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="div.flex">
                            <div className="content-stretch flex flex-col h-[204px] items-start pb-[20px] relative shrink-0 w-[184px]" data-name="div.mb-5:margin">
                              <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[16777200px] shrink-0 size-[184px]" data-name="div.mb-5">
                                <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Andrii">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAndrii} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex gap-[11.99px] items-center relative shrink-0" data-name="div.flex">
                              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="h1.font-semibold">
                                <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-white tracking-[-0.8px] whitespace-nowrap">
                                  <p className="leading-[48px]">Andrii</p>
                                </div>
                              </div>
                              <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[40px]" data-name="Change artist">
                                <Frame />
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-start pb-[24px] pt-[16px] relative shrink-0" data-name="div.mb-6:margin">
                              <div className="content-stretch flex items-center relative shrink-0" data-name="div.mb-6">
                                <div className="content-stretch flex items-start relative shrink-0" data-name="a.inline-flex">
                                  <div className="relative shrink-0 size-[40px]" data-name="Resident Advisor">
                                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgResidentAdvisor} />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="div.flex">
                            <div className="bg-[rgba(255,255,255,0.08)] h-[48px] relative rounded-[20px] shrink-0 w-full" data-name="div.text-muted-foreground">
                              <div className="flex flex-row items-center justify-center size-full">
                                <div className="content-stretch flex items-center justify-center p-[4px] relative size-full">
                                  <ButtonInlineFlex additionalClassNames="bg-[rgba(255,255,255,0.1)]">
                                    <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                                      <p className="leading-[24px]">About</p>
                                    </div>
                                  </ButtonInlineFlex>
                                  <ButtonInlineFlex>
                                    <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-center whitespace-nowrap">
                                      <p className="leading-[24px]">Biography</p>
                                    </div>
                                  </ButtonInlineFlex>
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="div.flex-1:margin">
                              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="div.space-y-6">
                                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="div">
                                  <Text text="Real name" />
                                  <Text1 text="Andrii (public profile)" />
                                </div>
                                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="div">
                                  <Text text="Aliases" />
                                  <Text1 text="Andrii Official, Andrii Live, Andrii Project" />
                                </div>
                                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="div">
                                  <Text text="Born country" />
                                  <Text1 text="United Kingdom 🇬🇧" />
                                </div>
                                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="div">
                                  <Text text="Base country" />
                                  <Text1 text="Russia 🇷🇺" />
                                </div>
                                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="div">
                                  <Text text="Links" />
                                  <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="div.mt-2">
                                    <AInlineFlexText text="Instagram" additionalClassNames="gap-[4px]" />
                                    <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.45)] whitespace-nowrap">
                                      <p className="leading-[24px]">·</p>
                                    </div>
                                    <AInlineFlexText text="Facebook" additionalClassNames="gap-[4.01px]" />
                                    <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.45)] whitespace-nowrap">
                                      <p className="leading-[24px]">·</p>
                                    </div>
                                    <AInlineFlexText text="Website" additionalClassNames="gap-[4px]" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[482px] max-h-[703px] pr-[8px] right-0 top-0" data-name="div.min-h-0">
                      <div className="bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] items-start overflow-clip relative rounded-[24px] shrink-0 to-[#0a0a0a] via-1/2 via-[#0f0f0f] w-full" data-name="div.bg-gradient-to-b">
                        <Wrapper2>
                          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative" data-name="div.flex-1">
                            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="div.flex">
                              <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="h3.font-semibold">
                                <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[28px] text-white tracking-[-0.7px] whitespace-nowrap">
                                  <p className="leading-[42px]">Regional Activity</p>
                                </div>
                              </div>
                              <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[40px]" data-name="Edit regional activity settings">
                                <Frame />
                              </div>
                            </div>
                            <DivFontNormalText text="Shows documented live performances by region to assess market exposure." />
                          </div>
                          <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[40px]" data-name="Toggle regional activity section">
                            <Frame1 />
                          </div>
                        </Wrapper2>
                        <div className="h-[1043px] relative shrink-0 w-full" data-name="div.px-16">
                          <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[64px] right-[64px] top-0" data-name="h2.font-semibold">
                            <SpanBlockText text="Russia 🇷🇺" />
                            <SpanMt text="Restricted market" text1="·" text2="4 documented performances" />
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[64px] right-[64px] top-[143px]" data-name="div">
                            <div className="content-stretch flex gap-[32px] h-[17px] items-start justify-center relative shrink-0 w-full" data-name="div.grid">
                              <DivFontMediumText text="Event Name" additionalClassNames="w-[302.31px]" />
                              <DivWFull />
                              <DivFontMediumText text="Evidence" additionalClassNames="pl-[20px] w-[217.29px]" />
                            </div>
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.space-y-0">
                              <div className="content-stretch flex gap-[32px] items-start justify-center pb-[25px] pt-[24px] relative shrink-0 w-full" data-name="div.grid">
                                <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
                                <DivFontSemiboldText text="Theater" />
                                <Wrapper4 additionalClassNames="w-[198.39px]">
                                  <DivText text="Saint Petersburg, Russia 🇷🇺" />
                                  <DivText1 text="10 January 2024" />
                                </Wrapper4>
                                <Wrapper>{`Venue archive `}</Wrapper>
                              </div>
                              <div className="content-stretch flex gap-[32px] items-start justify-center pb-[25px] pt-[24px] relative shrink-0 w-full" data-name="div.grid">
                                <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
                                <DivFontSemiboldText text="Kazan Concert Hall" />
                                <Wrapper4 additionalClassNames="w-[198.39px]">
                                  <DivText text="Kazan, Russia 🇷🇺" />
                                  <DivText1 text="3 June 2023" />
                                </Wrapper4>
                                <Wrapper>{`Venue website `}</Wrapper>
                              </div>
                              <div className="content-stretch flex gap-[32px] items-start justify-center pb-[25px] pt-[24px] relative shrink-0 w-full" data-name="div.grid">
                                <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
                                <DivFontSemiboldText text="Novosibirsk Music Festival" />
                                <Wrapper4 additionalClassNames="w-[198.39px]">
                                  <DivText text="Novosibirsk, Russia 🇷🇺" />
                                  <DivText1 text="28 November 2022" />
                                </Wrapper4>
                                <AInlineBlock />
                              </div>
                              <div className="content-stretch flex gap-[32px] items-start justify-center py-[24px] relative shrink-0 w-full" data-name="div.grid">
                                <Text2 text="Moscow Arena" />
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[198.39px]" data-name="div.w-full">
                                  <DivText text="Moscow, Russia 🇷🇺" />
                                  <DivText1 text="22 April 2022" />
                                </div>
                                <AInlineBlock1 />
                              </div>
                            </div>
                          </div>
                          <div className="absolute h-[384.5px] left-[64px] right-[64px] top-[610.5px]" data-name="div.mt-8">
                            <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[8px]" data-name="h2.font-semibold">
                              <SpanBlockText text="Belarus 🇧🇾" />
                              <SpanMt text="Restricted market" text1="·" text2="2 documented performances" />
                            </div>
                            <div className="absolute content-stretch flex gap-[32px] h-[17px] items-start justify-center left-0 right-0 top-[151px]" data-name="div.grid">
                              <DivFontMediumText text="Event Name" additionalClassNames="w-[302.31px]" />
                              <DivWFull />
                              <DivFontMediumText text="Evidence" additionalClassNames="pl-[20px] w-[217.29px]" />
                            </div>
                            <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[183.5px]" data-name="div.space-y-0">
                              <div className="content-stretch flex gap-[32px] items-start justify-center pb-[25px] pt-[24px] relative shrink-0 w-full" data-name="div.grid">
                                <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
                                <DivFontSemiboldText text="Belarus Arena" />
                                <Wrapper4 additionalClassNames="w-[198.39px]">
                                  <DivText text="Belarus, Belarus 🇧🇾" />
                                  <DivText1 text="7 December 2023" />
                                </Wrapper4>
                                <AInlineBlock />
                              </div>
                              <div className="content-stretch flex gap-[32px] items-start justify-center py-[24px] relative shrink-0 w-full" data-name="div.grid">
                                <Text2 text="Club" />
                                <div className="content-stretch flex flex-col items-start relative shrink-0 w-[198.39px]" data-name="div.w-full">
                                  <DivText text="Belarus City, Belarus 🇧🇾" />
                                  <DivText1 text="15 May 2023" />
                                </div>
                                <AInlineBlock1 />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] items-start overflow-clip relative rounded-[24px] shrink-0 to-[#0a0a0a] via-1/2 via-[#0f0f0f] w-full" data-name="div.bg-gradient-to-b">
                        <Wrapper2>
                          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative" data-name="div.flex-1">
                            <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="div.flex">
                              <H3FontSemiboldText text="Public Signals" additionalClassNames="flex-[1_0_0] min-h-px min-w-px" />
                            </div>
                            <DivFontNormalText text="Impact reflects potential reputational effect on the booking." />
                          </div>
                          <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-center justify-center min-w-[148px] px-[27.88px] relative rounded-[16777200px] shrink-0" data-name="button.trace-btn-secondary">
                            <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
                              <p className="leading-[24px]">Check signals</p>
                            </div>
                          </div>
                        </Wrapper2>
                      </div>
                      <div className="bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] items-start overflow-clip relative rounded-[24px] shrink-0 to-[#0a0a0a] via-1/2 via-[#0f0f0f] w-full" data-name="div.bg-gradient-to-b">
                        <Wrapper2>
                          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative" data-name="div.flex-1">
                            <H3FontSemiboldText text="Booking Sensitivity" additionalClassNames="shrink-0 w-full" />
                            <DivFontNormalText text="Assessment based on regional activity and public signals" />
                          </div>
                          <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[40px]" data-name="span.trace-edit-button">
                            <Frame1 />
                          </div>
                        </Wrapper2>
                        <div className="h-[360px] relative shrink-0 w-full" data-name="div.px-16">
                          <div className="absolute content-stretch flex flex-col items-start left-[64px] right-[64px] top-0" data-name="h2.font-semibold">
                            <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[42px] text-white tracking-[-1.05px] whitespace-nowrap">
                              <p className="leading-[63px]">High Sensitivity</p>
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[64px] right-[64px] top-[111px]" data-name="div">
                            <Text text="Booking recommendation" />
                            <Text1 text="Do not confirm before internal review and resolution of key concerns." />
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[64px] right-[64px] top-[195.5px]" data-name="div.mt-8">
                            <Text text="Drivers" />
                            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="ul.space-y-2">
                              <Text1 text="• Performance detected in Russia after Feb 2022." />
                              <Text1 text="• Public signals include a cancellation and political statement." />
                              <Text1 text="• Findings supported by multiple documented sources." />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[16px] items-start justify-center pt-[32px] relative shrink-0 w-full" data-name="div.flex">
                        <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-start px-[48px] py-[20px] relative rounded-[16777200px] shrink-0 w-[292.66px]" data-name="button.flex-1">
                          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="p.flex">
                            <Wrapper3>
                              <g clipPath="url(#clip0_1_793)" id="Frame">
                                <path d={svgPaths.p216f800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                                <path d={svgPaths.p13e4b3c0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                              </g>
                              <defs>
                                <clipPath id="clip0_1_793">
                                  <rect fill="white" height="16" width="16" />
                                </clipPath>
                              </defs>
                            </Wrapper3>
                            <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.312px] whitespace-nowrap">
                              <p className="leading-[24px]">Copy summary</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white content-stretch flex flex-col h-[64px] items-start px-[48px] py-[20px] relative rounded-[16777200px] shrink-0 w-[292.67px]" data-name="button.flex-1">
                          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="p.flex">
                            <Wrapper1>
                              <path d={svgPaths.p23ad1400} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                              <path d={svgPaths.p19411800} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                              <path d="M8 10V2" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                            </Wrapper1>
                            <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.312px] whitespace-nowrap">
                              <p className="leading-[24px]">Export Summary</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-start px-[48px] py-[20px] relative rounded-[16777200px] shrink-0 w-[292.66px]" data-name="button.flex-1">
                          <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="p.flex">
                            <Wrapper1>
                              <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                              <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                            </Wrapper1>
                            <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.312px] whitespace-nowrap">
                              <p className="leading-[24px]">New search</p>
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
        </div>
      </div>
    </div>
  );
}
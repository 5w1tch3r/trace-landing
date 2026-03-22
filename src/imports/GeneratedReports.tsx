import svgPaths from "./svg-cifz7qbgb1";
import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
import imgProfile from "figma:asset/52b4c2413c7fc2e43581c35347f30730707a096d.png";

function DivFlexBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative w-full">{children}</div>
    </div>
  );
}

function ButtonWFullBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div style={{ backgroundImage: "linear-gradient(171.003deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)" }} className="relative rounded-[6px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center px-[25px] py-[17px] relative w-full">{children}</div>
      </div>
    </div>
  );
}

function FrameBackgroundImage({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[18px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">{children}</g>
      </svg>
    </div>
  );
}
type DivTextBaseBackgroundImageAndTextProps = {
  text: string;
};

function DivTextBaseBackgroundImageAndText({ text }: DivTextBaseBackgroundImageAndTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full">
        <p className="leading-[24px]">{text}</p>
      </div>
    </div>
  );
}
type DivTextLgBackgroundImageAndTextProps = {
  text: string;
};

function DivTextLgBackgroundImageAndText({ text }: DivTextLgBackgroundImageAndTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-full">
        <p className="leading-[28px]">{text}</p>
      </div>
    </div>
  );
}

function ProfileBackgroundImage() {
  return (
    <div className="relative rounded-[16777200px] shrink-0 size-[80px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16777200px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgProfile} />
      </div>
    </div>
  );
}

export default function GeneratedReports() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Generated reports">
      <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[#1a1a1a] gap-[8px] items-center left-[24px] pb-[20px] pt-[12px] px-[12px] rounded-[16777200px] to-[#0a0a0a] top-[124px] via-1/2 via-[#0f0f0f] w-[76px]" data-name="aside.fixed">
        <div className="content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Home tab">
          <FrameBackgroundImage>
            <path d={svgPaths.pb56cd00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
            <path d={svgPaths.pdd08040} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.8" strokeWidth="1.5" />
          </FrameBackgroundImage>
        </div>
        <div className="bg-[rgba(255,255,255,0.12)] content-stretch flex items-center justify-center relative rounded-[16777200px] shrink-0 size-[48px]" data-name="Reports tab">
          <FrameBackgroundImage>
            <path d={svgPaths.p3a382d00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p678c080} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M7.5 6.75H6" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M12 9.75H6" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M12 12.75H6" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </FrameBackgroundImage>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[24px] rounded-[16777200px] size-[80px] top-[24px]" data-name="Go to search artist page">
        <div className="max-w-[80px] relative shrink-0 size-[80px]" data-name="TRACE logo">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgTraceLogo} />
          </div>
        </div>
      </div>
      <div className="bg-black content-stretch flex flex-col items-start min-h-[799px] relative shrink-0 w-full" data-name="div.min-h-screen">
        <div className="h-[799px] min-h-[799px] relative shrink-0 w-full" data-name="div.flex">
          <div className="flex flex-row justify-center min-h-[inherit] size-full">
            <div className="content-stretch flex items-start justify-center min-h-[inherit] pt-[124px] px-[24px] relative size-full">
              <div className="content-stretch flex flex-col gap-[8px] items-start max-w-[720px] relative self-stretch shrink-0 w-[720px]" data-name="div.w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h2.mb-2">
                  <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[32px] text-white tracking-[-0.8px] w-full">
                    <p className="leading-[38.4px]">Generated reports</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="p.mb-8">
                  <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] w-full">
                    <p className="leading-[20px]">Open a report to continue where you left off.</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[12px] items-start pt-[24px] relative shrink-0 w-full" data-name="div.space-y-3">
                  <ButtonWFullBackgroundImage>
                    <DivFlexBackgroundImage>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.flex-shrink-0">
                        <ProfileBackgroundImage />
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="div.flex-1">
                        <DivTextLgBackgroundImageAndText text="Molly 2" />
                        <DivTextBaseBackgroundImageAndText text="Mar 19, 2026, 12:14 PM" />
                      </div>
                    </DivFlexBackgroundImage>
                  </ButtonWFullBackgroundImage>
                  <ButtonWFullBackgroundImage>
                    <DivFlexBackgroundImage>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.flex-shrink-0">
                        <ProfileBackgroundImage />
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="div.flex-1">
                        <DivTextLgBackgroundImageAndText text="Molly" />
                        <DivTextBaseBackgroundImageAndText text="Mar 19, 2026, 12:14 PM" />
                      </div>
                    </DivFlexBackgroundImage>
                  </ButtonWFullBackgroundImage>
                  <ButtonWFullBackgroundImage>
                    <DivFlexBackgroundImage>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.flex-shrink-0">
                        <ProfileBackgroundImage />
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="div.flex-1">
                        <DivTextLgBackgroundImageAndText text="Molly" />
                        <DivTextBaseBackgroundImageAndText text="Mar 19, 2026, 11:59 AM" />
                      </div>
                    </DivFlexBackgroundImage>
                  </ButtonWFullBackgroundImage>
                  <ButtonWFullBackgroundImage>
                    <DivFlexBackgroundImage>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.flex-shrink-0">
                        <ProfileBackgroundImage />
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-h-px min-w-px relative" data-name="div.flex-1">
                        <DivTextLgBackgroundImageAndText text="Andrii" />
                        <DivTextBaseBackgroundImageAndText text="Mar 19, 2026, 11:57 AM" />
                      </div>
                    </DivFlexBackgroundImage>
                  </ButtonWFullBackgroundImage>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
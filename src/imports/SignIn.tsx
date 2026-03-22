import svgPaths from "./svg-atgjncucyp";
import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
type DivPlaceholderBackgroundImageAndTextProps = {
  text: string;
};

function DivPlaceholderBackgroundImageAndText({ text }: DivPlaceholderBackgroundImageAndTextProps) {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.4)] tracking-[-0.312px] w-full">
        <p className="leading-[normal]">{text}</p>
      </div>
    </div>
  );
}
type LabelBlockBackgroundImageAndTextProps = {
  text: string;
};

function LabelBlockBackgroundImageAndText({ text }: LabelBlockBackgroundImageAndTextProps) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start px-[24px] relative w-full">
        <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.5)] tracking-[0.55px] uppercase w-full">
          <p className="leading-[16.5px]">{text}</p>
        </div>
      </div>
    </div>
  );
}

export default function SignIn() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Sign in" style={{ backgroundImage: "linear-gradient(90deg, rgb(0, 0, 0) 0%, rgb(0, 0, 0) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div className="min-h-[799px] relative shrink-0 w-full" data-name="div.flex">
        <div className="flex flex-row items-center justify-center min-h-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center min-h-[inherit] px-[24px] py-[110.16px] relative w-full">
            <div className="content-stretch flex flex-col gap-[40px] items-start max-w-[448px] relative shrink-0 w-[448px]" data-name="div.w-full">
              <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="div.mb-10">
                <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="div.mb-8">
                  <div className="max-w-[448px] relative shrink-0 size-[104px]" data-name="TRACE logo">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgTraceLogo} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="h1.text-center">
                  <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[56px] text-center text-white tracking-[-0.629px] whitespace-nowrap">
                    <p className="leading-[57.68px]">Sign in</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="form.content-stretch">
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="div.w-full">
                  <LabelBlockBackgroundImageAndText text="Email or username" />
                  <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-start justify-center relative rounded-[16777200px] shrink-0 w-full" data-name="div.relative">
                    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px overflow-clip relative rounded-[16777200px] w-full" data-name="div.flex">
                      <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="input.w-full">
                        <div className="overflow-clip rounded-[inherit] size-full">
                          <div className="content-stretch flex flex-col items-start px-[24px] py-[22.5px] relative w-full">
                            <DivPlaceholderBackgroundImageAndText text="Enter username..." />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="div.w-full:margin">
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="div.w-full">
                    <LabelBlockBackgroundImageAndText text="Password" />
                    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col h-[64px] items-start justify-center relative rounded-[16777200px] shrink-0 w-full" data-name="div.relative">
                      <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px overflow-clip relative rounded-[16777200px] w-full" data-name="div.flex">
                        <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="input.w-full">
                          <div className="overflow-clip rounded-[inherit] size-full">
                            <div className="content-stretch flex flex-col items-start pl-[24px] pr-[56px] py-[22.5px] relative w-full">
                              <DivPlaceholderBackgroundImageAndText text="Enter password..." />
                            </div>
                          </div>
                        </div>
                        <div className="absolute content-stretch flex items-center justify-center right-[16px] rounded-[16777200px] size-[32px] top-[16px]" data-name="Show password">
                          <div className="relative shrink-0 size-[16px]" data-name="Frame">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                              <g id="Frame">
                                <path d={svgPaths.pad05c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
                                <path d={svgPaths.p28db2b80} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white content-stretch flex flex-col h-[64px] items-start opacity-40 py-[20px] relative rounded-[16777200px] shrink-0 w-full" data-name="button.bg-white">
                  <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="p.font-medium">
                    <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.312px] whitespace-nowrap">
                      <p className="leading-[24px]">Continue</p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="p.w-full">
                  <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.7)] text-center whitespace-nowrap">
                    <p>
                      <span className="leading-[24px]">{`Don't have an account? `}</span>
                      <span className="font-['SF_Pro_Text:Medium',sans-serif] leading-[24px] not-italic text-white">Sign Up</span>
                    </p>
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
import clsx from "clsx";
import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
import imgSearchIcon from "figma:asset/628112e4d767311871bb8a98eabf1dc4afd9b6bc.png";
import imgSignalIcon from "figma:asset/ecddd850c54424f3c88931014847bd525ea60ed9.png";
import imgComponent1 from "figma:asset/6a397373b0598ae9c65d2c476fe1a1ff320d39c7.png";
import imgLocationIcon from "figma:asset/b8cdf982fa43aa72794c75a2d71538a0d2063389.png";
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties} className={clsx("absolute flex items-center justify-center mix-blend-screen", additionalClassNames)}>
      {children}
    </div>
  );
}

function Image() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <img alt="" className="absolute h-[398.67%] left-[-104.77%] max-w-none top-[-99.17%] w-[409.56%]" src={imgTraceLogo} />
    </div>
  );
}
type TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Text({ text, additionalClassNames = "" }: TextProps) {
  return (
    <div className={clsx("-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic text-[#fff9fe] text-[200px] text-center tracking-[-10px] whitespace-nowrap", additionalClassNames)}>
      <p>
        <span className="leading-[192.26px] text-[#fff9fe]">{text}</span>
        <span className="leading-[192.26px]">{` `}</span>
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="relative size-full" data-name="HERO">
      <div className="absolute content-stretch flex flex-col items-start left-[24px] rounded-[16777200px] size-[80px] top-[24px]" data-name="Go to search artist page">
        <div className="max-w-[80px] relative shrink-0 size-[80px]" data-name="TRACE logo">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgTraceLogo} />
          </div>
        </div>
      </div>
      <div className="absolute bg-black h-[964px] left-0 top-0 w-[1711px]" data-name="div.row-bg-overlay" />
      <div className="-translate-x-1/2 absolute bg-white content-stretch flex flex-col h-[64px] items-start left-1/2 px-[48px] py-[20px] rounded-[16777200px] top-[849px] w-[223px]" data-name="button.flex-1">
        <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="p.flex">
          <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.312px] whitespace-nowrap">
            <p className="leading-[24px]">Sign up for Trace</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-[119px_0_206.36px_0]" data-name="div.vc_col-sm-12">
        <div className="absolute h-[639px] left-0 right-0 top-0" data-name="div.vc_column-inner">
          <div className="absolute h-[579px] left-0 right-0 top-[30px]" data-name="div.wpb_wrapper">
            <div className="absolute left-[131px] mix-blend-screen size-[381px] top-[245px]" data-name="Search icon">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSearchIcon} />
              </div>
            </div>
            <Wrapper additionalClassNames="left-[216px] size-[286.083px] top-[-77px]">
              <div className="flex-none rotate-[13.33deg]">
                <div className="relative size-[237.685px]" data-name="Signal icon">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSignalIcon} />
                  </div>
                </div>
              </div>
            </Wrapper>
            <div className="-translate-x-1/2 absolute contents font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0] left-1/2 not-italic text-[#fff9fe] text-[200px] text-center top-[-11px] tracking-[-10px] whitespace-nowrap">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col justify-center left-1/2 top-[85.5px]">
                <p className="whitespace-pre">
                  <span className="leading-[192.26px]">KN</span>
                  <span className="leading-[192.26px] text-white">O</span>
                  <span className="leading-[192.26px]">{`W  `}</span>
                </p>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col justify-center left-1/2 top-[262.5px]">
                <p className="leading-[192.26px]">BEFORE</p>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col justify-center left-1/2 top-[444.5px]">
                <p>
                  <span className="leading-[192.26px]">YOU BO</span>
                  <span className="leading-[192.26px] text-[#fff9fe]">O</span>
                  <span className="leading-[192.26px]">K</span>
                </p>
              </div>
            </div>
            <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+527.86px)] size-[300.721px] top-[calc(50%+243.86px)]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "233" } as React.CSSProperties}>
              <div className="flex-none rotate-[23.11deg]">
                <div className="overflow-clip relative size-[229.159px]" data-name="Component 1">
                  <img alt="" className="absolute block max-w-none size-full" height="229.159" src={imgComponent1} width="229.159" />
                </div>
              </div>
            </div>
            <div className="absolute h-[71px] left-[787px] top-[87px] w-[69.113px]" data-name="Glossy Red Map Pin Icon 28">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[398.67%] left-[-104.77%] max-w-none top-[-199.34%] w-[409.56%]" src={imgTraceLogo} />
              </div>
            </div>
            <Text text="O" additionalClassNames="left-[calc(50%+37px)] top-[85.5px]" />
            <div className="absolute h-[103.767px] left-[1013px] top-[421px] w-[101.009px]" data-name="Glossy Red Map Pin Icon 23">
              <Image />
            </div>
            <div className="absolute h-[37px] left-[131px] top-[155px] w-[36px]" data-name="Glossy Red Map Pin Icon 29">
              <Image />
            </div>
            <div className="absolute h-[40.065px] left-[1495px] top-[153px] w-[39px]" data-name="Glossy Red Map Pin Icon 30">
              <Image />
            </div>
            <div className="absolute h-[19px] left-[1308px] top-[297px] w-[18px]" data-name="Glossy Red Map Pin Icon 31">
              <Image />
            </div>
          </div>
          <Wrapper additionalClassNames="left-[1051px] size-[445.189px] top-[-126px]">
            <div className="-scale-y-100 flex-none rotate-[160.73deg]">
              <div className="relative size-[349.442px]" data-name="Location icon">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLocationIcon} />
                </div>
              </div>
            </div>
          </Wrapper>
        </div>
      </div>
      <div className="absolute h-[32.874px] left-[445px] top-[794px] w-[32px]" data-name="Glossy Red Map Pin Icon 23">
        <Image />
      </div>
      <div className="absolute h-[56px] left-0 top-[738px] w-[1711px]" data-name="div.row_col_wrap_12_inner">
        <div className="absolute h-[56px] left-0 right-0 top-0" data-name="div.wpb_wrapper">
          <div className="absolute bottom-0 h-[56px] left-[22.24%] right-[22.24%]" data-name="div.wpb_text_column">
            <div className="absolute h-[56px] left-[10px] right-[10px] top-0" data-name="div.wpb_wrapper">
              <div className="-translate-y-1/2 absolute h-[56px] left-[140px] right-[140px] top-1/2" data-name="p.hero-subline">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[56px] justify-center leading-[0] left-1/2 not-italic text-[20px] text-center text-white top-[28px] w-[626px]">
                  <p className="leading-[28px] whitespace-pre-wrap">
                    {`Evidence-based insights to decide if an artist is worth `}
                    <br aria-hidden="true" />
                    booking — before you commit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Text text="O" additionalClassNames="left-[calc(50%+286px)] top-[593.5px]" />
    </div>
  );
}
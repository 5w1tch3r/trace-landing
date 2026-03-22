import clsx from "clsx";
import imgSearchIcon from "figma:asset/628112e4d767311871bb8a98eabf1dc4afd9b6bc.png";
import imgSignalIcon from "figma:asset/ecddd850c54424f3c88931014847bd525ea60ed9.png";
import imgLocationIcon from "figma:asset/b8cdf982fa43aa72794c75a2d71538a0d2063389.png";
import imgComponent1 from "figma:asset/6a397373b0598ae9c65d2c476fe1a1ff320d39c7.png";
import imgGlossyRedMapPinIcon32 from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
type HeroHelperProps = {
  additionalClassNames?: string;
};

function HeroHelper({ children, additionalClassNames = "" }: React.PropsWithChildren<HeroHelperProps>) {
  return (
    <div style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties} className={clsx("absolute flex items-center justify-center mix-blend-screen", additionalClassNames)}>
      {children}
    </div>
  );
}

function Image() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <img alt="" className="absolute h-[398.67%] left-[-104.77%] max-w-none top-[-99.17%] w-[409.56%]" src={imgGlossyRedMapPinIcon32} />
    </div>
  );
}
type HeroGlossyRedMapPinIconImageProps = {
  additionalClassNames?: string;
};

function HeroGlossyRedMapPinIconImage({ additionalClassNames = "" }: HeroGlossyRedMapPinIconImageProps) {
  return (
    <div className={clsx("absolute top-[338px]", additionalClassNames)}>
      <Image />
    </div>
  );
}

export default function Hero() {
  return (
    <div className="bg-black relative size-full" data-name="HERO">
      <div className="absolute content-stretch flex flex-col gap-[56px] items-center left-[360px] top-[94px] w-[991px]">
        <div className="content-stretch flex flex-col gap-[48px] items-center leading-[0] not-italic relative shrink-0 text-center w-full">
          <div className="font-['Inter:Semi_Bold',sans-serif] font-semibold grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 text-[#fff9fe] text-[200px] tracking-[-10px] whitespace-nowrap">
            <div className="col-1 flex flex-col justify-center ml-[197px] mt-0 relative row-1">
              <p className="whitespace-pre">
                <span className="leading-[192.26px]">KN</span>
                <span className="leading-[192.26px] text-white">O</span>
                <span className="leading-[192.26px]">{`W  `}</span>
              </p>
            </div>
            <div className="col-1 flex flex-col justify-center ml-[132px] mt-[177px] relative row-1">
              <p className="leading-[192.26px]">BEFORE</p>
            </div>
            <div className="col-1 flex flex-col justify-center ml-0 mt-[359px] relative row-1">
              <p>
                <span className="leading-[192.26px]">YOU BO</span>
                <span className="leading-[192.26px] text-black">O</span>
                <span className="leading-[192.26px]">K</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[56px] justify-center relative shrink-0 text-[20px] text-white w-[626px]">
            <p className="leading-[28px] whitespace-pre-wrap">
              {`Evidence-based insights to decide if an artist is worth `}
              <br aria-hidden="true" />
              booking — before you commit.
            </p>
          </div>
        </div>
        <div className="bg-white content-stretch flex items-center justify-center px-[32px] py-[20px] relative rounded-[100px] shrink-0">
          <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.312px] whitespace-nowrap">
            <p className="leading-[24px]">Sign up for Trace</p>
          </div>
        </div>
      </div>
      <div className="absolute left-[142px] mix-blend-screen size-[381px] top-[432px]" data-name="Search icon">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSearchIcon} />
        </div>
      </div>
      <HeroHelper additionalClassNames="left-[211px] size-[331.862px] top-[9px]">
        <div className="flex-none rotate-[13.33deg]">
          <div className="relative size-[275.719px]" data-name="Signal icon">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSignalIcon} />
            </div>
          </div>
        </div>
      </HeroHelper>
      <HeroHelper additionalClassNames="left-[996px] size-[445.189px] top-[-43px]">
        <div className="-scale-y-100 flex-none rotate-[160.73deg]">
          <div className="relative size-[349.442px]" data-name="Location icon">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLocationIcon} />
            </div>
          </div>
        </div>
      </HeroHelper>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+549.86px)] size-[300.721px] top-[calc(50%+194.36px)]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "233" } as React.CSSProperties}>
        <div className="flex-none rotate-[23.11deg]">
          <div className="overflow-clip relative size-[229.159px]" data-name="Component 1">
            <img alt="" className="absolute block max-w-none size-full" height="229.159" src={imgComponent1} width="229.159" />
          </div>
        </div>
      </div>
      <div className="absolute h-[103.767px] left-[1140px] top-[446px] w-[101.009px]" data-name="Glossy Red Map Pin Icon 32">
        <Image />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] left-[calc(50%+286px)] not-italic text-[#fff9fe] text-[200px] text-center top-[549.5px] tracking-[-10px] whitespace-nowrap">
        <p>
          <span className="leading-[192.26px] text-[#fff9fe]">O</span>
          <span className="leading-[192.26px]">{` `}</span>
        </p>
      </div>
      <div className="absolute h-[32.874px] left-[445px] top-[794px] w-[32px]" data-name="Glossy Red Map Pin Icon 23">
        <Image />
      </div>
      <div className="absolute h-[49px] left-[617px] top-[239px] w-[48px]" data-name="Glossy Red Map Pin Icon 33">
        <Image />
      </div>
      <HeroGlossyRedMapPinIconImage additionalClassNames="h-[59px] left-[154px] w-[57px]" />
      <HeroGlossyRedMapPinIconImage additionalClassNames="h-[40.065px] left-[1462px] w-[39px]" />
    </div>
  );
}
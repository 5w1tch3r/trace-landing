import clsx from "clsx";
import imgSignalIcon from "figma:asset/ecddd850c54424f3c88931014847bd525ea60ed9.png";
import imgSearchIcon from "figma:asset/628112e4d767311871bb8a98eabf1dc4afd9b6bc.png";
import imgGlossyRedMapPinIcon29 from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
import imgLocationIcon from "figma:asset/b8cdf982fa43aa72794c75a2d71538a0d2063389.png";
import imgVector from "figma:asset/36b52154c759d7dc6df8ccd77adeec72ab7a0f2d.png";
type MacBookPro161HelperProps = {
  additionalClassNames?: string;
};

function MacBookPro161Helper({ children, additionalClassNames = "" }: React.PropsWithChildren<MacBookPro161HelperProps>) {
  return (
    <div style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties} className={clsx("absolute flex items-center justify-center mix-blend-screen", additionalClassNames)}>
      {children}
    </div>
  );
}

function Image() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <img alt="" className="absolute h-[398.67%] left-[-104.77%] max-w-none top-[-99.17%] w-[409.56%]" src={imgGlossyRedMapPinIcon29} />
    </div>
  );
}
type MacBookPro161GlossyRedMapPinIconImageProps = {
  additionalClassNames?: string;
};

function MacBookPro161GlossyRedMapPinIconImage({ additionalClassNames = "" }: MacBookPro161GlossyRedMapPinIconImageProps) {
  return (
    <div className={clsx("absolute h-[37px] w-[36px]", additionalClassNames)}>
      <Image />
    </div>
  );
}

export default function MacBookPro() {
  return (
    <div className="bg-black relative size-full" data-name="MacBook Pro 16' - 1">
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[56px] items-center left-[calc(50%+0.5px)] top-[233px] w-[991px]">
        <div className="content-stretch flex flex-col gap-[40px] items-center leading-[0] not-italic relative shrink-0 text-center">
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
                <span className="leading-[192.26px] text-[#fff9fe]">O</span>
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
        <div className="bg-white content-stretch flex flex-col h-[64px] items-start px-[48px] py-[20px] relative rounded-[16777200px] shrink-0 w-[223px]" data-name="button.flex-1">
          <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="p.flex">
            <div className="flex flex-col font-['SF_Pro_Text:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center tracking-[-0.312px] whitespace-nowrap">
              <p className="leading-[24px]">Sign up for Trace</p>
            </div>
          </div>
        </div>
      </div>
      <MacBookPro161Helper additionalClassNames="left-[113px] size-[286.083px] top-[55px]">
        <div className="flex-none rotate-[13.33deg]">
          <div className="relative size-[237.685px]" data-name="Signal icon">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSignalIcon} />
            </div>
          </div>
        </div>
      </MacBookPro161Helper>
      <div className="absolute left-[34px] mix-blend-screen size-[381px] top-[547px]" data-name="Search icon">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSearchIcon} />
        </div>
      </div>
      <MacBookPro161GlossyRedMapPinIconImage additionalClassNames="left-[calc(16.67%+20px)] top-[410px]" />
      <MacBookPro161GlossyRedMapPinIconImage additionalClassNames="left-[calc(83.33%-8px)] top-[557px]" />
      <MacBookPro161Helper additionalClassNames="left-[calc(66.67%+105px)] size-[470.586px] top-0">
        <div className="-scale-y-100 flex-none rotate-[-152.78deg]">
          <div className="relative size-[349.442px]" data-name="Location icon">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLocationIcon} />
            </div>
          </div>
        </div>
      </MacBookPro161Helper>
      <div className="absolute h-[128px] left-[calc(75%+124px)] top-[846px] w-[125px]" data-name="Glossy Red Map Pin Icon 23">
        <Image />
      </div>
      <div className="absolute flex inset-[3.58%_42.49%_69.5%_40.1%] items-center justify-center">
        <div className="-scale-y-100 flex-none rotate-[156.89deg] size-[229.159px]">
          <div className="relative size-full" data-name="Vector">
            <img alt="" className="absolute block max-w-none size-full" height="229.159" src={imgVector} width="229.159" />
          </div>
        </div>
      </div>
    </div>
  );
}
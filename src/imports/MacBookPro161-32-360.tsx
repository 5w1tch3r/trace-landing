import clsx from "clsx";
import imgSignalIcon from "figma:asset/ecddd850c54424f3c88931014847bd525ea60ed9.png";
import imgSearchIcon from "figma:asset/628112e4d767311871bb8a98eabf1dc4afd9b6bc.png";
import imgLocationIcon from "figma:asset/b8cdf982fa43aa72794c75a2d71538a0d2063389.png";
import imgVector from "figma:asset/e6c61adddb70ef726276a3f7abc05ffdda371f58.png";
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
      <MacBookPro161Helper additionalClassNames="left-[calc(58.33%+10px)] size-[471.968px] top-0">
        <div className="flex-none rotate-[23.38deg]">
          <div className="relative size-[358.992px]" data-name="Signal icon">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSignalIcon} />
            </div>
          </div>
        </div>
      </MacBookPro161Helper>
      <div className="absolute left-[calc(8.33%+22px)] mix-blend-screen size-[381px] top-[592px]" data-name="Search icon">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgSearchIcon} />
        </div>
      </div>
      <MacBookPro161Helper additionalClassNames="left-[calc(58.33%+128px)] size-[470.586px] top-[579px]">
        <div className="-scale-y-100 flex-none rotate-[-152.78deg]">
          <div className="relative size-[349.442px]" data-name="Location icon">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLocationIcon} />
            </div>
          </div>
        </div>
      </MacBookPro161Helper>
      <div className="absolute flex inset-[6.36%_66.38%_61.95%_13.14%] items-center justify-center">
        <div className="-scale-y-100 flex-none rotate-[156.89deg] size-[269.787px]">
          <div className="relative size-full" data-name="Vector">
            <img alt="" className="absolute block max-w-none size-full" height="269.787" src={imgVector} width="269.787" />
          </div>
        </div>
      </div>
    </div>
  );
}
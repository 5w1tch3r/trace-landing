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
    </div>
  );
}
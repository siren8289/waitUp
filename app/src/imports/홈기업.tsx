import svgPaths from "./svg-npjnll65us";

function Time() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Time">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[16px] pr-[6px] relative w-full">
          <p className="font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[22px] relative shrink-0 text-[17px] text-black text-center" style={{ fontVariationSettings: "\'wdth\' 100" }}>
            9:41
          </p>
        </div>
      </div>
    </div>
  );
}

function DynamicIslandSpacer() {
  return <div className="h-[10px] shrink-0 w-[124px]" data-name="Dynamic Island spacer" />;
}

function Battery() {
  return (
    <div className="h-[13px] relative shrink-0 w-[27.328px]" data-name="Battery">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.328 13">
        <g id="Battery">
          <rect height="12" id="Border" opacity="0.35" rx="3.8" stroke="var(--stroke-0, black)" width="24" x="0.5" y="0.5" />
          <path d={svgPaths.p3bbd9700} fill="var(--fill-0, black)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, black)" height="9" id="Capacity" rx="2.5" width="21" x="2" y="2" />
        </g>
      </svg>
    </div>
  );
}

function Levels() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Levels">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[7px] items-center justify-center pl-[6px] pr-[16px] relative w-full">
          <div className="h-[12.226px] relative shrink-0 w-[19.2px]" data-name="Cellular Connection">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 12.2264">
              <path clipRule="evenodd" d={svgPaths.p1e09e400} fill="var(--fill-0, black)" fillRule="evenodd" id="Cellular Connection" />
            </svg>
          </div>
          <div className="h-[12.328px] relative shrink-0 w-[17.142px]" data-name="Wifi">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1417 12.3283">
              <path clipRule="evenodd" d={svgPaths.p18b35300} fill="var(--fill-0, black)" fillRule="evenodd" id="Wifi" />
            </svg>
          </div>
          <Battery />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Frame">
      <Time />
      <DynamicIslandSpacer />
      <Levels />
    </div>
  );
}

function StatusBarIPhone() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col h-[50px] items-start left-1/2 pt-[21px] top-0 w-[390px]" data-name="Status Bar - iPhone">
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p3304b00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p26653d00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p28abf800} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p2520df80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[15px] top-[12px]">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-[#e9f1e5] h-[60px] relative rounded-[36px] shrink-0 w-[282px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame10 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Frame5() {
  return (
    <div className="-translate-y-1/2 absolute aspect-[24/24] left-[20%] overflow-clip right-[20%] top-1/2" data-name="Frame">
      <div className="absolute inset-[12.5%_10.42%_14.58%_10.42%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5 26.25">
          <path d={svgPaths.pd124900} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-[#e9f1e5] relative rounded-[100px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame5 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Component1() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[34px] content-stretch flex gap-[16px] items-center left-1/2 px-[16px] w-[390px]" data-name="탭바_기업">
      <Frame8 />
      <Frame9 />
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="-translate-x-1/2 absolute bottom-0 h-[34px] left-1/2 w-[390px]" data-name="Home Indicator">
      <div className="-translate-x-1/2 absolute bottom-[8px] flex h-[5px] items-center justify-center left-1/2 w-[144px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="bg-black h-[5px] rounded-[100px] w-[144px]" data-name="Home Indicator" />
        </div>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black text-center tracking-[-0.6px]">{`정예림 `}</p>
      <div className="flex h-[46px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[46px]">
            <div className="absolute inset-[-0.75px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 0.75">
                <line id="Line 2" stroke="var(--stroke-0, #CACACA)" strokeWidth="0.75" x2="46" y1="0.375" y2="0.375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">{`예약 `}</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">2명</p>
      <Frame20 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">13:30분</p>
      <div className="h-[10.684px] relative shrink-0 w-[6.021px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.02125 10.6839">
          <path d={svgPaths.p15dbbb00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[44px] items-center relative shrink-0">
      <Frame21 />
      <Frame24 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-[#dde4e1] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#c5cfd9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[12px] relative size-full">
          <Frame23 />
          <Frame25 />
        </div>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black text-center tracking-[-0.6px]">{`정예림 `}</p>
      <div className="flex h-[46px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[46px]">
            <div className="absolute inset-[-0.75px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 0.75">
                <line id="Line 2" stroke="var(--stroke-0, #CACACA)" strokeWidth="0.75" x2="46" y1="0.375" y2="0.375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">줄서기</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">2명</p>
      <Frame32 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">13:30분</p>
      <div className="h-[10.684px] relative shrink-0 w-[6.021px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.02125 10.6839">
          <path d={svgPaths.p15dbbb00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0">
      <Frame22 />
      <Frame33 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#dde4e1] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#c5cfd9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[12px] relative size-full">
          <Frame28 />
          <Frame29 />
        </div>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black text-center tracking-[-0.6px]">{`정예림 `}</p>
      <div className="flex h-[46px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[46px]">
            <div className="absolute inset-[-0.75px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 0.75">
                <line id="Line 2" stroke="var(--stroke-0, #CACACA)" strokeWidth="0.75" x2="46" y1="0.375" y2="0.375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">{`예약 `}</p>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">2명</p>
      <Frame38 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">13:30분</p>
      <div className="h-[10.684px] relative shrink-0 w-[6.021px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.02125 10.6839">
          <path d={svgPaths.p15dbbb00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex gap-[44px] items-center relative shrink-0">
      <Frame37 />
      <Frame39 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="bg-[#dde4e1] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#c5cfd9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[12px] relative size-full">
          <Frame35 />
          <Frame36 />
        </div>
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black text-center tracking-[-0.6px]">{`정예림 `}</p>
      <div className="flex h-[46px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[46px]">
            <div className="absolute inset-[-0.75px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 0.75">
                <line id="Line 2" stroke="var(--stroke-0, #CACACA)" strokeWidth="0.75" x2="46" y1="0.375" y2="0.375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">줄서기</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">2명</p>
      <Frame44 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">13:30분</p>
      <div className="h-[10.684px] relative shrink-0 w-[6.021px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.02125 10.6839">
          <path d={svgPaths.p15dbbb00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0">
      <Frame43 />
      <Frame45 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#dde4e1] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#c5cfd9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[12px] relative size-full">
          <Frame41 />
          <Frame42 />
        </div>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame26 />
      <Frame27 />
      <Frame34 />
      <Frame40 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] h-[404px] items-start left-[-1px] p-[16px] top-[-1px] w-[360px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">실시간 대기 현황</p>
      <Frame30 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute bg-[#f4eed5] border border-[#ffc857] border-solid h-[404px] left-[15px] overflow-clip rounded-[24px] top-[134px] w-[360px]">
      <Frame31 />
    </div>
  );
}

function Frame11() {
  return <div className="bg-[#ffc857] h-[86px] rounded-[8px] shrink-0 w-[16px]" />;
}

function Frame12() {
  return <div className="bg-[#ffc857] h-[53px] rounded-[8px] shrink-0 w-[16px]" />;
}

function Frame13() {
  return <div className="bg-[#ffc857] h-[75px] rounded-[8px] shrink-0 w-[16px]" />;
}

function Frame14() {
  return <div className="bg-[#ffc857] h-[53px] rounded-[8px] shrink-0 w-[16px]" />;
}

function Frame15() {
  return <div className="bg-[#ffc857] h-[31px] rounded-[8px] shrink-0 w-[16px]" />;
}

function Frame16() {
  return <div className="bg-[#ffc857] h-[81px] rounded-[8px] shrink-0 w-[16px]" />;
}

function Frame17() {
  return <div className="bg-[#ffc857] h-[68px] rounded-[8px] shrink-0 w-[16px]" />;
}

function Frame48() {
  return (
    <div className="content-stretch flex gap-[28px] items-end relative shrink-0">
      <Frame11 />
      <Frame12 />
      <Frame13 />
      <Frame14 />
      <Frame15 />
      <Frame16 />
      <Frame17 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] gap-[60px] items-center justify-center leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px] w-full whitespace-pre-wrap">
      <p className="relative shrink-0 w-[21px]">9시</p>
      <p className="relative shrink-0 w-[28px]">12시</p>
      <p className="relative shrink-0 w-[28px]">15시</p>
      <p className="relative shrink-0 w-[30px]">18시</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-[#f2f4e6] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-center justify-center p-[16px] relative w-full">
          <Frame48 />
          <Frame49 />
        </div>
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] gap-px items-center leading-[1.5] relative shrink-0 text-black text-center w-[76px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[20px] tracking-[-0.6px] w-full">오늘 평균</p>
      <p className="relative shrink-0 text-[16px] tracking-[-0.304px] w-full">12.5분</p>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-center leading-[1.5] relative shrink-0 text-black text-center w-[76px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[20px] tracking-[-0.6px] w-full">{`어제 대비 `}</p>
      <p className="relative shrink-0 text-[16px] tracking-[-0.304px] w-full">5분 단축</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex gap-[52px] items-center justify-center relative shrink-0 w-full">
      <Frame51 />
      <div className="h-[48px] relative shrink-0 w-0">
        <div className="absolute inset-[0_-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 48">
            <path d="M0.5 0V48" id="Vector 40" stroke="var(--stroke-0, black)" />
          </svg>
        </div>
      </div>
      <Frame52 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#f4eed5] content-stretch flex flex-col gap-[12px] items-center justify-end left-1/2 px-[16px] py-[12px] rounded-[24px] top-[562px] w-[356px]">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">대기 동향 분석</p>
      <Frame47 />
      <Frame50 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p32dc200} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center p-[12px] relative rounded-[24px] shrink-0 size-[48px]">
      <Frame6 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute bg-[#ffc857] content-stretch flex gap-[93px] h-[60px] items-center left-[16px] px-[8px] rounded-[32px] top-[50px] w-[358px]">
      <Frame18 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">고객 등록</p>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-name="홈_기업">
      <StatusBarIPhone />
      <Component1 />
      <HomeIndicator />
      <Frame7 />
      <Frame46 />
      <Frame19 />
    </div>
  );
}
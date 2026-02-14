import svgPaths from "./svg-5gwxlcwl6h";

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

function Frame7() {
  return (
    <div className="absolute bg-[#f2f4e6] h-[40px] left-[13px] rounded-[100px] top-[10px] w-[67px]">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip px-[8px] py-[4px] relative rounded-[inherit] size-full">
        <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black text-center tracking-[0.4px] w-[41px] whitespace-pre-wrap">스시</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Frame5() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#f4eed5] border border-[#ffc857] border-solid h-[233px] left-1/2 overflow-clip rounded-[24px] top-[116px] w-[358px]">
      <Frame7 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p2864cb00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame1 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black tracking-[-0.6px]">남은 시간</p>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[129px]">
      <Frame52 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px] w-full whitespace-pre-wrap">약 15분</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p21d84980} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame2 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black tracking-[-0.6px]">남은 팀</p>
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-col items-center justify-end relative shrink-0 w-[129px]">
      <Frame54 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px] w-full whitespace-pre-wrap">5명 대기</p>
    </div>
  );
}

function Frame56() {
  return (
    <div className="bg-[rgba(242,247,240,0.63)] content-stretch flex gap-[16px] h-[88px] items-center p-[16px] relative rounded-[16px] shrink-0 w-[324px]">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Frame53 />
      <div className="flex h-[40px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[40px]">
            <div className="absolute inset-[-0.75px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 0.75">
                <line id="Line 1" stroke="var(--stroke-0, #FFC857)" strokeWidth="0.75" x2="40" y1="0.375" y2="0.375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame55 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p35c4e800} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame57() {
  return (
    <div className="bg-[#ffc857] content-stretch flex gap-[4px] h-[60px] items-center justify-center px-[104px] py-[12px] relative rounded-[24px] shrink-0 w-[324px]">
      <Frame3 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">호출 알림 설정</p>
    </div>
  );
}

function Frame60() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 top-[177px]">
      <Frame56 />
      <Frame57 />
    </div>
  );
}

function Frame4() {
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

function Frame6() {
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

function Frame8() {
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

function Frame9() {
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

function Frame48() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[15px] top-[12px]">
      <Frame4 />
      <Frame6 />
      <Frame8 />
      <Frame9 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#e9f1e5] h-[60px] relative rounded-[36px] shrink-0 w-[282px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame48 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8fa385] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute left-[12px] size-[36px] top-[12px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p1aa66d00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-[#e9f1e5] relative rounded-[100px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame10 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#8fa385] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Component1() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[34px] content-stretch flex gap-[16px] items-center left-1/2 px-[16px] w-[390px]" data-name="탭바_개인">
      <Frame40 />
      <Frame41 />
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

function Frame12() {
  return (
    <div className="absolute left-[15px] size-[26px] top-[11px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Frame">
          <path d={svgPaths.p1b607600} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[#e9f1e5] h-[48px] relative rounded-[32px] shrink-0 w-[300px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame12 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[32px]" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute left-[11px] size-[26px] top-[11px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Frame">
          <path d={svgPaths.p8b5cb00} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-[#e9f1e5] relative rounded-[30px] shrink-0 size-[48px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame13 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[30px]" />
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
      <Frame11 />
      <Frame42 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p2a9c6400} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0">
      <Frame14 />
      <p className="font-['Noto_Sans_KR:Light',sans-serif] font-light leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">현재 위치: 강남구 역삼동</p>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame59 />
      <Frame58 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-[calc(50%+0.5px)] top-[373px] w-[357px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">{`매장 찾기 `}</p>
      <Frame67 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute left-[12px] size-[36px] top-[12px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p2869dc00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame43() {
  return (
    <div className="bg-[#f4eed5] opacity-56 relative rounded-[16px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame15 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[58px]">
      <Frame43 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">음식점</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute left-[12px] size-[36px] top-[12px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p27f86ff0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#f4eed5] opacity-56 relative rounded-[16px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame16 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[58px]">
      <Frame44 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">병원</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute left-[12px] size-[36px] top-[12px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p893af00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-[#f4eed5] opacity-56 relative rounded-[16px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame17 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[58px]">
      <Frame45 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">미용실</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute left-[12px] size-[36px] top-[12px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.pe752bc0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-[#f4eed5] opacity-56 relative rounded-[16px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame18 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[58px]">
      <Frame46 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">{`쇼핑 `}</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute left-[12px] size-[36px] top-[12px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p34541900} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-[#f4eed5] opacity-56 relative rounded-[16px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame19 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[58px]">
      <Frame47 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">{`서비스 `}</p>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame61 />
      <Frame62 />
      <Frame63 />
      <Frame64 />
      <Frame65 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[17px] top-[518px] w-[355px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">{`카테고리 `}</p>
      <Frame66 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[24px] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px] w-[76px] whitespace-pre-wrap">매장 리스트</p>
      <div className="h-[12px] relative shrink-0 w-[7px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
          <path d={svgPaths.p1fb28072} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[356px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px]">추천 매장</p>
      <Frame70 />
    </div>
  );
}

function Frame123() {
  return (
    <div className="absolute h-[27px] left-[51px] top-[48px] w-[135px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 135 27">
        <g id="Frame 397">
          <path d={svgPaths.p2c7f9800} fill="url(#paint0_linear_1_1340)" id="Vector" />
          <path d={svgPaths.p1a5f5b00} fill="url(#paint1_linear_1_1340)" id="Vector_2" />
          <path d={svgPaths.p2266af00} fill="url(#paint2_linear_1_1340)" id="Vector_3" />
          <path d={svgPaths.p5e44800} fill="url(#paint3_linear_1_1340)" id="Vector_4" />
          <path d={svgPaths.p2ec55480} fill="url(#paint4_linear_1_1340)" id="Vector_5" />
          <path d={svgPaths.p3ce73f00} fill="url(#paint5_linear_1_1340)" id="Vector_6" />
          <path d={svgPaths.p36e581c0} fill="url(#paint6_linear_1_1340)" id="Vector_7" />
          <path d={svgPaths.p34691420} fill="url(#paint7_linear_1_1340)" id="Vector_8" />
          <path d={svgPaths.p21268f00} fill="url(#paint8_linear_1_1340)" id="Vector_9" />
          <path d={svgPaths.pff90f00} fill="url(#paint9_linear_1_1340)" id="Vector_10" />
          <path d={svgPaths.pa585a00} fill="url(#paint10_linear_1_1340)" id="Vector_11" />
          <path d={svgPaths.p306f1f70} fill="url(#paint11_linear_1_1340)" id="Vector_12" />
          <path d={svgPaths.p2341aa00} fill="url(#paint12_linear_1_1340)" id="Vector_13" />
          <path d={svgPaths.p82c4200} fill="url(#paint13_linear_1_1340)" id="Vector_14" />
          <path d={svgPaths.p254d2c00} fill="url(#paint14_linear_1_1340)" id="Vector_15" />
          <path d={svgPaths.p6c68570} fill="url(#paint15_linear_1_1340)" id="Vector_16" />
          <path d={svgPaths.p363cff80} fill="url(#paint16_linear_1_1340)" id="Vector_17" />
          <path d={svgPaths.p259e3860} fill="url(#paint17_linear_1_1340)" id="Vector_18" />
          <path d={svgPaths.p3d1cf980} fill="url(#paint18_linear_1_1340)" id="Vector_19" />
          <path d={svgPaths.p233d71f0} fill="url(#paint19_linear_1_1340)" id="Vector_20" />
          <path d={svgPaths.p39724000} fill="url(#paint20_linear_1_1340)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1340" x1="22.5" x2="22.5" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_1340" x1="8.16372" x2="8.16372" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_1340" x1="96.1726" x2="96.1726" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_1340" x1="104.934" x2="104.934" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_1340" x1="51.7699" x2="51.7699" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_1340" x1="130.42" x2="130.42" y1="0" y2="18.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_1340" x1="39.823" x2="39.823" y1="3.66102" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_1340" x1="77.2566" x2="77.2566" y1="5.49153" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_1340" x1="77.2566" x2="77.2566" y1="0" y2="1.83051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_1340" x1="62.9204" x2="62.9204" y1="8.69492" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_1340" x1="122.257" x2="122.257" y1="16.0169" y2="18.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_1340" x1="121.858" x2="121.858" y1="0" y2="1.83051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_1340" x1="118.075" x2="118.075" y1="21.0508" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_1340" x1="62.9204" x2="62.9204" y1="0" y2="4.11864">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_1340" x1="127.434" x2="127.434" y1="0" y2="0.457627">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_1340" x1="127.235" x2="127.235" y1="1.83051" y2="2.83051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_1340" x1="127.832" x2="127.832" y1="16.0169" y2="17.0169">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_1340" x1="127.633" x2="127.633" y1="17.8475" y2="18.8475">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_1340" x1="102.146" x2="102.146" y1="24.7119" y2="25.1695">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_1340" x1="103.642" x2="103.642" y1="24.7119" y2="25.7119">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_1340" x1="103.243" x2="103.243" y1="24.7119" y2="25.7119">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#1d3557] h-[123px] overflow-clip relative rounded-[24px] shrink-0 w-full">
      <Frame123 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p1f922a00} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame21 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">250m</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p965f80} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame22 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">12분</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p3225ef80} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame76() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame23 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">8명</p>
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame75 />
      <Frame76 />
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame74 />
      <Frame77 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-full whitespace-pre-wrap">매장 리스트</p>
      <Frame78 />
    </div>
  );
}

function Frame80() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex flex-col gap-[5px] items-start p-[8px] relative rounded-[24px] shrink-0 w-[253px]">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame20 />
      <Frame79 />
    </div>
  );
}

function Frame24() {
  return <div className="bg-[#1d3557] h-[123px] rounded-[24px] shrink-0 w-full" />;
}

function Frame25() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p1f922a00} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame86() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame25 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">250m</p>
    </div>
  );
}

function Frame26() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p965f80} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame88() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame26 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">12분</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p3225ef80} fill="var(--fill-0, #444444)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame89() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame27 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">8명</p>
    </div>
  );
}

function Frame87() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame88 />
      <Frame89 />
    </div>
  );
}

function Frame85() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame86 />
      <Frame87 />
    </div>
  );
}

function Frame84() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-full whitespace-pre-wrap">매장 리스트</p>
      <Frame85 />
    </div>
  );
}

function Frame81() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex flex-col gap-[5px] items-start p-[8px] relative rounded-[24px] shrink-0 w-[253px]">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame24 />
      <Frame84 />
    </div>
  );
}

function Frame82() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame80 />
      <Frame81 />
    </div>
  );
}

function Frame83() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[17px] top-[675px] w-[518px]">
      <Frame73 />
      <Frame82 />
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[22px] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px] w-[44px] whitespace-pre-wrap">더보기</p>
      <div className="h-[12px] relative shrink-0 w-[7px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
          <path d={svgPaths.p1fb28072} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[357px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px]">{`이벤트 & 혜택`}</p>
      <Frame71 />
    </div>
  );
}

function Frame92() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[1.5] relative shrink-0 text-black w-[141px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[16px] tracking-[-0.304px] w-full">OUTBACK</p>
      <p className="relative shrink-0 text-[12px] tracking-[-0.228px] w-full">{`첫 방문 시 5000원 할인 혜택  `}</p>
    </div>
  );
}

function Frame91() {
  return (
    <div className="bg-[rgba(29,53,87,0.1)] content-stretch flex gap-[28px] items-center px-[24px] py-[16px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame92 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[0] relative shrink-0 text-[0px] text-black tracking-[-0.608px]">
        <span className="leading-[1.5] text-[40px]">20</span>
        <span className="leading-[1.5] text-[16px]">%</span>
      </p>
    </div>
  );
}

function Frame95() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[1.5] relative shrink-0 text-black w-[141px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[16px] tracking-[-0.304px] w-full">OUTBACK</p>
      <p className="relative shrink-0 text-[12px] tracking-[-0.228px] w-full">{`첫 방문 시 5000원 할인 혜택  `}</p>
    </div>
  );
}

function Frame94() {
  return (
    <div className="bg-[rgba(29,53,87,0.1)] content-stretch flex gap-[28px] items-center px-[24px] py-[16px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame95 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[0] relative shrink-0 text-[0px] text-black tracking-[-0.608px]">
        <span className="leading-[1.5] text-[40px]">20</span>
        <span className="leading-[1.5] text-[16px]">%</span>
      </p>
    </div>
  );
}

function Frame90() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame91 />
      <Frame94 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p35138a00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame49() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame28 />
    </div>
  );
}

function Frame97() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col gap-[16px] items-start p-[12px] relative rounded-[24px] shrink-0 w-[120px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame49 />
      <div className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[16px] text-black text-right tracking-[-0.304px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">생일 쿠폰</p>
        <p>30% 할인</p>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p35138a00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame29 />
    </div>
  );
}

function Frame98() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col gap-[16px] items-start p-[12px] relative rounded-[24px] shrink-0 w-[120px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame50 />
      <div className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[16px] text-black text-right tracking-[-0.304px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">생일 쿠폰</p>
        <p>30% 할인</p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p35138a00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame51() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame30 />
    </div>
  );
}

function Frame99() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col gap-[16px] items-start p-[12px] relative rounded-[24px] shrink-0 w-[120px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame51 />
      <div className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[16px] text-black text-right tracking-[-0.304px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">생일 쿠폰</p>
        <p>30% 할인</p>
      </div>
    </div>
  );
}

function Frame96() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e9f1e5] border-solid inset-0 pointer-events-none" />
      <Frame97 />
      <Frame98 />
      <Frame99 />
    </div>
  );
}

function Frame93() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[957px] w-[563px]">
      <Frame72 />
      <Frame90 />
      <Frame96 />
    </div>
  );
}

function Frame125() {
  return (
    <div className="absolute h-[10px] left-[16px] top-[36px] w-[50px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 10">
        <g id="Frame 399">
          <path d={svgPaths.p3cb03b80} fill="url(#paint0_linear_1_1305)" id="Vector" />
          <path d={svgPaths.p3c60e900} fill="url(#paint1_linear_1_1305)" id="Vector_2" />
          <path d={svgPaths.p5b26200} fill="url(#paint2_linear_1_1305)" id="Vector_3" />
          <path d={svgPaths.p8d1de80} fill="url(#paint3_linear_1_1305)" id="Vector_4" />
          <path d={svgPaths.p39077b00} fill="url(#paint4_linear_1_1305)" id="Vector_5" />
          <path d={svgPaths.pba43600} fill="url(#paint5_linear_1_1305)" id="Vector_6" />
          <path d={svgPaths.p2a315a00} fill="url(#paint6_linear_1_1305)" id="Vector_7" />
          <path d={svgPaths.p3540c700} fill="url(#paint7_linear_1_1305)" id="Vector_8" />
          <path d={svgPaths.pf225880} fill="url(#paint8_linear_1_1305)" id="Vector_9" />
          <path d={svgPaths.pca7f300} fill="url(#paint9_linear_1_1305)" id="Vector_10" />
          <path d={svgPaths.p984f000} fill="url(#paint10_linear_1_1305)" id="Vector_11" />
          <path d={svgPaths.p16569600} fill="url(#paint11_linear_1_1305)" id="Vector_12" />
          <path d={svgPaths.p2c961d00} fill="url(#paint12_linear_1_1305)" id="Vector_13" />
          <path d={svgPaths.p10334e00} fill="url(#paint13_linear_1_1305)" id="Vector_14" />
          <path d={svgPaths.pa2ff700} fill="url(#paint14_linear_1_1305)" id="Vector_15" />
          <path d={svgPaths.p2a93de80} fill="url(#paint15_linear_1_1305)" id="Vector_16" />
          <path d={svgPaths.p32c73b00} fill="url(#paint16_linear_1_1305)" id="Vector_17" />
          <path d={svgPaths.p682ba00} fill="url(#paint17_linear_1_1305)" id="Vector_18" />
          <path d={svgPaths.p28881d00} fill="url(#paint18_linear_1_1305)" id="Vector_19" />
          <path d={svgPaths.pdbe8080} fill="url(#paint19_linear_1_1305)" id="Vector_20" />
          <path d={svgPaths.p3f853800} fill="url(#paint20_linear_1_1305)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1305" x1="8.33333" x2="8.33333" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_1305" x1="3.0236" x2="3.0236" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_1305" x1="35.6195" x2="35.6195" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_1305" x1="38.8643" x2="38.8643" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_1305" x1="19.174" x2="19.174" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_1305" x1="48.3038" x2="48.3038" y1="9.66919e-10" y2="6.77966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_1305" x1="14.7493" x2="14.7493" y1="1.35593" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_1305" x1="28.6136" x2="28.6136" y1="2.0339" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_1305" x1="28.6136" x2="28.6136" y1="9.66919e-10" y2="0.677966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_1305" x1="23.3038" x2="23.3038" y1="3.22034" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_1305" x1="45.2802" x2="45.2802" y1="5.9322" y2="6.77966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_1305" x1="45.1327" x2="45.1327" y1="9.66919e-10" y2="0.677966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_1305" x1="43.7316" x2="43.7316" y1="7.79661" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_1305" x1="23.3038" x2="23.3038" y1="9.72468e-10" y2="1.52542">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_1305" x1="47.1976" x2="47.1976" y1="9.66919e-10" y2="0.169492">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_1305" x1="47.1239" x2="47.1239" y1="0.677966" y2="1.67797">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_1305" x1="47.3451" x2="47.3451" y1="5.9322" y2="6.9322">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_1305" x1="47.2714" x2="47.2714" y1="6.61017" y2="7.61017">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_1305" x1="37.8319" x2="37.8319" y1="9.15254" y2="9.32203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_1305" x1="38.7006" x2="38.7006" y1="9.15254" y2="10.1525">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_1305" x1="38.5531" x2="38.5531" y1="9.15254" y2="10.1525">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame31() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[24px] shrink-0 size-[82px]">
      <Frame125 />
    </div>
  );
}

function Frame105() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center p-[4px] relative rounded-[12px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">12회 방문</p>
    </div>
  );
}

function Frame102() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black tracking-[-0.54px]">커피코너 강남점</p>
      <Frame105 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p16155e00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame107() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame32 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">250m</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p20cd5a00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame108() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame33 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">평균 12분</p>
    </div>
  );
}

function Frame106() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame107 />
      <Frame108 />
    </div>
  );
}

function Frame101() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[238px]">
      <Frame102 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">카페</p>
      <Frame106 />
    </div>
  );
}

function Frame100() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative w-full">
          <Frame31 />
          <Frame101 />
        </div>
      </div>
    </div>
  );
}

function Frame126() {
  return (
    <div className="absolute h-[10px] left-[16px] top-[36px] w-[50px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 10">
        <g id="Frame 399">
          <path d={svgPaths.p3cb03b80} fill="url(#paint0_linear_1_1395)" id="Vector" />
          <path d={svgPaths.p3c60e900} fill="url(#paint1_linear_1_1395)" id="Vector_2" />
          <path d={svgPaths.p5b26200} fill="url(#paint2_linear_1_1395)" id="Vector_3" />
          <path d={svgPaths.p8d1de80} fill="url(#paint3_linear_1_1395)" id="Vector_4" />
          <path d={svgPaths.p39077b00} fill="url(#paint4_linear_1_1395)" id="Vector_5" />
          <path d={svgPaths.pba43600} fill="url(#paint5_linear_1_1395)" id="Vector_6" />
          <path d={svgPaths.p2a315a00} fill="url(#paint6_linear_1_1395)" id="Vector_7" />
          <path d={svgPaths.p3540c700} fill="url(#paint7_linear_1_1395)" id="Vector_8" />
          <path d={svgPaths.pf225880} fill="url(#paint8_linear_1_1395)" id="Vector_9" />
          <path d={svgPaths.pca7f300} fill="url(#paint9_linear_1_1395)" id="Vector_10" />
          <path d={svgPaths.p984f000} fill="url(#paint10_linear_1_1395)" id="Vector_11" />
          <path d={svgPaths.p16569600} fill="url(#paint11_linear_1_1395)" id="Vector_12" />
          <path d={svgPaths.p2c961d00} fill="url(#paint12_linear_1_1395)" id="Vector_13" />
          <path d={svgPaths.p10334e00} fill="url(#paint13_linear_1_1395)" id="Vector_14" />
          <path d={svgPaths.pa2ff700} fill="url(#paint14_linear_1_1395)" id="Vector_15" />
          <path d={svgPaths.p2a93de80} fill="url(#paint15_linear_1_1395)" id="Vector_16" />
          <path d={svgPaths.p32c73b00} fill="url(#paint16_linear_1_1395)" id="Vector_17" />
          <path d={svgPaths.p682ba00} fill="url(#paint17_linear_1_1395)" id="Vector_18" />
          <path d={svgPaths.p28881d00} fill="url(#paint18_linear_1_1395)" id="Vector_19" />
          <path d={svgPaths.pdbe8080} fill="url(#paint19_linear_1_1395)" id="Vector_20" />
          <path d={svgPaths.p3f853800} fill="url(#paint20_linear_1_1395)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1395" x1="8.33333" x2="8.33333" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_1395" x1="3.0236" x2="3.0236" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_1395" x1="35.6195" x2="35.6195" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_1395" x1="38.8643" x2="38.8643" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_1395" x1="19.174" x2="19.174" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_1395" x1="48.3038" x2="48.3038" y1="9.66919e-10" y2="6.77966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_1395" x1="14.7493" x2="14.7493" y1="1.35593" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_1395" x1="28.6136" x2="28.6136" y1="2.0339" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_1395" x1="28.6136" x2="28.6136" y1="9.66919e-10" y2="0.677966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_1395" x1="23.3038" x2="23.3038" y1="3.22034" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_1395" x1="45.2802" x2="45.2802" y1="5.9322" y2="6.77966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_1395" x1="45.1327" x2="45.1327" y1="9.66919e-10" y2="0.677966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_1395" x1="43.7316" x2="43.7316" y1="7.79661" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_1395" x1="23.3038" x2="23.3038" y1="9.66919e-10" y2="1.52542">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_1395" x1="47.1976" x2="47.1976" y1="9.66919e-10" y2="0.169492">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_1395" x1="47.1239" x2="47.1239" y1="0.677966" y2="1.67797">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_1395" x1="47.3451" x2="47.3451" y1="5.9322" y2="6.9322">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_1395" x1="47.2714" x2="47.2714" y1="6.61017" y2="7.61017">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_1395" x1="37.8319" x2="37.8319" y1="9.15254" y2="9.32203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_1395" x1="38.7006" x2="38.7006" y1="9.15254" y2="10.1525">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_1395" x1="38.5531" x2="38.5531" y1="9.15254" y2="10.1525">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame34() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[24px] shrink-0 size-[82px]">
      <Frame126 />
    </div>
  );
}

function Frame112() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center p-[4px] relative rounded-[12px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">12회 방문</p>
    </div>
  );
}

function Frame111() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black tracking-[-0.54px]">커피코너 강남점</p>
      <Frame112 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p16155e00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame114() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame35 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">250m</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p20cd5a00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame115() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame36 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">평균 12분</p>
    </div>
  );
}

function Frame113() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame114 />
      <Frame115 />
    </div>
  );
}

function Frame110() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[238px]">
      <Frame111 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">카페</p>
      <Frame113 />
    </div>
  );
}

function Frame109() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative w-full">
          <Frame34 />
          <Frame110 />
        </div>
      </div>
    </div>
  );
}

function Frame127() {
  return (
    <div className="absolute h-[10px] left-[16px] top-[36px] w-[50px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 10">
        <g id="Frame 399">
          <path d={svgPaths.p3cb03b80} fill="url(#paint0_linear_1_1395)" id="Vector" />
          <path d={svgPaths.p3c60e900} fill="url(#paint1_linear_1_1395)" id="Vector_2" />
          <path d={svgPaths.p5b26200} fill="url(#paint2_linear_1_1395)" id="Vector_3" />
          <path d={svgPaths.p8d1de80} fill="url(#paint3_linear_1_1395)" id="Vector_4" />
          <path d={svgPaths.p39077b00} fill="url(#paint4_linear_1_1395)" id="Vector_5" />
          <path d={svgPaths.pba43600} fill="url(#paint5_linear_1_1395)" id="Vector_6" />
          <path d={svgPaths.p2a315a00} fill="url(#paint6_linear_1_1395)" id="Vector_7" />
          <path d={svgPaths.p3540c700} fill="url(#paint7_linear_1_1395)" id="Vector_8" />
          <path d={svgPaths.pf225880} fill="url(#paint8_linear_1_1395)" id="Vector_9" />
          <path d={svgPaths.pca7f300} fill="url(#paint9_linear_1_1395)" id="Vector_10" />
          <path d={svgPaths.p984f000} fill="url(#paint10_linear_1_1395)" id="Vector_11" />
          <path d={svgPaths.p16569600} fill="url(#paint11_linear_1_1395)" id="Vector_12" />
          <path d={svgPaths.p2c961d00} fill="url(#paint12_linear_1_1395)" id="Vector_13" />
          <path d={svgPaths.p10334e00} fill="url(#paint13_linear_1_1395)" id="Vector_14" />
          <path d={svgPaths.pa2ff700} fill="url(#paint14_linear_1_1395)" id="Vector_15" />
          <path d={svgPaths.p2a93de80} fill="url(#paint15_linear_1_1395)" id="Vector_16" />
          <path d={svgPaths.p32c73b00} fill="url(#paint16_linear_1_1395)" id="Vector_17" />
          <path d={svgPaths.p682ba00} fill="url(#paint17_linear_1_1395)" id="Vector_18" />
          <path d={svgPaths.p28881d00} fill="url(#paint18_linear_1_1395)" id="Vector_19" />
          <path d={svgPaths.pdbe8080} fill="url(#paint19_linear_1_1395)" id="Vector_20" />
          <path d={svgPaths.p3f853800} fill="url(#paint20_linear_1_1395)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1395" x1="8.33333" x2="8.33333" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_1395" x1="3.0236" x2="3.0236" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_1395" x1="35.6195" x2="35.6195" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_1395" x1="38.8643" x2="38.8643" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_1395" x1="19.174" x2="19.174" y1="9.66919e-10" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_1395" x1="48.3038" x2="48.3038" y1="9.66919e-10" y2="6.77966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_1395" x1="14.7493" x2="14.7493" y1="1.35593" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_1395" x1="28.6136" x2="28.6136" y1="2.0339" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_1395" x1="28.6136" x2="28.6136" y1="9.66919e-10" y2="0.677966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_1395" x1="23.3038" x2="23.3038" y1="3.22034" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_1395" x1="45.2802" x2="45.2802" y1="5.9322" y2="6.77966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_1395" x1="45.1327" x2="45.1327" y1="9.66919e-10" y2="0.677966">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_1395" x1="43.7316" x2="43.7316" y1="7.79661" y2="10">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_1395" x1="23.3038" x2="23.3038" y1="9.66919e-10" y2="1.52542">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_1395" x1="47.1976" x2="47.1976" y1="9.66919e-10" y2="0.169492">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_1395" x1="47.1239" x2="47.1239" y1="0.677966" y2="1.67797">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_1395" x1="47.3451" x2="47.3451" y1="5.9322" y2="6.9322">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_1395" x1="47.2714" x2="47.2714" y1="6.61017" y2="7.61017">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_1395" x1="37.8319" x2="37.8319" y1="9.15254" y2="9.32203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_1395" x1="38.7006" x2="38.7006" y1="9.15254" y2="10.1525">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_1395" x1="38.5531" x2="38.5531" y1="9.15254" y2="10.1525">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame37() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[24px] shrink-0 size-[82px]">
      <Frame127 />
    </div>
  );
}

function Frame119() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center p-[4px] relative rounded-[12px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">12회 방문</p>
    </div>
  );
}

function Frame118() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black tracking-[-0.54px]">커피코너 강남점</p>
      <Frame119 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p16155e00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame121() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame38 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">250m</p>
    </div>
  );
}

function Frame39() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p20cd5a00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame122() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame39 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">평균 12분</p>
    </div>
  );
}

function Frame120() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame121 />
      <Frame122 />
    </div>
  );
}

function Frame117() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[238px]">
      <Frame118 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-[min-content] whitespace-pre-wrap">카페</p>
      <Frame120 />
    </div>
  );
}

function Frame116() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[12px] relative w-full">
          <Frame37 />
          <Frame117 />
        </div>
      </div>
    </div>
  );
}

function Frame103() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame100 />
      <Frame109 />
      <Frame116 />
    </div>
  );
}

function Frame104() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[17px] top-[1261px] w-[357px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">자주 방문한 매장</p>
      <Frame103 />
    </div>
  );
}

function Frame124() {
  return (
    <div className="absolute h-[27px] left-[16px] top-[72px] w-[135px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 135 27">
        <g id="Frame 397">
          <path d={svgPaths.p2c7f9800} fill="url(#paint0_linear_1_1340)" id="Vector" />
          <path d={svgPaths.p1a5f5b00} fill="url(#paint1_linear_1_1340)" id="Vector_2" />
          <path d={svgPaths.p2266af00} fill="url(#paint2_linear_1_1340)" id="Vector_3" />
          <path d={svgPaths.p5e44800} fill="url(#paint3_linear_1_1340)" id="Vector_4" />
          <path d={svgPaths.p2ec55480} fill="url(#paint4_linear_1_1340)" id="Vector_5" />
          <path d={svgPaths.p3ce73f00} fill="url(#paint5_linear_1_1340)" id="Vector_6" />
          <path d={svgPaths.p36e581c0} fill="url(#paint6_linear_1_1340)" id="Vector_7" />
          <path d={svgPaths.p34691420} fill="url(#paint7_linear_1_1340)" id="Vector_8" />
          <path d={svgPaths.p21268f00} fill="url(#paint8_linear_1_1340)" id="Vector_9" />
          <path d={svgPaths.pff90f00} fill="url(#paint9_linear_1_1340)" id="Vector_10" />
          <path d={svgPaths.pa585a00} fill="url(#paint10_linear_1_1340)" id="Vector_11" />
          <path d={svgPaths.p306f1f70} fill="url(#paint11_linear_1_1340)" id="Vector_12" />
          <path d={svgPaths.p2341aa00} fill="url(#paint12_linear_1_1340)" id="Vector_13" />
          <path d={svgPaths.p82c4200} fill="url(#paint13_linear_1_1340)" id="Vector_14" />
          <path d={svgPaths.p254d2c00} fill="url(#paint14_linear_1_1340)" id="Vector_15" />
          <path d={svgPaths.p6c68570} fill="url(#paint15_linear_1_1340)" id="Vector_16" />
          <path d={svgPaths.p363cff80} fill="url(#paint16_linear_1_1340)" id="Vector_17" />
          <path d={svgPaths.p259e3860} fill="url(#paint17_linear_1_1340)" id="Vector_18" />
          <path d={svgPaths.p3d1cf980} fill="url(#paint18_linear_1_1340)" id="Vector_19" />
          <path d={svgPaths.p233d71f0} fill="url(#paint19_linear_1_1340)" id="Vector_20" />
          <path d={svgPaths.p39724000} fill="url(#paint20_linear_1_1340)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_1340" x1="22.5" x2="22.5" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_1340" x1="8.16372" x2="8.16372" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_1340" x1="96.1726" x2="96.1726" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_1340" x1="104.934" x2="104.934" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_1340" x1="51.7699" x2="51.7699" y1="0" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_1340" x1="130.42" x2="130.42" y1="0" y2="18.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_1340" x1="39.823" x2="39.823" y1="3.66102" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_1340" x1="77.2566" x2="77.2566" y1="5.49153" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_1340" x1="77.2566" x2="77.2566" y1="0" y2="1.83051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_1340" x1="62.9204" x2="62.9204" y1="8.69492" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_1340" x1="122.257" x2="122.257" y1="16.0169" y2="18.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_1340" x1="121.858" x2="121.858" y1="0" y2="1.83051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_1340" x1="118.075" x2="118.075" y1="21.0508" y2="27">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_1340" x1="62.9204" x2="62.9204" y1="0" y2="4.11864">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_1340" x1="127.434" x2="127.434" y1="0" y2="0.457627">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_1340" x1="127.235" x2="127.235" y1="1.83051" y2="2.83051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_1340" x1="127.832" x2="127.832" y1="16.0169" y2="17.0169">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_1340" x1="127.633" x2="127.633" y1="17.8475" y2="18.8475">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_1340" x1="102.146" x2="102.146" y1="24.7119" y2="25.1695">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_1340" x1="103.642" x2="103.642" y1="24.7119" y2="25.7119">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_1340" x1="103.243" x2="103.243" y1="24.7119" y2="25.7119">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="홈_개인">
      <StatusBarIPhone />
      <Frame5 />
      <Frame60 />
      <Component1 />
      <HomeIndicator />
      <Frame68 />
      <Frame69 />
      <Frame83 />
      <Frame93 />
      <Frame104 />
      <Frame124 />
    </div>
  );
}
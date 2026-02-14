import svgPaths from "./svg-w3c1xyxpcv";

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
    <div className="absolute left-[20px] size-[24px] top-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p15014500} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Component1() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#f2f7f0] h-[60px] left-[calc(50%+0.5px)] overflow-clip top-[54px] w-[391px]" data-name="헤더">
      <Frame1 />
      <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] left-[195.5px] text-[18px] text-black text-center top-[18px] tracking-[-0.54px]">대기고객 목록</p>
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

function Frame2() {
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

function Frame3() {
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

function Frame4() {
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

function Frame5() {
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

function Frame21() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[15px] top-[12px]">
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-[#e9f1e5] h-[60px] relative rounded-[36px] shrink-0 w-[282px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame21 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Frame6() {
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

function Frame20() {
  return (
    <div className="bg-[#e9f1e5] relative rounded-[100px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame6 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Component2() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[16px] items-center left-1/2 px-[16px] top-[1040px] w-[390px]" data-name="탭바_기업">
      <Frame19 />
      <Frame20 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p352a5680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 text-black w-[62px] whitespace-pre-wrap">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal leading-[22px] relative shrink-0 text-[32px] text-center w-full">3팀</p>
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] tracking-[-0.304px] w-full">현재 대기</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex gap-[8px] h-[70px] items-center relative shrink-0 w-[136px]">
      <Frame7 />
      <Frame32 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="Frame">
          <path d={svgPaths.p30dcda0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 text-black w-[91px] whitespace-pre-wrap">
      <p className="font-['Noto_Sans_KR:Regular',sans-serif] font-normal h-[30px] leading-[22px] relative shrink-0 text-[32px] text-center w-full">20분</p>
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] tracking-[-0.304px] w-full">평균 대기시간</p>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex gap-[8px] h-[70px] items-center relative shrink-0 w-[136px]">
      <Frame8 />
      <Frame33 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute bg-[#f4eed5] content-stretch flex gap-[24px] h-[108px] items-center justify-center left-[15px] rounded-[24px] top-[138px] w-[358px]">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame34 />
      <div className="flex h-[56px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[56px]">
            <div className="absolute inset-[-0.75px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 0.75">
                <line id="Line 1" stroke="var(--stroke-0, #898989)" strokeWidth="0.75" x2="56" y1="0.375" y2="0.375" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Frame35 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[24px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">약 18분</p>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[4px] h-[32px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[38px] justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-[92px]">
        <p className="leading-[1.5] whitespace-pre-wrap">A-027/2명</p>
      </div>
      <Frame37 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col h-[52px] items-start relative shrink-0 w-[150px]">
      <Frame38 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-full whitespace-pre-wrap">창가 자리 요청</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <path d={svgPaths.p1cc9e900} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame9 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="h-[32px] relative shrink-0 w-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 32">
        <g id="Frame">
          <path d={svgPaths.pc024df2} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-[#ffc857] content-stretch flex flex-col items-start overflow-clip px-[6px] py-[8px] relative rounded-[100px] shrink-0 w-[48px]">
      <Frame10 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame23 />
      <Frame22 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-[#dde4e1] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[72px] items-center justify-center p-[16px] relative w-full">
          <Frame39 />
          <Frame40 />
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[24px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">약 18분</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex gap-[4px] h-[32px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[38px] justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-[92px]">
        <p className="leading-[1.5] whitespace-pre-wrap">A-027/2명</p>
      </div>
      <Frame45 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col h-[52px] items-start relative shrink-0 w-[150px]">
      <Frame44 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-full whitespace-pre-wrap">창가 자리 요청</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <path d={svgPaths.p1cc9e900} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame11 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="h-[32px] relative shrink-0 w-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 32">
        <g id="Frame">
          <path d={svgPaths.pc024df2} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#ffc857] content-stretch flex flex-col items-start overflow-clip px-[6px] py-[8px] relative rounded-[100px] shrink-0 w-[48px]">
      <Frame12 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame24 />
      <Frame25 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-[#dde4e1] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[72px] items-center justify-center p-[16px] relative w-full">
          <Frame43 />
          <Frame48 />
        </div>
      </div>
    </div>
  );
}

function Frame52() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[24px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">약 18분</p>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[4px] h-[32px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[38px] justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-[92px]">
        <p className="leading-[1.5] whitespace-pre-wrap">A-027/2명</p>
      </div>
      <Frame52 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col h-[52px] items-start relative shrink-0 w-[150px]">
      <Frame51 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-full whitespace-pre-wrap">창가 자리 요청</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <path d={svgPaths.p1cc9e900} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame13 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="h-[32px] relative shrink-0 w-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 32">
        <g id="Frame">
          <path d={svgPaths.pc024df2} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#ffc857] content-stretch flex flex-col items-start overflow-clip px-[6px] py-[8px] relative rounded-[100px] shrink-0 w-[48px]">
      <Frame14 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame26 />
      <Frame27 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="bg-[#dde4e1] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[72px] items-center justify-center p-[16px] relative w-full">
          <Frame50 />
          <Frame53 />
        </div>
      </div>
    </div>
  );
}

function Frame57() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[24px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">약 18분</p>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex gap-[4px] h-[32px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[38px] justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-[92px]">
        <p className="leading-[1.5] whitespace-pre-wrap">A-027/2명</p>
      </div>
      <Frame57 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-col h-[52px] items-start relative shrink-0 w-[150px]">
      <Frame56 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-full whitespace-pre-wrap">창가 자리 요청</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <path d={svgPaths.p1cc9e900} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame28() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame15 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="h-[32px] relative shrink-0 w-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 32">
        <g id="Frame">
          <path d={svgPaths.pc024df2} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-[#ffc857] content-stretch flex flex-col items-start overflow-clip px-[6px] py-[8px] relative rounded-[100px] shrink-0 w-[48px]">
      <Frame16 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame28 />
      <Frame29 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="bg-[#dde4e1] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[72px] items-center justify-center p-[16px] relative w-full">
          <Frame55 />
          <Frame58 />
        </div>
      </div>
    </div>
  );
}

function Frame62() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[24px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[12px] text-black tracking-[-0.228px]">약 18분</p>
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex gap-[4px] h-[32px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[38px] justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-[92px]">
        <p className="leading-[1.5] whitespace-pre-wrap">A-027/2명</p>
      </div>
      <Frame62 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-col h-[52px] items-start relative shrink-0 w-[150px]">
      <Frame61 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-full whitespace-pre-wrap">창가 자리 요청</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Frame">
          <path d={svgPaths.p1cc9e900} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame30() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame17 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-[32px] relative shrink-0 w-[36px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 32">
        <g id="Frame">
          <path d={svgPaths.pc024df2} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame31() {
  return (
    <div className="bg-[#ffc857] content-stretch flex flex-col items-start overflow-clip px-[6px] py-[8px] relative rounded-[100px] shrink-0 w-[48px]">
      <Frame18 />
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame30 />
      <Frame31 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="bg-[#dde4e1] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[72px] items-center justify-center p-[16px] relative w-full">
          <Frame60 />
          <Frame63 />
        </div>
      </div>
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full">
      <Frame41 />
      <Frame42 />
      <Frame49 />
      <Frame54 />
      <Frame59 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[270px] w-[357px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">대기 고객 목록</p>
      <Frame46 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="기업_대기고객 목록">
      <StatusBarIPhone />
      <Component1 />
      <HomeIndicator />
      <Component2 />
      <Frame36 />
      <Frame47 />
    </div>
  );
}
import svgPaths from "./svg-y8nhamfjm1";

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

function Frame30() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[15px] top-[12px]">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="bg-[#e9f1e5] h-[60px] relative rounded-[36px] shrink-0 w-[282px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame30 />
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

function Frame29() {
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
    <div className="-translate-x-1/2 absolute bottom-[34px] content-stretch flex gap-[16px] items-center left-[calc(50%+1px)] px-[16px] w-[390px]" data-name="탭바_기업">
      <Frame28 />
      <Frame29 />
    </div>
  );
}

function Frame6() {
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

function Component2() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#f2f7f0] h-[60px] left-[calc(50%+0.5px)] overflow-clip top-[50px] w-[391px]" data-name="헤더">
      <Frame6 />
      <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] left-[195.5px] text-[18px] text-black text-center top-[18px] tracking-[-0.54px]">설정</p>
    </div>
  );
}

function Frame7() {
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

function Frame36() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame7 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">알림</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[322px]">
      <Frame36 />
      <Frame8 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-[18px] pr-[13px] py-[18px] relative w-full">
          <Frame37 />
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p6a2eb00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame9 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">위치</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[322px]">
      <Frame39 />
      <Frame10 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-[18px] pr-[13px] py-[18px] relative w-full">
          <Frame38 />
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p26a5a400} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Frame">
      <Frame12 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame11 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">개인정보</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame40() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[18px] top-[18px] w-[322px]">
      <Frame41 />
      <Frame13 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="h-[60px] overflow-clip relative shrink-0 w-full">
      <Frame40 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3093cf80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Frame">
      <Frame15 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame14 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">언어</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame42() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[18px] top-[18px] w-[322px]">
      <Frame43 />
      <Frame16 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="h-[60px] overflow-clip relative shrink-0 w-full">
      <Frame42 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex flex-col items-start relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame32 />
      <Frame33 />
      <Frame34 />
      <Frame35 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[333px] w-[358px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">설정</p>
      <Frame58 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p26a5a400} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Frame">
      <Frame18 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame17 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">신고하기</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame46() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[18px] top-[18px] w-[322px]">
      <Frame47 />
      <Frame19 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="absolute h-[60px] left-0 overflow-clip top-[120px] w-[358px]">
      <Frame46 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p1ffa6980} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Frame">
      <Frame21 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame20 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">FAQ</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame48() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[18px] top-[19px] w-[322px]">
      <Frame49 />
      <Frame22 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#f4eed5] h-[180px] relative rounded-[15px] shrink-0 w-full">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame45 />
        <Frame48 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#fecc67] border-solid inset-0 pointer-events-none rounded-[15px]" />
    </div>
  );
}

function Frame60() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[651px] w-[358px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">고객센터</p>
      <Frame44 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p6a2eb00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame23 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">문의하기</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[322px]">
      <Frame52 />
      <Frame24 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[14px] overflow-clip pl-[18px] pr-[13px] py-[18px] top-[747px] w-[358px]">
      <Frame51 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute left-px size-[24px] top-0" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p21d84980} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Frame">
      <Frame26 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <Frame25 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">가족/친구 공유 설정</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p3ecf1680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[322px]">
      <Frame55 />
      <Frame27 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[12px] shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-[18px] pr-[13px] py-[18px] relative w-full">
          <Frame54 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame61() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[903px] w-[358px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">공유</p>
      <Frame53 />
    </div>
  );
}

function Frame31() {
  return <div className="bg-[#1d3557] rounded-[100px] shrink-0 size-[70px]" />;
}

function Frame56() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[24px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">프로필 편집</p>
    </div>
  );
}

function Frame57() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-[calc(25%+32.5px)] top-[134px] w-[131px]">
      <Frame31 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[30px] leading-[1.5] relative shrink-0 text-[20px] text-black text-center tracking-[-0.6px] w-full whitespace-pre-wrap">정예림</p>
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] h-[31px] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px] w-full whitespace-pre-wrap">ssss@gmail.com</p>
      <Frame56 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="설정">
      <StatusBarIPhone />
      <HomeIndicator />
      <Component1 />
      <Component2 />
      <Frame59 />
      <Frame60 />
      <Frame50 />
      <Frame61 />
      <Frame57 />
    </div>
  );
}
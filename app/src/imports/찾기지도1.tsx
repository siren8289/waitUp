import svgPaths from "./svg-g0icm2gp3g";
import imgMapMakerSeoulSouthKoreaCleanCut from "figma:asset/f6e99011f100876c822ffd7b61f7c4624590aec4.png";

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
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p3aa29e00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame35() {
  return (
    <div className="bg-[#ffc857] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <Frame1 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">음식점</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p22250800} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame36() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame2 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">병원</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p1267ae80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame37() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame3 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">미용실</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute left-0 size-[20px] top-0" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p3dbd7c00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Frame">
      <Frame5 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame4 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">쇼핑</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative size-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p1fd7b000} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[24px] shrink-0">
      <div className="content-stretch flex items-center overflow-clip p-[4px] relative rounded-[inherit]">
        <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1204" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <Frame6 />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame39() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-[16px] top-[77px] w-[358px]">
      <Frame35 />
      <Frame36 />
      <Frame37 />
      <Frame38 />
      <Frame18 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute left-[2px] size-[24px] top-[2px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p37c8f680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-[#d4d4d4] overflow-clip relative rounded-[24px] shrink-0 size-[28px]">
      <Frame7 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute content-stretch flex h-[30px] items-center left-[341px] top-[337px]">
      <Frame19 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute left-px size-[24px] top-[3px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p12955b80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#d4d4d4] overflow-clip relative rounded-[24px] shrink-0 size-[28px]">
      <Frame8 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame20 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="absolute content-stretch flex h-[30px] items-center justify-center left-[341px] top-[303px]">
      <Frame30 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute left-[5px] size-[20px] top-[5px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p1a14ed00} fill="var(--fill-0, #979797)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame21() {
  return (
    <div className="bg-[#d4d4d4] overflow-clip relative rounded-[12px] shrink-0 size-[30px]">
      <Frame9 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute content-stretch flex items-center left-[254px] top-[169px]">
      <Frame21 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute left-[5px] size-[20px] top-[5px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p1a14ed00} fill="var(--fill-0, #979797)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-[#d4d4d4] overflow-clip relative rounded-[12px] shrink-0 size-[30px]">
      <Frame10 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="absolute content-stretch flex items-center left-[287px] top-[229px]">
      <Frame22 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p15014500} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p14f22400} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function MdiDot() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="mdi:dot">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="mdi:dot">
          <path d={svgPaths.pe108680} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame96() {
  return (
    <div className="content-stretch flex gap-[2px] items-center justify-center relative shrink-0">
      <Frame12 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">{`날짜  `}</p>
      <MdiDot />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">인원</p>
    </div>
  );
}

function Frame97() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0">
      <div className="h-[20.5px] relative shrink-0 w-0">
        <div className="absolute inset-[0_-0.25px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.5 20.5">
            <path d="M0.25 0V20.5" id="Vector 57" stroke="var(--stroke-0, black)" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
      <Frame96 />
    </div>
  );
}

function Frame98() {
  return (
    <div className="absolute bg-[#e9f1e5] content-stretch flex h-[48px] items-center justify-between left-[16px] p-[16px] rounded-[24px] top-[16px] w-[358px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame11 />
      <Frame97 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#979797] h-[847px] left-1/2 overflow-clip top-[50px] w-[390px]">
      <div className="absolute left-[-222px] size-[815px] top-0" data-name="🌎 Map Maker: Seoul, South Korea (Clean Cut)">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMapMakerSeoulSouthKoreaCleanCut} />
      </div>
      <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[22px] left-[186px] text-[18px] text-white top-[229px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        지도
      </p>
      <Frame39 />
      <Frame29 />
      <Frame40 />
      <Frame31 />
      <Frame32 />
      <p className="-translate-x-1/2 absolute font-['SF_Pro:Medium',sans-serif] font-[510] leading-[normal] left-[268px] text-[12px] text-black text-center top-[204px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        한옥 마을
      </p>
      <p className="-translate-x-1/2 absolute font-['SF_Pro:Medium',sans-serif] font-[510] leading-[normal] left-[301px] text-[12px] text-black text-center top-[264px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        한옥 마을
      </p>
      <Frame98 />
    </div>
  );
}

function Frame23() {
  return <div className="absolute bg-[#bddcad] h-[6px] left-[178px] rounded-[4px] top-[8px] w-[36px]" />;
}

function Frame13() {
  return (
    <div className="relative size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p2ed70c80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-[#bddcad] relative rounded-[32px] shrink-0">
      <div className="content-stretch flex items-center justify-center overflow-clip p-[6px] relative rounded-[inherit]">
        <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1204" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none">
            <Frame13 />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e9f1e5] border-solid inset-0 pointer-events-none rounded-[32px]" />
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#bddcad] content-stretch flex h-[28px] items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e9f1e5] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">{`영업중 `}</p>
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">{`인기순 `}</p>
      <div className="flex h-[8px] items-center justify-center relative shrink-0 w-[14px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "2104" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[14px] relative w-[8px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d={svgPaths.p3ec99fc0} fill="var(--fill-0, #BDDCAD)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[4px] relative rounded-[43px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[43px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">이용방식</p>
      <div className="flex h-[8px] items-center justify-center relative shrink-0 w-[14px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "2104" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[14px] relative w-[8px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d={svgPaths.p38033300} fill="var(--fill-0, #BDDCAD)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex h-[28px] items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">지역</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-[4px] relative rounded-[43px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[43px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">이용방식</p>
      <div className="flex h-[8px] items-center justify-center relative shrink-0 w-[14px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "2104" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[14px] relative w-[8px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d={svgPaths.p38033300} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-[17px] top-[26px]">
      <Frame33 />
      <Frame44 />
      <Frame41 />
      <Frame42 />
      <Frame43 />
      <Frame46 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#f2f7f0] h-[725px] left-[calc(50%+0.5px)] overflow-clip rounded-tl-[24px] rounded-tr-[24px] top-[172px] w-[391px]">
      <Frame23 />
      <Frame45 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 size-[26px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Frame">
          <path d={svgPaths.p20ae1770} fill="var(--fill-0, #FFC857)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0">
      <Frame14 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">4.5(295)</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] gap-[12px] items-center leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px] w-full">
      <p className="relative shrink-0">영업중</p>
      <p className="relative shrink-0">중식</p>
      <p className="relative shrink-0">200m</p>
    </div>
  );
}

function Frame49() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">15분 대기</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0 w-[44px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px] w-full whitespace-pre-wrap">5팀</p>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[128px]">
      <Frame49 />
      <Frame50 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame52 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame47 />
      <Frame48 />
      <Frame51 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[395px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">한옥 마을</p>
      <Frame53 />
    </div>
  );
}

function Frame99() {
  return (
    <div className="absolute h-[20px] left-[15px] top-[59px] w-[103px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103 20">
        <g id="Frame 399">
          <path d={svgPaths.p29398340} fill="url(#paint0_linear_1_530)" id="Vector" />
          <path d={svgPaths.p1e7bef00} fill="url(#paint1_linear_1_530)" id="Vector_2" />
          <path d={svgPaths.p36d84f80} fill="url(#paint2_linear_1_530)" id="Vector_3" />
          <path d={svgPaths.p24e55900} fill="url(#paint3_linear_1_530)" id="Vector_4" />
          <path d={svgPaths.p30c2ba00} fill="url(#paint4_linear_1_530)" id="Vector_5" />
          <path d={svgPaths.p2c7d0e00} fill="url(#paint5_linear_1_530)" id="Vector_6" />
          <path d={svgPaths.p2abbdd00} fill="url(#paint6_linear_1_530)" id="Vector_7" />
          <path d={svgPaths.p32b25d80} fill="url(#paint7_linear_1_530)" id="Vector_8" />
          <path d={svgPaths.p93caa00} fill="url(#paint8_linear_1_530)" id="Vector_9" />
          <path d={svgPaths.p2fe75ac0} fill="url(#paint9_linear_1_530)" id="Vector_10" />
          <path d={svgPaths.p20966f00} fill="url(#paint10_linear_1_530)" id="Vector_11" />
          <path d={svgPaths.p2e4b6a00} fill="url(#paint11_linear_1_530)" id="Vector_12" />
          <path d={svgPaths.p8ac900} fill="url(#paint12_linear_1_530)" id="Vector_13" />
          <path d={svgPaths.p17287f00} fill="url(#paint13_linear_1_530)" id="Vector_14" />
          <path d={svgPaths.p2c3c7f00} fill="url(#paint14_linear_1_530)" id="Vector_15" />
          <path d={svgPaths.p321ba00} fill="url(#paint15_linear_1_530)" id="Vector_16" />
          <path d={svgPaths.pfd26080} fill="url(#paint16_linear_1_530)" id="Vector_17" />
          <path d={svgPaths.p1a0c6600} fill="url(#paint17_linear_1_530)" id="Vector_18" />
          <path d={svgPaths.p8bd3e40} fill="url(#paint18_linear_1_530)" id="Vector_19" />
          <path d={svgPaths.p319b3a00} fill="url(#paint19_linear_1_530)" id="Vector_20" />
          <path d={svgPaths.p3ad58700} fill="url(#paint20_linear_1_530)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_530" x1="17.1667" x2="17.1667" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_530" x1="6.22861" x2="6.22861" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_530" x1="73.3761" x2="73.3761" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_530" x1="80.0605" x2="80.0605" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_530" x1="39.4985" x2="39.4985" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_530" x1="99.5059" x2="99.5059" y1="1.93384e-09" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_530" x1="30.3835" x2="30.3835" y1="2.71186" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_530" x1="58.944" x2="58.944" y1="4.0678" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_530" x1="58.944" x2="58.944" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_530" x1="48.0059" x2="48.0059" y1="6.44068" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_530" x1="93.2773" x2="93.2773" y1="11.8644" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_530" x1="92.9734" x2="92.9734" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_530" x1="90.087" x2="90.087" y1="15.5932" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_530" x1="48.0059" x2="48.0059" y1="1.94494e-09" y2="3.05085">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_530" x1="97.2271" x2="97.2271" y1="1.93384e-09" y2="0.338983">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_530" x1="97.0752" x2="97.0752" y1="1.35593" y2="2.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_530" x1="97.531" x2="97.531" y1="11.8644" y2="12.8644">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_530" x1="97.3791" x2="97.3791" y1="13.2203" y2="14.2203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_530" x1="77.9336" x2="77.9336" y1="18.3051" y2="18.6441">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_530" x1="79.1932" x2="79.1932" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_530" x1="78.8894" x2="78.8894" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[12px] shrink-0 size-[132px]">
      <Frame99 />
    </div>
  );
}

function Frame100() {
  return (
    <div className="absolute h-[20px] left-[14px] top-[60px] w-[103px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103 20">
        <g id="Frame 399">
          <path d={svgPaths.p29398340} fill="url(#paint0_linear_1_530)" id="Vector" />
          <path d={svgPaths.p1e7bef00} fill="url(#paint1_linear_1_530)" id="Vector_2" />
          <path d={svgPaths.p36d84f80} fill="url(#paint2_linear_1_530)" id="Vector_3" />
          <path d={svgPaths.p24e55900} fill="url(#paint3_linear_1_530)" id="Vector_4" />
          <path d={svgPaths.p30c2ba00} fill="url(#paint4_linear_1_530)" id="Vector_5" />
          <path d={svgPaths.p2c7d0e00} fill="url(#paint5_linear_1_530)" id="Vector_6" />
          <path d={svgPaths.p2abbdd00} fill="url(#paint6_linear_1_530)" id="Vector_7" />
          <path d={svgPaths.p32b25d80} fill="url(#paint7_linear_1_530)" id="Vector_8" />
          <path d={svgPaths.p93caa00} fill="url(#paint8_linear_1_530)" id="Vector_9" />
          <path d={svgPaths.p2fe75ac0} fill="url(#paint9_linear_1_530)" id="Vector_10" />
          <path d={svgPaths.p20966f00} fill="url(#paint10_linear_1_530)" id="Vector_11" />
          <path d={svgPaths.p2e4b6a00} fill="url(#paint11_linear_1_530)" id="Vector_12" />
          <path d={svgPaths.p8ac900} fill="url(#paint12_linear_1_530)" id="Vector_13" />
          <path d={svgPaths.p17287f00} fill="url(#paint13_linear_1_530)" id="Vector_14" />
          <path d={svgPaths.p2c3c7f00} fill="url(#paint14_linear_1_530)" id="Vector_15" />
          <path d={svgPaths.p321ba00} fill="url(#paint15_linear_1_530)" id="Vector_16" />
          <path d={svgPaths.pfd26080} fill="url(#paint16_linear_1_530)" id="Vector_17" />
          <path d={svgPaths.p1a0c6600} fill="url(#paint17_linear_1_530)" id="Vector_18" />
          <path d={svgPaths.p8bd3e40} fill="url(#paint18_linear_1_530)" id="Vector_19" />
          <path d={svgPaths.p319b3a00} fill="url(#paint19_linear_1_530)" id="Vector_20" />
          <path d={svgPaths.p3ad58700} fill="url(#paint20_linear_1_530)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_530" x1="17.1667" x2="17.1667" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_530" x1="6.22861" x2="6.22861" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_530" x1="73.3761" x2="73.3761" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_530" x1="80.0605" x2="80.0605" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_530" x1="39.4985" x2="39.4985" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_530" x1="99.5059" x2="99.5059" y1="1.93384e-09" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_530" x1="30.3835" x2="30.3835" y1="2.71186" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_530" x1="58.944" x2="58.944" y1="4.0678" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_530" x1="58.944" x2="58.944" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_530" x1="48.0059" x2="48.0059" y1="6.44068" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_530" x1="93.2773" x2="93.2773" y1="11.8644" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_530" x1="92.9734" x2="92.9734" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_530" x1="90.087" x2="90.087" y1="15.5932" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_530" x1="48.0059" x2="48.0059" y1="1.94494e-09" y2="3.05085">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_530" x1="97.2271" x2="97.2271" y1="1.93384e-09" y2="0.338983">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_530" x1="97.0752" x2="97.0752" y1="1.35593" y2="2.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_530" x1="97.531" x2="97.531" y1="11.8644" y2="12.8644">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_530" x1="97.3791" x2="97.3791" y1="13.2203" y2="14.2203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_530" x1="77.9336" x2="77.9336" y1="18.3051" y2="18.6441">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_530" x1="79.1932" x2="79.1932" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_530" x1="78.8894" x2="78.8894" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame55() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[12px] shrink-0 size-[132px]">
      <Frame100 />
    </div>
  );
}

function Frame101() {
  return (
    <div className="absolute h-[20px] left-[14px] top-[56px] w-[103px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103 20">
        <g id="Frame 399">
          <path d={svgPaths.p29398340} fill="url(#paint0_linear_1_530)" id="Vector" />
          <path d={svgPaths.p1e7bef00} fill="url(#paint1_linear_1_530)" id="Vector_2" />
          <path d={svgPaths.p36d84f80} fill="url(#paint2_linear_1_530)" id="Vector_3" />
          <path d={svgPaths.p24e55900} fill="url(#paint3_linear_1_530)" id="Vector_4" />
          <path d={svgPaths.p30c2ba00} fill="url(#paint4_linear_1_530)" id="Vector_5" />
          <path d={svgPaths.p2c7d0e00} fill="url(#paint5_linear_1_530)" id="Vector_6" />
          <path d={svgPaths.p2abbdd00} fill="url(#paint6_linear_1_530)" id="Vector_7" />
          <path d={svgPaths.p32b25d80} fill="url(#paint7_linear_1_530)" id="Vector_8" />
          <path d={svgPaths.p93caa00} fill="url(#paint8_linear_1_530)" id="Vector_9" />
          <path d={svgPaths.p2fe75ac0} fill="url(#paint9_linear_1_530)" id="Vector_10" />
          <path d={svgPaths.p20966f00} fill="url(#paint10_linear_1_530)" id="Vector_11" />
          <path d={svgPaths.p2e4b6a00} fill="url(#paint11_linear_1_530)" id="Vector_12" />
          <path d={svgPaths.p8ac900} fill="url(#paint12_linear_1_530)" id="Vector_13" />
          <path d={svgPaths.p17287f00} fill="url(#paint13_linear_1_530)" id="Vector_14" />
          <path d={svgPaths.p2c3c7f00} fill="url(#paint14_linear_1_530)" id="Vector_15" />
          <path d={svgPaths.p321ba00} fill="url(#paint15_linear_1_530)" id="Vector_16" />
          <path d={svgPaths.pfd26080} fill="url(#paint16_linear_1_530)" id="Vector_17" />
          <path d={svgPaths.p1a0c6600} fill="url(#paint17_linear_1_530)" id="Vector_18" />
          <path d={svgPaths.p8bd3e40} fill="url(#paint18_linear_1_530)" id="Vector_19" />
          <path d={svgPaths.p319b3a00} fill="url(#paint19_linear_1_530)" id="Vector_20" />
          <path d={svgPaths.p3ad58700} fill="url(#paint20_linear_1_530)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_530" x1="17.1667" x2="17.1667" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_530" x1="6.22861" x2="6.22861" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_530" x1="73.3761" x2="73.3761" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_530" x1="80.0605" x2="80.0605" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_530" x1="39.4985" x2="39.4985" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_530" x1="99.5059" x2="99.5059" y1="1.93384e-09" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_530" x1="30.3835" x2="30.3835" y1="2.71186" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_530" x1="58.944" x2="58.944" y1="4.0678" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_530" x1="58.944" x2="58.944" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_530" x1="48.0059" x2="48.0059" y1="6.44068" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_530" x1="93.2773" x2="93.2773" y1="11.8644" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_530" x1="92.9734" x2="92.9734" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_530" x1="90.087" x2="90.087" y1="15.5932" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_530" x1="48.0059" x2="48.0059" y1="1.94494e-09" y2="3.05085">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_530" x1="97.2271" x2="97.2271" y1="1.93384e-09" y2="0.338983">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_530" x1="97.0752" x2="97.0752" y1="1.35593" y2="2.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_530" x1="97.531" x2="97.531" y1="11.8644" y2="12.8644">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_530" x1="97.3791" x2="97.3791" y1="13.2203" y2="14.2203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_530" x1="77.9336" x2="77.9336" y1="18.3051" y2="18.6441">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_530" x1="79.1932" x2="79.1932" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_530" x1="78.8894" x2="78.8894" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame56() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[12px] shrink-0 size-[132px]">
      <Frame101 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame24 />
      <Frame55 />
      <Frame56 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame54 />
      <Frame57 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0 size-[26px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Frame">
          <path d={svgPaths.p20ae1770} fill="var(--fill-0, #FFC857)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0">
      <Frame15 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">4.5(295)</p>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] gap-[12px] items-center leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px] w-full">
      <p className="relative shrink-0">영업중</p>
      <p className="relative shrink-0">중식</p>
      <p className="relative shrink-0">200m</p>
    </div>
  );
}

function Frame67() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">15분 대기</p>
    </div>
  );
}

function Frame68() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0 w-[44px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px] w-full whitespace-pre-wrap">5팀</p>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[128px]">
      <Frame67 />
      <Frame68 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame66 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame63 />
      <Frame64 />
      <Frame65 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[395px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">한옥 마을</p>
      <Frame62 />
    </div>
  );
}

function Frame102() {
  return (
    <div className="absolute h-[20px] left-[14px] top-[59px] w-[103px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103 20">
        <g id="Frame 399">
          <path d={svgPaths.p29398340} fill="url(#paint0_linear_1_530)" id="Vector" />
          <path d={svgPaths.p1e7bef00} fill="url(#paint1_linear_1_530)" id="Vector_2" />
          <path d={svgPaths.p36d84f80} fill="url(#paint2_linear_1_530)" id="Vector_3" />
          <path d={svgPaths.p24e55900} fill="url(#paint3_linear_1_530)" id="Vector_4" />
          <path d={svgPaths.p30c2ba00} fill="url(#paint4_linear_1_530)" id="Vector_5" />
          <path d={svgPaths.p2c7d0e00} fill="url(#paint5_linear_1_530)" id="Vector_6" />
          <path d={svgPaths.p2abbdd00} fill="url(#paint6_linear_1_530)" id="Vector_7" />
          <path d={svgPaths.p32b25d80} fill="url(#paint7_linear_1_530)" id="Vector_8" />
          <path d={svgPaths.p93caa00} fill="url(#paint8_linear_1_530)" id="Vector_9" />
          <path d={svgPaths.p2fe75ac0} fill="url(#paint9_linear_1_530)" id="Vector_10" />
          <path d={svgPaths.p20966f00} fill="url(#paint10_linear_1_530)" id="Vector_11" />
          <path d={svgPaths.p2e4b6a00} fill="url(#paint11_linear_1_530)" id="Vector_12" />
          <path d={svgPaths.p8ac900} fill="url(#paint12_linear_1_530)" id="Vector_13" />
          <path d={svgPaths.p17287f00} fill="url(#paint13_linear_1_530)" id="Vector_14" />
          <path d={svgPaths.p2c3c7f00} fill="url(#paint14_linear_1_530)" id="Vector_15" />
          <path d={svgPaths.p321ba00} fill="url(#paint15_linear_1_530)" id="Vector_16" />
          <path d={svgPaths.pfd26080} fill="url(#paint16_linear_1_530)" id="Vector_17" />
          <path d={svgPaths.p1a0c6600} fill="url(#paint17_linear_1_530)" id="Vector_18" />
          <path d={svgPaths.p8bd3e40} fill="url(#paint18_linear_1_530)" id="Vector_19" />
          <path d={svgPaths.p319b3a00} fill="url(#paint19_linear_1_530)" id="Vector_20" />
          <path d={svgPaths.p3ad58700} fill="url(#paint20_linear_1_530)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_530" x1="17.1667" x2="17.1667" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_530" x1="6.22861" x2="6.22861" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_530" x1="73.3761" x2="73.3761" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_530" x1="80.0605" x2="80.0605" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_530" x1="39.4985" x2="39.4985" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_530" x1="99.5059" x2="99.5059" y1="1.93384e-09" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_530" x1="30.3835" x2="30.3835" y1="2.71186" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_530" x1="58.944" x2="58.944" y1="4.0678" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_530" x1="58.944" x2="58.944" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_530" x1="48.0059" x2="48.0059" y1="6.44068" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_530" x1="93.2773" x2="93.2773" y1="11.8644" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_530" x1="92.9734" x2="92.9734" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_530" x1="90.087" x2="90.087" y1="15.5932" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_530" x1="48.0059" x2="48.0059" y1="1.94494e-09" y2="3.05085">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_530" x1="97.2271" x2="97.2271" y1="1.93384e-09" y2="0.338983">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_530" x1="97.0752" x2="97.0752" y1="1.35593" y2="2.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_530" x1="97.531" x2="97.531" y1="11.8644" y2="12.8644">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_530" x1="97.3791" x2="97.3791" y1="13.2203" y2="14.2203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_530" x1="77.9336" x2="77.9336" y1="18.3051" y2="18.6441">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_530" x1="79.1932" x2="79.1932" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_530" x1="78.8894" x2="78.8894" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[12px] shrink-0 size-[132px]">
      <Frame102 />
    </div>
  );
}

function Frame103() {
  return (
    <div className="absolute h-[20px] left-[14px] top-[59px] w-[103px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103 20">
        <g id="Frame 399">
          <path d={svgPaths.p29398340} fill="url(#paint0_linear_1_530)" id="Vector" />
          <path d={svgPaths.p1e7bef00} fill="url(#paint1_linear_1_530)" id="Vector_2" />
          <path d={svgPaths.p36d84f80} fill="url(#paint2_linear_1_530)" id="Vector_3" />
          <path d={svgPaths.p24e55900} fill="url(#paint3_linear_1_530)" id="Vector_4" />
          <path d={svgPaths.p30c2ba00} fill="url(#paint4_linear_1_530)" id="Vector_5" />
          <path d={svgPaths.p2c7d0e00} fill="url(#paint5_linear_1_530)" id="Vector_6" />
          <path d={svgPaths.p2abbdd00} fill="url(#paint6_linear_1_530)" id="Vector_7" />
          <path d={svgPaths.p32b25d80} fill="url(#paint7_linear_1_530)" id="Vector_8" />
          <path d={svgPaths.p93caa00} fill="url(#paint8_linear_1_530)" id="Vector_9" />
          <path d={svgPaths.p2fe75ac0} fill="url(#paint9_linear_1_530)" id="Vector_10" />
          <path d={svgPaths.p20966f00} fill="url(#paint10_linear_1_530)" id="Vector_11" />
          <path d={svgPaths.p2e4b6a00} fill="url(#paint11_linear_1_530)" id="Vector_12" />
          <path d={svgPaths.p8ac900} fill="url(#paint12_linear_1_530)" id="Vector_13" />
          <path d={svgPaths.p17287f00} fill="url(#paint13_linear_1_530)" id="Vector_14" />
          <path d={svgPaths.p2c3c7f00} fill="url(#paint14_linear_1_530)" id="Vector_15" />
          <path d={svgPaths.p321ba00} fill="url(#paint15_linear_1_530)" id="Vector_16" />
          <path d={svgPaths.pfd26080} fill="url(#paint16_linear_1_530)" id="Vector_17" />
          <path d={svgPaths.p1a0c6600} fill="url(#paint17_linear_1_530)" id="Vector_18" />
          <path d={svgPaths.p8bd3e40} fill="url(#paint18_linear_1_530)" id="Vector_19" />
          <path d={svgPaths.p319b3a00} fill="url(#paint19_linear_1_530)" id="Vector_20" />
          <path d={svgPaths.p3ad58700} fill="url(#paint20_linear_1_530)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_530" x1="17.1667" x2="17.1667" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_530" x1="6.22861" x2="6.22861" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_530" x1="73.3761" x2="73.3761" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_530" x1="80.0605" x2="80.0605" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_530" x1="39.4985" x2="39.4985" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_530" x1="99.5059" x2="99.5059" y1="1.93384e-09" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_530" x1="30.3835" x2="30.3835" y1="2.71186" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_530" x1="58.944" x2="58.944" y1="4.0678" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_530" x1="58.944" x2="58.944" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_530" x1="48.0059" x2="48.0059" y1="6.44068" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_530" x1="93.2773" x2="93.2773" y1="11.8644" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_530" x1="92.9734" x2="92.9734" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_530" x1="90.087" x2="90.087" y1="15.5932" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_530" x1="48.0059" x2="48.0059" y1="1.94494e-09" y2="3.05085">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_530" x1="97.2271" x2="97.2271" y1="1.93384e-09" y2="0.338983">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_530" x1="97.0752" x2="97.0752" y1="1.35593" y2="2.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_530" x1="97.531" x2="97.531" y1="11.8644" y2="12.8644">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_530" x1="97.3791" x2="97.3791" y1="13.2203" y2="14.2203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_530" x1="77.9336" x2="77.9336" y1="18.3051" y2="18.6441">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_530" x1="79.1932" x2="79.1932" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_530" x1="78.8894" x2="78.8894" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame70() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[12px] shrink-0 size-[132px]">
      <Frame103 />
    </div>
  );
}

function Frame104() {
  return (
    <div className="absolute h-[20px] left-[14px] top-[59px] w-[103px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103 20">
        <g id="Frame 399">
          <path d={svgPaths.p29398340} fill="url(#paint0_linear_1_530)" id="Vector" />
          <path d={svgPaths.p1e7bef00} fill="url(#paint1_linear_1_530)" id="Vector_2" />
          <path d={svgPaths.p36d84f80} fill="url(#paint2_linear_1_530)" id="Vector_3" />
          <path d={svgPaths.p24e55900} fill="url(#paint3_linear_1_530)" id="Vector_4" />
          <path d={svgPaths.p30c2ba00} fill="url(#paint4_linear_1_530)" id="Vector_5" />
          <path d={svgPaths.p2c7d0e00} fill="url(#paint5_linear_1_530)" id="Vector_6" />
          <path d={svgPaths.p2abbdd00} fill="url(#paint6_linear_1_530)" id="Vector_7" />
          <path d={svgPaths.p32b25d80} fill="url(#paint7_linear_1_530)" id="Vector_8" />
          <path d={svgPaths.p93caa00} fill="url(#paint8_linear_1_530)" id="Vector_9" />
          <path d={svgPaths.p2fe75ac0} fill="url(#paint9_linear_1_530)" id="Vector_10" />
          <path d={svgPaths.p20966f00} fill="url(#paint10_linear_1_530)" id="Vector_11" />
          <path d={svgPaths.p2e4b6a00} fill="url(#paint11_linear_1_530)" id="Vector_12" />
          <path d={svgPaths.p8ac900} fill="url(#paint12_linear_1_530)" id="Vector_13" />
          <path d={svgPaths.p17287f00} fill="url(#paint13_linear_1_530)" id="Vector_14" />
          <path d={svgPaths.p2c3c7f00} fill="url(#paint14_linear_1_530)" id="Vector_15" />
          <path d={svgPaths.p321ba00} fill="url(#paint15_linear_1_530)" id="Vector_16" />
          <path d={svgPaths.pfd26080} fill="url(#paint16_linear_1_530)" id="Vector_17" />
          <path d={svgPaths.p1a0c6600} fill="url(#paint17_linear_1_530)" id="Vector_18" />
          <path d={svgPaths.p8bd3e40} fill="url(#paint18_linear_1_530)" id="Vector_19" />
          <path d={svgPaths.p319b3a00} fill="url(#paint19_linear_1_530)" id="Vector_20" />
          <path d={svgPaths.p3ad58700} fill="url(#paint20_linear_1_530)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_530" x1="17.1667" x2="17.1667" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_530" x1="6.22861" x2="6.22861" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_530" x1="73.3761" x2="73.3761" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_530" x1="80.0605" x2="80.0605" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_530" x1="39.4985" x2="39.4985" y1="1.93384e-09" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_530" x1="99.5059" x2="99.5059" y1="1.93384e-09" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_530" x1="30.3835" x2="30.3835" y1="2.71186" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_530" x1="58.944" x2="58.944" y1="4.0678" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_530" x1="58.944" x2="58.944" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_530" x1="48.0059" x2="48.0059" y1="6.44068" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_530" x1="93.2773" x2="93.2773" y1="11.8644" y2="13.5593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_530" x1="92.9734" x2="92.9734" y1="1.93384e-09" y2="1.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_530" x1="90.087" x2="90.087" y1="15.5932" y2="20">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_530" x1="48.0059" x2="48.0059" y1="1.94494e-09" y2="3.05085">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_530" x1="97.2271" x2="97.2271" y1="1.93384e-09" y2="0.338983">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_530" x1="97.0752" x2="97.0752" y1="1.35593" y2="2.35593">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_530" x1="97.531" x2="97.531" y1="11.8644" y2="12.8644">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_530" x1="97.3791" x2="97.3791" y1="13.2203" y2="14.2203">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_530" x1="77.9336" x2="77.9336" y1="18.3051" y2="18.6441">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_530" x1="79.1932" x2="79.1932" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_530" x1="78.8894" x2="78.8894" y1="18.3051" y2="19.3051">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame71() {
  return (
    <div className="bg-[#1d3557] overflow-clip relative rounded-[12px] shrink-0 size-[132px]">
      <Frame104 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame25 />
      <Frame70 />
      <Frame71 />
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame61 />
      <Frame69 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="relative shrink-0 size-[26px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Frame">
          <path d={svgPaths.p20ae1770} fill="var(--fill-0, #FFC857)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0">
      <Frame16 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">4.5(295)</p>
    </div>
  );
}

function Frame76() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] gap-[12px] items-center leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px] w-full">
      <p className="relative shrink-0">영업중</p>
      <p className="relative shrink-0">중식</p>
      <p className="relative shrink-0">200m</p>
    </div>
  );
}

function Frame79() {
  return (
    <div className="bg-black content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">15분 대기</p>
    </div>
  );
}

function Frame80() {
  return (
    <div className="bg-black content-stretch flex flex-col items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0 w-[44px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px] w-full whitespace-pre-wrap">5팀</p>
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[128px]">
      <Frame79 />
      <Frame80 />
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame78 />
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame75 />
      <Frame76 />
      <Frame77 />
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[395px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">한옥 마을</p>
      <Frame74 />
    </div>
  );
}

function Frame26() {
  return <div className="bg-[#1d3557] rounded-[12px] shrink-0 size-[132px]" />;
}

function Frame82() {
  return <div className="bg-[#1d3557] rounded-[12px] shrink-0 size-[132px]" />;
}

function Frame83() {
  return <div className="bg-[#1d3557] rounded-[12px] shrink-0 size-[132px]" />;
}

function Frame81() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame26 />
      <Frame82 />
      <Frame83 />
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame73 />
      <Frame81 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="relative shrink-0 size-[26px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Frame">
          <path d={svgPaths.p20ae1770} fill="var(--fill-0, #FFC857)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame87() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0">
      <Frame17 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">4.5(295)</p>
    </div>
  );
}

function Frame88() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] gap-[12px] items-center leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px] w-full">
      <p className="relative shrink-0">영업중</p>
      <p className="relative shrink-0">중식</p>
      <p className="relative shrink-0">200m</p>
    </div>
  );
}

function Frame91() {
  return (
    <div className="bg-black content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">15분 대기</p>
    </div>
  );
}

function Frame92() {
  return (
    <div className="bg-black content-stretch flex flex-col items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0 w-[44px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px] w-full whitespace-pre-wrap">5팀</p>
    </div>
  );
}

function Frame90() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[128px]">
      <Frame91 />
      <Frame92 />
    </div>
  );
}

function Frame89() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame90 />
    </div>
  );
}

function Frame86() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Frame87 />
      <Frame88 />
      <Frame89 />
    </div>
  );
}

function Frame85() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[395px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">한옥 마을</p>
      <Frame86 />
    </div>
  );
}

function Frame27() {
  return <div className="bg-[#1d3557] rounded-[12px] shrink-0 size-[132px]" />;
}

function Frame94() {
  return <div className="bg-[#1d3557] rounded-[12px] shrink-0 size-[132px]" />;
}

function Frame95() {
  return <div className="bg-[#1d3557] rounded-[12px] shrink-0 size-[132px]" />;
}

function Frame93() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame27 />
      <Frame94 />
      <Frame95 />
    </div>
  );
}

function Frame84() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame85 />
      <Frame93 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[42px] top-[250px] w-[427px]">
      <Frame58 />
      <div className="h-0 relative shrink-0 w-[374px]">
        <div className="absolute inset-[-0.25px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 374 0.5">
            <path d="M0 0.25H374" id="Vector 56" stroke="var(--stroke-0, black)" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
      <Frame59 />
      <Frame72 />
      <Frame84 />
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#f2f7f0] bottom-0 h-[34px] left-1/2 w-[390px]" data-name="Home Indicator">
      <div className="-translate-x-1/2 absolute bottom-[8px] flex h-[5px] items-center justify-center left-1/2 w-[144px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="bg-black h-[5px] rounded-[100px] w-[144px]" data-name="Home Indicator" />
        </div>
      </div>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="찾기_지도1">
      <StatusBarIPhone />
      <Frame28 />
      <Frame34 />
      <Frame60 />
      <HomeIndicator />
    </div>
  );
}
import svgPaths from "./svg-szb8f54dsp";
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
    <div className="content-stretch flex flex-col h-[50px] items-start pt-[21px] relative w-[390px]" data-name="Status Bar - iPhone">
      <Frame />
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="-translate-x-1/2 absolute bottom-px h-[34px] left-1/2 w-[390px]" data-name="Home Indicator">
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
    <div className="absolute left-[5px] size-[20px] top-[5px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p1a14ed00} fill="var(--fill-0, #FFC857)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[12px] shrink-0 size-[30px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute content-stretch flex items-center left-[236px] top-[207px]">
      <Frame13 />
    </div>
  );
}

function Frame2() {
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

function Frame22() {
  return (
    <div className="bg-[#ffc857] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#f4eed5] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame2 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">음식점</p>
    </div>
  );
}

function Frame3() {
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

function Frame23() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame3 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">병원</p>
    </div>
  );
}

function Frame4() {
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

function Frame24() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame4 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">미용실</p>
    </div>
  );
}

function Frame6() {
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

function Frame5() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Frame">
      <Frame6 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex gap-[4px] h-[28px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame5 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px]">쇼핑</p>
    </div>
  );
}

function Frame7() {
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

function Frame14() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[24px] shrink-0">
      <div className="content-stretch flex items-center overflow-clip p-[4px] relative rounded-[inherit]">
        <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1204" } as React.CSSProperties}>
          <div className="flex-none rotate-90">
            <Frame7 />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-[16px] top-[77px] w-[358px]">
      <Frame22 />
      <Frame23 />
      <Frame24 />
      <Frame25 />
      <Frame14 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute left-[5px] size-[20px] top-[5px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p1a14ed00} fill="var(--fill-0, #FFC857)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#f4eed5] relative rounded-[12px] shrink-0 size-[30px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame8 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute content-stretch flex items-center left-[274px] top-[251px]">
      <Frame15 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#979797] h-[754px] overflow-clip relative w-[390px]">
      <div className="absolute left-[-187px] size-[770px] top-0" data-name="🌎 Map Maker: Seoul, South Korea (Clean Cut)">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMapMakerSeoulSouthKoreaCleanCut} />
      </div>
      <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[22px] left-[186px] text-[18px] text-black top-[229px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        지도
      </p>
      <Frame19 />
      <Frame26 />
      <Frame20 />
      <p className="-translate-x-1/2 absolute font-['SF_Pro:Medium',sans-serif] font-[510] leading-[normal] left-[250px] text-[12px] text-black text-center top-[242px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        한옥 마을
      </p>
      <p className="-translate-x-1/2 absolute font-['SF_Pro:Medium',sans-serif] font-[510] leading-[normal] left-[288px] text-[12px] text-black text-center top-[286px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        한옥 마을
      </p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p12955b80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame32() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame9 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">주변</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-[#f4eed5] content-stretch flex gap-[4px] items-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <div className="relative shrink-0 size-[19.016px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.0155 19.0155">
          <path d={svgPaths.p762c700} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">원픽</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <Frame32 />
      <Frame33 />
    </div>
  );
}

function Frame17() {
  return <div className="absolute bg-[#bddcad] h-[6px] left-[178px] rounded-[4px] top-[8px] w-[36px]" />;
}

function Frame10() {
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

function Frame21() {
  return (
    <div className="bg-[#bddcad] relative rounded-[32px] shrink-0">
      <div className="content-stretch flex items-center justify-center overflow-clip p-[6px] relative rounded-[inherit]">
        <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "1204" } as React.CSSProperties}>
          <div className="-rotate-90 flex-none">
            <Frame10 />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e9f1e5] border-solid inset-0 pointer-events-none rounded-[32px]" />
    </div>
  );
}

function Frame30() {
  return (
    <div className="bg-[#bddcad] content-stretch flex h-[28px] items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#e9f1e5] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">{`영업중 `}</p>
    </div>
  );
}

function Frame27() {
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

function Frame28() {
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

function Frame29() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex h-[28px] items-center justify-center px-[8px] py-[4px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">지역</p>
    </div>
  );
}

function Frame36() {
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

function Frame31() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-[17px] top-[26px]">
      <Frame21 />
      <Frame30 />
      <Frame27 />
      <Frame28 />
      <Frame29 />
      <Frame36 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-[#f2f7f0] h-[66px] overflow-clip relative rounded-tl-[24px] rounded-tr-[24px] shrink-0 w-full">
      <Frame17 />
      <Frame31 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative w-[391px]">
      <Frame34 />
      <Frame16 />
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

function Frame37() {
  return (
    <div className="content-stretch flex gap-[2px] items-center justify-center relative shrink-0">
      <Frame12 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">{`날짜  `}</p>
      <MdiDot />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">인원</p>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0">
      <div className="h-[20.5px] relative shrink-0 w-0">
        <div className="absolute inset-[0_-0.25px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.5 20.5">
            <path d="M0.25 0V20.5" id="Vector 57" stroke="var(--stroke-0, black)" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
      <Frame37 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex h-[48px] items-center justify-between p-[16px] relative rounded-[24px] w-[358px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame11 />
      <Frame38 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="찾기_지도1">
      <div className="-translate-x-1/2 absolute flex h-[50px] items-center justify-center left-1/2 top-0 w-[390px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <StatusBarIPhone />
        </div>
      </div>
      <HomeIndicator />
      <div className="-translate-x-1/2 absolute flex h-[754px] items-center justify-center left-1/2 top-[50px] w-[390px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <Frame18 />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute flex items-center justify-center left-[calc(50%-0.5px)] top-[699px] w-[391px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <Frame35 />
        </div>
      </div>
      <div className="absolute flex h-[48px] items-center justify-center left-[16px] top-[62px] w-[358px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <Frame39 />
        </div>
      </div>
    </div>
  );
}
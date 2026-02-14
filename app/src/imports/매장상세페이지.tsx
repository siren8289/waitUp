import svgPaths from "./svg-nck2t0eyio";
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

function Frame44() {
  return (
    <div className="bg-[#ffc857] content-stretch flex h-[60px] items-center justify-center px-[20px] py-[10px] relative rounded-[32px] shrink-0 w-[172px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">{`줄서기 `}</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-[#ffc857] content-stretch flex h-[60px] items-center justify-center px-[20px] py-[10px] relative rounded-[32px] shrink-0 w-[172px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">예약하기</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[12px] items-center left-1/2 top-[1339px] w-[356px]">
      <Frame44 />
      <Frame45 />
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
    <div className="absolute bg-[#f2f7f0] h-[60px] left-0 overflow-clip top-[55px] w-[391px]" data-name="헤더">
      <Frame1 />
      <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] left-[195.5px] text-[16px] text-black text-center top-[18px] tracking-[-0.304px]">상세페이지</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p29b199c0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame2 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">{`운영시간  `}</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p2056fa00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <Frame3 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">010-1234-5678</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[128px]">
      <Frame31 />
      <Frame32 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#dde4e1] content-stretch flex flex-col gap-[8px] items-start left-[calc(50%+0.5px)] p-[16px] rounded-[25px] top-[261px] w-[358px]">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[25px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[20px] text-black tracking-[-0.6px] w-[min-content] whitespace-pre-wrap">커피코너 강남점</p>
      <Frame33 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="absolute h-[61px] left-[36px] top-[117px] w-[310px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 310 61">
        <g id="Frame 399">
          <path d={svgPaths.p35e4c070} fill="url(#paint0_linear_1_891)" id="Vector" />
          <path d={svgPaths.p444d080} fill="url(#paint1_linear_1_891)" id="Vector_2" />
          <path d={svgPaths.p16384900} fill="url(#paint2_linear_1_891)" id="Vector_3" />
          <path d={svgPaths.p3bb08000} fill="url(#paint3_linear_1_891)" id="Vector_4" />
          <path d={svgPaths.p1a130880} fill="url(#paint4_linear_1_891)" id="Vector_5" />
          <path d={svgPaths.pe5e800} fill="url(#paint5_linear_1_891)" id="Vector_6" />
          <path d={svgPaths.p1d8ace00} fill="url(#paint6_linear_1_891)" id="Vector_7" />
          <path d={svgPaths.p3afd4a80} fill="url(#paint7_linear_1_891)" id="Vector_8" />
          <path d={svgPaths.p3c8ea600} fill="url(#paint8_linear_1_891)" id="Vector_9" />
          <path d={svgPaths.p17821000} fill="url(#paint9_linear_1_891)" id="Vector_10" />
          <path d={svgPaths.p195740f0} fill="url(#paint10_linear_1_891)" id="Vector_11" />
          <path d={svgPaths.p140a6e40} fill="url(#paint11_linear_1_891)" id="Vector_12" />
          <path d={svgPaths.p6501580} fill="url(#paint12_linear_1_891)" id="Vector_13" />
          <path d={svgPaths.p35809f00} fill="url(#paint13_linear_1_891)" id="Vector_14" />
          <path d={svgPaths.p21c233f0} fill="url(#paint14_linear_1_891)" id="Vector_15" />
          <path d={svgPaths.p11772a80} fill="url(#paint15_linear_1_891)" id="Vector_16" />
          <path d={svgPaths.pfc43500} fill="url(#paint16_linear_1_891)" id="Vector_17" />
          <path d={svgPaths.p21232100} fill="url(#paint17_linear_1_891)" id="Vector_18" />
          <path d={svgPaths.p3bddebf0} fill="url(#paint18_linear_1_891)" id="Vector_19" />
          <path d={svgPaths.p393d7080} fill="url(#paint19_linear_1_891)" id="Vector_20" />
          <path d={svgPaths.p1619880} fill="url(#paint20_linear_1_891)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_891" x1="51.6667" x2="51.6667" y1="3.83183e-09" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_891" x1="18.7463" x2="18.7463" y1="3.83183e-09" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_1_891" x1="220.841" x2="220.841" y1="3.83183e-09" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint3_linear_1_891" x1="240.959" x2="240.959" y1="3.83183e-09" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint4_linear_1_891" x1="118.879" x2="118.879" y1="3.83183e-09" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint5_linear_1_891" x1="299.484" x2="299.484" y1="3.83183e-09" y2="41.3559">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint6_linear_1_891" x1="91.4454" x2="91.4454" y1="8.27119" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint7_linear_1_891" x1="177.404" x2="177.404" y1="12.4068" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint8_linear_1_891" x1="177.404" x2="177.404" y1="3.83183e-09" y2="4.13559">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint9_linear_1_891" x1="144.484" x2="144.484" y1="19.6441" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint10_linear_1_891" x1="280.737" x2="280.737" y1="36.1864" y2="41.3559">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint11_linear_1_891" x1="279.823" x2="279.823" y1="3.83183e-09" y2="4.13559">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint12_linear_1_891" x1="271.136" x2="271.136" y1="47.5593" y2="61">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint13_linear_1_891" x1="144.484" x2="144.484" y1="3.86568e-09" y2="9.30509">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint14_linear_1_891" x1="292.625" x2="292.625" y1="3.83183e-09" y2="1.0339">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint15_linear_1_891" x1="292.168" x2="292.168" y1="4.13559" y2="5.13559">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint16_linear_1_891" x1="293.54" x2="293.54" y1="36.1864" y2="37.1864">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint17_linear_1_891" x1="293.083" x2="293.083" y1="40.322" y2="41.322">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint18_linear_1_891" x1="234.558" x2="234.558" y1="55.8305" y2="56.8644">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint19_linear_1_891" x1="237.344" x2="237.344" y1="55.8305" y2="56.8305">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint20_linear_1_891" x1="236.429" x2="236.429" y1="55.8305" y2="56.8305">
            <stop stopColor="#FFC857" />
            <stop offset="0.884615" stopColor="#1D3557" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute bg-[#1d3557] h-[393px] left-[-1px] overflow-clip rounded-bl-[32px] rounded-br-[32px] top-[115px] w-[391px]">
      <Frame34 />
      <Frame49 />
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

function Frame5() {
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

function Frame6() {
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

function Frame7() {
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

function Frame18() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[15px] top-[12px]">
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-[#e9f1e5] h-[60px] relative rounded-[36px] shrink-0 w-[282px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame18 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Frame8() {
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

function Frame17() {
  return (
    <div className="bg-[#e9f1e5] relative rounded-[100px] shrink-0 size-[60px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame8 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Component2() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[34px] content-stretch flex gap-[24px] items-center left-1/2 px-[16px] w-[390px]" data-name="탭바_기업">
      <Frame16 />
      <Frame17 />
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

function Frame22() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[1.5] relative shrink-0 text-black w-[141px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[16px] tracking-[-0.304px] w-full">OUTBACK</p>
      <p className="relative shrink-0 text-[12px] tracking-[-0.228px] w-full">{`첫 방문 시 5000원 할인 혜택  `}</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-[#dde4e1] content-stretch flex gap-[28px] items-center px-[24px] py-[16px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame22 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[0] relative shrink-0 text-[0px] text-black tracking-[-0.608px]">
        <span className="leading-[1.5] text-[40px]">20</span>
        <span className="leading-[1.5] text-[16px]">%</span>
      </p>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[1.5] relative shrink-0 text-black w-[141px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[16px] tracking-[-0.304px] w-full">OUTBACK</p>
      <p className="relative shrink-0 text-[12px] tracking-[-0.228px] w-full">{`첫 방문 시 5000원 할인 혜택  `}</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[#dde4e1] content-stretch flex gap-[28px] items-center px-[24px] py-[16px] relative rounded-[32px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Frame26 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[0] relative shrink-0 text-[0px] text-black tracking-[-0.608px]">
        <span className="leading-[1.5] text-[40px]">20</span>
        <span className="leading-[1.5] text-[16px]">%</span>
      </p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame23 />
      <Frame24 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[532px] w-[563px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">{`혜택&제휴`}</p>
      <Frame25 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p35138a00} fill="var(--fill-0, #E9F1E5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame9 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col gap-[16px] items-start p-[12px] relative rounded-[24px] shrink-0 w-[120px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame19 />
      <div className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[16px] text-black text-right tracking-[-0.304px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">생일 쿠폰</p>
        <p>30% 할인</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p35138a00} fill="var(--fill-0, #E9F1E5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame10 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col gap-[16px] items-start p-[12px] relative rounded-[24px] shrink-0 w-[120px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame20 />
      <div className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[16px] text-black text-right tracking-[-0.304px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">생일 쿠폰</p>
        <p>30% 할인</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p35138a00} fill="var(--fill-0, #E9F1E5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame21() {
  return (
    <div className="bg-[#ffc857] content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[100px] shrink-0">
      <Frame11 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-[#e9f1e5] content-stretch flex flex-col gap-[16px] items-start p-[12px] relative rounded-[24px] shrink-0 w-[120px]">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame21 />
      <div className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[16px] text-black text-right tracking-[-0.304px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">생일 쿠폰</p>
        <p>30% 할인</p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame27 />
      <Frame28 />
      <Frame29 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[17px] top-[696px] w-[384px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">쿠폰</p>
      <Frame30 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#a0a0a0] h-[200px] overflow-clip relative rounded-[32px] shrink-0 w-full">
      <div className="absolute left-[-6px] size-[380px] top-0" data-name="🌎 Map Maker: Seoul, South Korea (Clean Cut)">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMapMakerSeoulSouthKoreaCleanCut} />
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path d={svgPaths.p779d780} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[196px]">
      <Frame12 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px]">서울시 강남구 테혜란로</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Frame">
          <path d={svgPaths.p1f424dc0} fill="var(--fill-0, #505050)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame13 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black text-center tracking-[-0.266px]">복사</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Frame38 />
      <Frame41 />
    </div>
  );
}

function LaSubway() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="la:subway">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="la:subway">
          <path d={svgPaths.p891d000} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <LaSubway />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">강동구청 역에서 780m</p>
    </div>
  );
}

function LaSubway1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="la:subway">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="la:subway">
          <path d={svgPaths.p891d000} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <LaSubway1 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">강동구청 역에서 780m</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start px-[16px] relative shrink-0 w-[172px]">
      <Frame37 />
      <Frame39 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
      <Frame42 />
      <Frame40 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-[#ffc857] h-[60px] relative rounded-[32px] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[10px] relative size-full">
          <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black text-center tracking-[-0.304px]">길찾기</p>
        </div>
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[896px] w-[358px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">위치</p>
      <Frame15 />
      <Frame43 />
      <Frame47 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="매장상세페이지">
      <StatusBarIPhone />
      <Frame46 />
      <Component1 />
      <p className="-translate-x-1/2 absolute font-['SF_Pro:Medium',sans-serif] font-[510] leading-[normal] left-[57px] text-[18px] text-black text-center top-[480px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>{`혜택&제휴`}</p>
      <Frame14 />
      <Component2 />
      <HomeIndicator />
      <Frame35 />
      <Frame36 />
      <Frame48 />
    </div>
  );
}
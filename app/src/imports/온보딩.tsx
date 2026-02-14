import svgPaths from "./svg-lfqshizb3s";
import img20251003234591 from "figma:asset/7bdaeb59c14827bc2bf2d1e02bf046468dcce467.png";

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

function Frame8() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[15px] top-[12px]">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#e9f1e5] h-[60px] relative rounded-[36px] shrink-0 w-[282px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame8 />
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

function Frame7() {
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
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[16px] items-center left-1/2 px-[16px] top-[1040px] w-[390px]" data-name="탭바_기업">
      <Frame6 />
      <Frame7 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-[#9a9a9a] h-[243px] overflow-clip relative rounded-[18px] shrink-0 w-full">
      <div className="absolute left-[-18.5px] size-[288px] top-[-7px]" data-name="스크린샷 2025-10-03 오후 2.34.59 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img20251003234591} />
      </div>
    </div>
  );
}

function Frame10() {
  return <div className="bg-[#1d3557] h-[4px] opacity-80 rounded-[12px] shrink-0 w-[18px]" />;
}

function Frame11() {
  return <div className="bg-[#1d3557] opacity-80 rounded-[12px] shrink-0 size-[4px]" />;
}

function Frame14() {
  return <div className="bg-[#1d3557] opacity-80 rounded-[12px] shrink-0 size-[4px]" />;
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[3px] items-center relative shrink-0">
      <Frame10 />
      <Frame11 />
      <Frame14 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-[237px]">
      <Frame9 />
      <Frame12 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center relative shrink-0 text-[#222] text-center w-[317px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[32px] tracking-[-0.64px] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">WaitUp</p>
      </div>
      <div className="flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-end leading-[1.3] relative shrink-0 text-[20px] tracking-[-0.4px] w-full whitespace-pre-wrap">
        <p className="mb-0">{`Manage waiting without `}</p>
        <p>standing in line.</p>
      </div>
      <div className="flex flex-col font-['Public_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[17px] tracking-[-0.085px] w-full">
        <p className="leading-[1.35] whitespace-pre-wrap">&nbsp;</p>
      </div>
    </div>
  );
}

function OnboardingWelcome() {
  return (
    <div className="bg-[#f2f7f0] relative shrink-0 w-full" data-name="Onboarding Welcome">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[52px] items-center justify-center pb-[32px] pt-[52px] px-[20px] relative w-full">
          <Frame13 />
          <Container />
        </div>
      </div>
    </div>
  );
}

function ButtonLargePrimary() {
  return (
    <div className="bg-[#ffc857] content-stretch flex h-[60px] items-center justify-center overflow-clip px-[16px] py-[14.5px] relative rounded-[32px] shrink-0 w-[358px]" data-name="Button Large Primary">
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.35] min-h-px min-w-px overflow-hidden relative text-[16px] text-black text-center text-ellipsis whitespace-nowrap">개인으로 시작하기</p>
    </div>
  );
}

function ButtonLargeSecondary() {
  return (
    <div className="bg-[#f5f0e5] content-stretch flex h-[60px] items-center justify-center px-[16px] py-[14.5px] relative rounded-[32px] shrink-0 w-[358px]" data-name="Button Large Secondary">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <p className="flex-[1_0_0] font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.35] min-h-px min-w-px overflow-hidden relative text-[#222] text-[16px] text-center text-ellipsis whitespace-nowrap">기업으로 시작하기</p>
    </div>
  );
}

function TripleButtonsVerticalLarge() {
  return (
    <div className="bg-[#f2f7f0] relative shrink-0 w-full" data-name="Triple Buttons Vertical Large">
      <div className="content-stretch flex flex-col gap-[20px] items-start p-[20px] relative w-full">
        <ButtonLargePrimary />
        <ButtonLargeSecondary />
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-[56px] w-[390px]" data-name="Main Content">
      <OnboardingWelcome />
      <TripleButtonsVerticalLarge />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="온보딩">
      <StatusBarIPhone />
      <HomeIndicator />
      <Component1 />
      <MainContent />
    </div>
  );
}
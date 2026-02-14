import svgPaths from "./svg-n94qa4gqta";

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

function QrCode() {
  return (
    <div className="relative shrink-0 size-[140px]" data-name="QR Code">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 140 140">
        <g clipPath="url(#clip0_1_1577)" id="QR Code">
          <path d="M140 0H0V140H140V0Z" fill="var(--fill-0, #F2F7F0)" id="Vector" />
          <g id="Vector_2">
            <path d={svgPaths.p2f159900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1a26f770} fill="var(--fill-0, black)" />
            <path d={svgPaths.pd1f4380} fill="var(--fill-0, black)" />
            <path d={svgPaths.p22aa1780} fill="var(--fill-0, black)" />
            <path d={svgPaths.p300a6b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p376d7480} fill="var(--fill-0, black)" />
            <path d={svgPaths.pcade500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2e2bb180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p27942700} fill="var(--fill-0, black)" />
            <path d={svgPaths.p230fa900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p20d02700} fill="var(--fill-0, black)" />
            <path d={svgPaths.p276d4400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p431e4f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p30d0ea80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1491a910} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2c416ff0} fill="var(--fill-0, black)" />
            <path d={svgPaths.pb334980} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3b334a80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p13ac7e70} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3a815b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2d4aa280} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2f99b180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p71cc080} fill="var(--fill-0, black)" />
            <path d={svgPaths.pf2cd900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p907fc80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p39e0de80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p333407c0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3f82180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p369fe000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2ad7a900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1f954900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3ff96d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1f83e580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1207c0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p32dd580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1d491100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2c10fd00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pe7fb980} fill="var(--fill-0, black)" />
            <path d={svgPaths.p31a68100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p302fdf00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2cfe8f2} fill="var(--fill-0, black)" />
            <path d={svgPaths.p26aea000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2624f780} fill="var(--fill-0, black)" />
            <path d={svgPaths.p80aba00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p9263000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p330d8d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p7d21500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p260000f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p19402280} fill="var(--fill-0, black)" />
            <path d={svgPaths.p6416b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pd891c00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1eef3900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3f3df80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p35152180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38c0a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2f1dfd80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3a78a080} fill="var(--fill-0, black)" />
            <path d={svgPaths.p144a5e80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p27f5a580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p39f70a80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p6179600} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1f956300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3b39c200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3f3f5570} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2c31f500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3048b880} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3a4a9f00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p19604f80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3d687000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p15c3b80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p84bea80} fill="var(--fill-0, black)" />
            <path d={svgPaths.pcd98600} fill="var(--fill-0, black)" />
            <path d={svgPaths.p36b3bb80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p51a0200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p389480} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3de7e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2cd51b80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1c942200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p27b34c80} fill="var(--fill-0, black)" />
            <path d={svgPaths.pd52ed80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p36ca3e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p32753900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3b5e4b80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p9718180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2240e500} fill="var(--fill-0, black)" />
            <path d={svgPaths.pf2a8380} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1e4de380} fill="var(--fill-0, black)" />
            <path d={svgPaths.p10baea00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2413fb52} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3a3a8680} fill="var(--fill-0, black)" />
            <path d={svgPaths.p24fb8380} fill="var(--fill-0, black)" />
            <path d={svgPaths.pfd22780} fill="var(--fill-0, black)" />
            <path d={svgPaths.p269df400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3b6ca500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38608f00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p33a9f200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p17183800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1774e170} fill="var(--fill-0, black)" />
            <path d={svgPaths.p7711400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p36381730} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2262900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3df19c00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pac81780} fill="var(--fill-0, black)" />
            <path d={svgPaths.pe74180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p43ea400} fill="var(--fill-0, black)" />
            <path d={svgPaths.pe3b0180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38644400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p15308900} fill="var(--fill-0, black)" />
            <path d={svgPaths.pfc35a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pb263d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p29c27bc0} fill="var(--fill-0, black)" />
            <path d={svgPaths.pee84b40} fill="var(--fill-0, black)" />
            <path d={svgPaths.p92820c0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1eaf7280} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2e2b6e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p26f31080} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2a50f200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2668f300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p23a64a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2d885000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3a9cca80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3e99af70} fill="var(--fill-0, black)" />
            <path d={svgPaths.p262b980} fill="var(--fill-0, black)" />
            <path d={svgPaths.p6cc9280} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38fbb500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1511fc70} fill="var(--fill-0, black)" />
            <path d={svgPaths.pd5ae800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1e08b1c0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p27536f00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3216a471} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1fe1f100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p32e97880} fill="var(--fill-0, black)" />
            <path d={svgPaths.p13a0ca80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p17592100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p21b82300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1c7ae00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2284780} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3fb6a070} fill="var(--fill-0, black)" />
            <path d={svgPaths.pc250380} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1e87af80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p4bca00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p550a200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p15eea800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p15430a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p12a2c080} fill="var(--fill-0, black)" />
            <path d={svgPaths.p188ccf80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p6d87f00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2a259600} fill="var(--fill-0, black)" />
            <path d={svgPaths.p227c8400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3f877300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p338a8c00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p201c1b90} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3e8ff0f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1b5a4df0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p333edf80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p8b6a580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p33fcba80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p24e8c780} fill="var(--fill-0, black)" />
            <path d={svgPaths.p39444b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p4aff800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p5879e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3fd5a300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2f322b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p28c1cf00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pfc38500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3da60400} fill="var(--fill-0, black)" />
            <path d={svgPaths.pe0bac00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p16f4e480} fill="var(--fill-0, black)" />
            <path d={svgPaths.p360ec5f2} fill="var(--fill-0, black)" />
            <path d={svgPaths.p39977e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p820caf0} fill="var(--fill-0, black)" />
            <path d={svgPaths.pc344480} fill="var(--fill-0, black)" />
            <path d={svgPaths.pcba7380} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2e32c500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p85f7700} fill="var(--fill-0, black)" />
            <path d={svgPaths.p341f4300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p11aec580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p37bb3b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1be4dc0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p393c5a70} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1720300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p29497a80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1dad00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p31c04900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p239c0d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3d7c5500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2f615c00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p22a13a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p5496400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p15243a80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p22ebbb50} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1b16400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p49d29e0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1fcb1200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p24f6d4e0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2b93ef00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p16ce8c80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p33c6c880} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1b704480} fill="var(--fill-0, black)" />
            <path d={svgPaths.p37f6bdc0} fill="var(--fill-0, black)" />
            <path d={svgPaths.pea95d80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p5807c00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3824e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p25dab880} fill="var(--fill-0, black)" />
            <path d={svgPaths.p256fea00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3b4dda00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p221597c0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p34563340} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3fa8f40} fill="var(--fill-0, black)" />
            <path d={svgPaths.pf8eaf40} fill="var(--fill-0, black)" />
            <path d={svgPaths.p230751b0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p144ca740} fill="var(--fill-0, black)" />
            <path d={svgPaths.p14a13370} fill="var(--fill-0, black)" />
            <path d={svgPaths.p32a4bd00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3894cd80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1f165470} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3fd56640} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3d839d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p10f44500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p25d4f700} fill="var(--fill-0, black)" />
            <path d={svgPaths.p187d8580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1383fd00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p31507500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p210ac600} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2d3cb80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3983bd80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p35144900} fill="var(--fill-0, black)" />
            <path d={svgPaths.pd700300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p36398000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3960a900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p6a76fe0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1d5ac100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p377c6000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3ef2bd00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2aa87280} fill="var(--fill-0, black)" />
            <path d={svgPaths.p214cd200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1f37a500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38496700} fill="var(--fill-0, black)" />
            <path d={svgPaths.p28848740} fill="var(--fill-0, black)" />
            <path d={svgPaths.p37289c00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p18781380} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2f6b6f00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p6b98140} fill="var(--fill-0, black)" />
            <path d={svgPaths.pe2e3580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3f0526f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1ec0bf00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3c8f5000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p7f22500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2b078400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p257e5800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p17843000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p16401b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pf46f780} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2be51e80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p34231a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p231fa300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1b7f2600} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1b79a100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p237d8d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p284cb9f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3c481a00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p34ed6700} fill="var(--fill-0, black)" />
            <path d={svgPaths.pe058900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p369f4e80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2642b500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2790a540} fill="var(--fill-0, black)" />
            <path d={svgPaths.pa22c400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p154ebc80} fill="var(--fill-0, black)" />
            <path d={svgPaths.pe51b280} fill="var(--fill-0, black)" />
            <path d={svgPaths.p141c0480} fill="var(--fill-0, black)" />
            <path d={svgPaths.p225b3e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pa59d2f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p152c6c00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pc2d4580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3a57bbd0} fill="var(--fill-0, black)" />
            <path d={svgPaths.ped4a1c0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p27383d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p29a53640} fill="var(--fill-0, black)" />
            <path d={svgPaths.p15ba6500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3089dd00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1897f880} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3fd7d680} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3c5fbd00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p166caa00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p28515b80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p35093480} fill="var(--fill-0, black)" />
            <path d={svgPaths.pecef900} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2c987f80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2aa60df0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p24ef2960} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1b27bc00} fill="var(--fill-0, black)" />
            <path d={svgPaths.pa5b2400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p4126880} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1b3c6b00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p34c15600} fill="var(--fill-0, black)" />
            <path d={svgPaths.pd4707f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p4263640} fill="var(--fill-0, black)" />
            <path d={svgPaths.p218f4280} fill="var(--fill-0, black)" />
            <path d={svgPaths.p12a1b800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3fda5480} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1186de80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p5543d00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p19451b40} fill="var(--fill-0, black)" />
            <path d={svgPaths.p11e1b100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p300187f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1e149880} fill="var(--fill-0, black)" />
            <path d={svgPaths.p7d9c100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3f3bcb80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p35658b80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p13bcdd00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p7fd7000} fill="var(--fill-0, black)" />
            <path d={svgPaths.p17fdac70} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3cb3c500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2518180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p38087800} fill="var(--fill-0, black)" />
            <path d={svgPaths.p28846300} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3b64c700} fill="var(--fill-0, black)" />
            <path d={svgPaths.p32acd2f0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1f8e7fd0} fill="var(--fill-0, black)" />
            <path d={svgPaths.p9c9a180} fill="var(--fill-0, black)" />
            <path d={svgPaths.p14385100} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3dfc1a80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3a7ea580} fill="var(--fill-0, black)" />
            <path d={svgPaths.p32d4ed80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1eb1db00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p4e3ac80} fill="var(--fill-0, black)" />
            <path d={svgPaths.p46ad500} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2a3b4400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p8fff200} fill="var(--fill-0, black)" />
            <path d={svgPaths.p28687480} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2806d400} fill="var(--fill-0, black)" />
            <path d={svgPaths.pa277600} fill="var(--fill-0, black)" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1577">
            <rect fill="white" height="140" width="140" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-center left-[73px] top-[134px] w-[257px]">
      <QrCode />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] min-w-full relative shrink-0 text-[18px] text-black text-center tracking-[-0.54px] w-[min-content] whitespace-pre-wrap">매장 도착 시 직원에게 보여주세요.</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#ffc857] content-stretch flex h-[60px] items-center justify-center left-1/2 p-[10px] rounded-[32px] top-[1388px] w-[358px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">줄서기 취소</p>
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

function Frame14() {
  return (
    <div className="absolute content-stretch flex gap-[36px] items-center left-[15px] top-[12px]">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="bg-[#e9f1e5] h-[60px] relative rounded-[36px] shrink-0 w-[282px]">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame14 />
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

function Frame13() {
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
    <div className="-translate-x-1/2 absolute bottom-[23px] content-stretch flex gap-[16px] items-center left-[calc(50%+1px)] px-[16px] w-[390px]" data-name="탭바_기업">
      <Frame12 />
      <Frame13 />
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="-translate-x-1/2 absolute bottom-0 h-[34px] left-[calc(50%+1px)] w-[390px]" data-name="Home Indicator">
      <div className="-translate-x-1/2 absolute bottom-[8px] flex h-[5px] items-center justify-center left-1/2 w-[144px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="bg-black h-[5px] rounded-[100px] w-[144px]" data-name="Home Indicator" />
        </div>
      </div>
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
      <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] left-[195.5px] text-[18px] text-black text-center top-[18px] tracking-[-0.54px]">줄서기</p>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-start leading-[1.5] relative shrink-0 text-black w-[102px] whitespace-pre-wrap">
      <p className="relative shrink-0 text-[24px] tracking-[-0.456px] w-full">매장정보</p>
      <p className="relative shrink-0 text-[18px] tracking-[-0.54px] w-full">서울시 강남구</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-[#b4bfd0] content-stretch flex items-center justify-center px-[8px] py-[4px] relative rounded-[24px] shrink-0">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[16px] text-black tracking-[-0.304px]">더보기</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute bg-[#dde4e1] content-stretch flex h-[86px] items-center justify-between left-[16px] p-[16px] rounded-[24px] top-[1126px] w-[358px]">
      <div aria-hidden="true" className="absolute border border-[#b4bfd0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame30 />
      <Frame29 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p2b050e00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame7 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[18px] text-black tracking-[-0.54px]">5팀전 알림 받기</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-[#bddcad] content-stretch flex h-[24px] items-center relative rounded-[50px] shrink-0 w-[48px]">
      <div className="bg-[#f2f7f0] relative rounded-[50px] shrink-0 size-[24px]">
        <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[50px]" />
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame32 />
      <Frame33 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="bg-[#e9f1e5] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#bddcad] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative w-full">
        <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px] w-full whitespace-pre-wrap">알림 설정</p>
        <Frame34 />
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[4px] items-start left-1/2 top-[1236px] w-[358px]">
      <Frame35 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[14px] text-black tracking-[-0.266px] w-full whitespace-pre-wrap">매장 상황에 따라 대기시간이 변동될 수 있습니다.</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p9875670} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#656565] content-stretch flex items-center p-[4px] relative rounded-[100px] shrink-0 size-[24px]">
      <Frame8 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p1439bd00} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-[#9c9c9c] content-stretch flex items-center p-[4px] relative rounded-[100px] shrink-0 size-[24px]">
      <Frame9 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[52px]">
      <Frame20 />
      <Frame19 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[329px]">
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black tracking-[-0.456px]">현재 참가자 (3명)</p>
      <Frame21 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-[#f2f4e6] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-center justify-between leading-[1.5] px-[16px] relative size-full text-black">
          <p className="relative shrink-0 text-[20px] tracking-[-0.6px]">예림</p>
          <p className="relative shrink-0 text-[18px] tracking-[-0.54px]">알림 3팀전</p>
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[#f2f4e6] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-center justify-between leading-[1.5] px-[16px] relative size-full text-black">
          <p className="relative shrink-0 text-[20px] tracking-[-0.6px]">예림</p>
          <p className="relative shrink-0 text-[18px] tracking-[-0.54px]">알림 3팀전</p>
        </div>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#f2f4e6] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-center justify-between leading-[1.5] px-[16px] relative size-full text-black">
          <p className="relative shrink-0 text-[20px] tracking-[-0.6px]">예림</p>
          <p className="relative shrink-0 text-[18px] tracking-[-0.54px]">알림 3팀전</p>
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-[#f2f4e6] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-center justify-between leading-[1.5] px-[16px] relative size-full text-black">
          <p className="relative shrink-0 text-[20px] tracking-[-0.6px]">예림</p>
          <p className="relative shrink-0 text-[18px] tracking-[-0.54px]">알림 3팀전</p>
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#f2f4e6] h-[72px] relative rounded-[24px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] items-center justify-between leading-[1.5] px-[16px] relative size-full text-black">
          <p className="relative shrink-0 text-[20px] tracking-[-0.6px]">예림</p>
          <p className="relative shrink-0 text-[18px] tracking-[-0.54px]">알림 3팀전</p>
        </div>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame23 />
      <Frame24 />
      <Frame25 />
      <Frame26 />
      <Frame27 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#f4eed5] content-stretch flex flex-col gap-[24px] items-start justify-center left-1/2 p-[16px] rounded-[24px] top-[602px] w-[358px]">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Frame22 />
      <Frame28 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p29833000} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame10 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black tracking-[-0.6px]">약 18분</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.pbde0380} fill="var(--fill-0, #E3E3E3)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0">
      <Frame11 />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[20px] text-black tracking-[-0.6px]">5팀</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[60px] items-center justify-center relative shrink-0 w-full">
      <Frame16 />
      <Frame17 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="absolute bg-[#f4eed5] content-stretch flex flex-col gap-[24px] h-[241px] items-center justify-center left-[16px] rounded-[24px] top-[337px] w-[357px]">
      <div aria-hidden="true" className="absolute border border-[#ffc857] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <p className="font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] leading-[1.5] relative shrink-0 text-[24px] text-black text-center tracking-[-0.456px] w-full whitespace-pre-wrap">내 대기 번호</p>
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal h-[73px] justify-center leading-[0] relative shrink-0 text-[72px] text-black text-center w-full">
        <p className="leading-[22px] whitespace-pre-wrap">A-027</p>
      </div>
      <Frame18 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f2f7f0] relative size-full" data-name="줄서기">
      <StatusBarIPhone />
      <Frame15 />
      <Frame36 />
      <Component1 />
      <HomeIndicator />
      <Component2 />
      <Frame31 />
      <Frame37 />
      <Frame38 />
      <Frame39 />
    </div>
  );
}
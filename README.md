<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#080f1d">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="K200 Pulse">
<meta name="description" content="KOSPI·선물·미국 시장 시세, 4팩터 60일 롤링 상관계수와 8주 변화 차트, 옵션 풋콜비율. 조회 전용.">
<title>K200 Pulse · Correlation Trends</title>
<style>
:root {color-scheme:dark;--bg:#080f1d;--card:#111e2e;--card2:#142335;--stroke:#27364a;--fg:#eef4fb;--muted:#889bae;--teal:#65d8b9;--red:#f18b9d;--blue:#8eb5f5;--amber:#e9c587;--purple:#b2a6ff}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:radial-gradient(ellipse 85% 280px at 50% -100px,#24445470,transparent),var(--bg);color:var(--fg);font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif;font-size:14px;-webkit-text-size-adjust:100%}button,input{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible{outline:2px solid var(--teal);outline-offset:3px}.app{max-width:720px;min-height:100dvh;margin:auto;padding:calc(env(safe-area-inset-top) + 17px) 16px calc(env(safe-area-inset-bottom) + 98px)}.top{display:flex;justify-content:space-between;align-items:center;padding:0 1px 20px}.brand{display:flex;align-items:center;gap:10px}.logo{width:41px;height:41px;background:linear-gradient(145deg,#1d4750,#12243b);border:1px solid #286366;border-radius:13px;display:grid;place-items:center;color:var(--teal)}.logo svg{width:25px;height:25px}.eyebrow{letter-spacing:1.6px;font-size:9px;font-weight:800;color:#7295a5}.brand-name{font-size:22px;font-weight:800;letter-spacing:-.8px;margin-top:1px}.brand-name span{color:var(--teal)}.header-actions{display:flex;gap:8px}.iconbtn{width:39px;height:39px;border-radius:12px;border:1px solid var(--stroke);background:#152234;color:#c9d9e6;display:grid;place-items:center}.iconbtn svg{width:19px;height:19px}.banner{padding:10px 12px;border:1px solid #5b4f31;border-radius:11px;background:#30291c;color:#efd7a2;font-size:11px;line-height:1.55;display:flex;gap:9px;align-items:flex-start}.banner strong{font-size:11px;letter-spacing:.6px}.banner.is-live{border-color:#31544e;background:#112b2c;color:#aae9d9}.subtitle{font-size:11px;color:#8196a9;margin:8px 1px 0;line-height:1.55}.section-head{display:flex;justify-content:space-between;gap:10px;align-items:flex-end;margin:27px 1px 12px}.label{font-size:10px;letter-spacing:1.5px;color:#7d98aa;font-weight:800}.section-head h2{font-size:21px;letter-spacing:-.7px;margin:5px 0 0}.subtag{background:#15293c;color:#a9bdca;padding:6px 8px;border:1px solid #2b4658;border-radius:8px;font-size:10px;white-space:nowrap}.market-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.quote{position:relative;min-width:0;display:block;text-align:left;border:1px solid #283e52;background:linear-gradient(155deg,#172a3b,#101c2a);border-radius:17px;padding:13px 12px 14px;color:var(--fg);transition:transform .12s,border-color .12s}.quote:active{transform:scale(.985);border-color:#468b8b}.quote.featured{border-color:#355b68;background:linear-gradient(145deg,#193746,#101e2c)}.quote-head{display:flex;justify-content:space-between;align-items:start;min-height:27px;gap:4px}.quote-name{font-size:12px;color:#b4c8d6;font-weight:700;line-height:1.35}.status{border-radius:5px;padding:3px 5px;white-space:nowrap;font-size:9px;line-height:1.25;font-weight:720;color:#bbc6d0;background:#253548}.status.live{background:#163f37;color:#7eecd1}.status.prior{background:#22374e;color:#a7c8f7}.status.late{background:#423222;color:#f3d093}.status.demo{background:#3e3028;color:#f5cf9b}.quote-value{font-variant-numeric:tabular-nums;font-size:clamp(20px,5.6vw,31px);letter-spacing:-1px;font-weight:750;line-height:1.2;margin-top:13px;min-height:38px}.quote-value small{font-size:12px;color:#95aabe;letter-spacing:0}.quote-change{font-variant-numeric:tabular-nums;font-weight:750;font-size:13px;margin-top:4px;min-height:19px}.up{color:var(--teal)}.down{color:var(--red)}.flat{color:#acbfce}.quote-time{color:#718c9e;font-size:10px;margin-top:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.quote-foot{display:flex;justify-content:space-between;align-items:center;gap:5px}.quote-foot svg{width:14px;height:14px;color:#678ca3;flex:0 0 auto}.note{color:#8299ac;font-size:11px;line-height:1.7;margin:12px 2px 0}.basis{border:1px solid #2b4c54;background:linear-gradient(90deg,#143039,#112336);padding:12px 14px;border-radius:12px;margin-top:11px;display:flex;align-items:center;justify-content:space-between;gap:12px}.basis-title{color:#aec7d2;font-size:11px}.basis-number{color:var(--teal);font-weight:760;font-size:19px;font-variant-numeric:tabular-nums}.basis-note{color:#829eac;font-size:10px;text-align:right;line-height:1.5}.panel{background:#101e2e;border:1px solid var(--stroke);border-radius:17px;padding:13px 13px 10px}.factor-intro{font-size:11px;color:#9caebc;line-height:1.6;margin:0 0 12px}.factor-head,.factor-row{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,.65fr) minmax(0,.75fr);align-items:center;gap:6px}.factor-head{border-bottom:1px solid #2b3c4e;padding:8px 6px;color:#859eb1;font-size:10px;text-align:right}.factor-head span:first-child{text-align:left}.factor-row{padding:15px 6px;border-bottom:1px solid #203246}.factor-row:last-child{border-bottom:0}.factor-title{font-size:12px;font-weight:720}.factor-unit{font-size:10px;color:#7893a5;line-height:1.45;margin-top:5px}.factor-number{text-align:right;white-space:nowrap;font-size:17px;font-weight:780;font-variant-numeric:tabular-nums}.factor-number.beta{font-size:15px}.factor-number.na{color:#678192}.factor-source{font-size:10px;margin:10px 3px 1px;color:#8aa5b6;line-height:1.65}.option-block{padding:16px 15px;border:1px solid var(--stroke);background:linear-gradient(145deg,#172539,#111d2c);border-radius:17px}.option-legend{display:flex;justify-content:space-between;gap:10px;align-items:baseline;font-size:13px;font-weight:780}.call{color:#82badf}.put{color:#ed9bb2}.pcr-line{height:13px;border-radius:99px;overflow:hidden;display:flex;background:#26384a;margin:13px 0 8px}.pcr-call{background:linear-gradient(90deg,#518fc3,#83b7ee);width:50%}.pcr-put{background:linear-gradient(90deg,#d37a9a,#f2a3b1);width:50%}.pcr-detail{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:13px 0}.pcr-mini{background:#0d1a2a;border:1px solid #294053;border-radius:11px;padding:12px}.pcr-mini span{color:#91a6b9;font-size:10px;display:block;margin-bottom:6px}.pcr-mini strong{font-size:23px;font-variant-numeric:tabular-nums}.pcr-mini small{font-size:10px;color:#91a6b9;margin-top:4px;display:block}.pcr-summary{padding-top:8px;border-top:1px solid #2d4253;color:#a4b7c5;line-height:1.7;font-size:11px}.options-unknown{color:#9aabba;font-size:13px;padding:13px 0}.section-caption{color:#748c9f;font-size:10px;line-height:1.7;margin:10px 2px}.action-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.btn{background:#204450;border:1px solid #38666b;border-radius:9px;color:#b8f8e3;font-size:12px;padding:10px 12px;font-weight:720}.btn.secondary{background:#1c2b3b;border-color:#364c60;color:#c9d9e5}.config{margin-top:32px;border:1px solid #324459;background:#101d2b;border-radius:16px;padding:15px}.config h2{margin:0 0 7px;font-size:16px}.config small{color:#8ca4b7;line-height:1.7;display:block;margin-bottom:12px}.field-label{display:block;font-size:11px;color:#a3b9c9;margin:13px 0 6px}.field{width:100%;padding:12px;background:#0b1726;border:1px solid #385064;border-radius:10px;color:#ebf3fa;font-size:13px}.field::placeholder{color:#617b90}.muted{color:var(--muted)}.bottom{position:fixed;left:50%;transform:translateX(-50%);bottom:0;background:#0d1826eb;backdrop-filter:blur(20px);border-top:1px solid #294052;z-index:10;max-width:720px;width:100%;padding:5px 6px env(safe-area-inset-bottom);height:calc(61px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(4,1fr)}.bottom button{border:0;background:transparent;color:#88a1b2;font-size:10px;font-weight:700;display:flex;flex-direction:column;gap:4px;align-items:center;justify-content:center}.bottom button.active{color:var(--teal)}.bottom svg{width:20px;height:20px}.detail-cover{position:fixed;inset:0;background:#020712ba;z-index:40;display:none;align-items:flex-end;justify-content:center}.detail-cover.open{display:flex}.sheet{width:100%;max-width:720px;max-height:94dvh;overflow:auto;background:#111e2d;border-radius:23px 23px 0 0;border:1px solid #39516a;border-bottom:none;padding:20px 16px calc(27px + env(safe-area-inset-bottom));box-shadow:0 -20px 70px #0009}.sheet-handle{width:40px;height:4px;border-radius:10px;background:#40596c;margin:0 auto 18px}.sheet-header{display:flex;align-items:flex-start;justify-content:space-between}.sheet-title{font-size:18px;font-weight:800}.sheet-sub{font-size:11px;color:#819aaf;margin-top:6px}.sheet-price{font-size:29px;font-weight:780;font-variant-numeric:tabular-nums;margin-top:13px}.sheet-chart{width:100%;height:206px;margin-top:15px;background:#0e1a29;border:1px solid #263b4d;border-radius:13px;padding:8px 8px}.sheet-chart svg{height:100%;width:100%}.chart-control{display:flex;gap:5px;margin:13px 0 15px}.chart-control button{border:1px solid #31475c;background:#172b3c;color:#97aec0;border-radius:7px;flex:1;padding:9px 3px;font-size:11px}.chart-control button.selected{color:#c4f7e4;background:#1f4a46;border-color:#367c71}.detail-timestamp{color:#829caf;font-size:10px;line-height:1.6;margin-top:5px}.flow-title{font-size:14px;font-weight:750;margin:17px 0 11px}.flowrow{display:grid;grid-template-columns:54px 1fr 94px;gap:9px;align-items:center;margin:12px 0;font-size:12px}.flowtrack{height:8px;border-radius:99px;background:#1d3040;overflow:hidden;display:flex;justify-content:center;position:relative}.flowfill{height:100%;position:absolute;left:50%;background:#59d3b5;border-radius:99px}.flowfill.neg{background:#eb8b9e}.flowval{text-align:right;font-size:11px;font-weight:700;font-variant-numeric:tabular-nums}.flowfoot{color:#8299ab;font-size:11px;line-height:1.7;margin-top:15px}.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}#detailClose{background:#1a2c3c;border:1px solid #385065;color:#cfdee9;border-radius:9px;width:37px;height:37px}.toast{position:fixed;left:50%;bottom:calc(82px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#273d4b;border:1px solid #466476;padding:10px 14px;border-radius:10px;color:#e7f1f7;font-size:12px;z-index:70;display:none;min-width:200px;text-align:center;box-shadow:0 10px 25px #0007}.toast.show{display:block}@media(min-width:600px){.app{padding-left:23px;padding-right:23px}.quote{padding:19px 17px}.quote-value{font-size:34px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}

/* v0.7 · rolling relationship monitor */
.factor-head,.factor-row{grid-template-columns:minmax(0,1.5fr) minmax(0,.63fr) minmax(0,.8fr) minmax(0,.67fr);gap:5px}
.factor-head{padding:9px 3px;font-size:9px}.factor-row{width:100%;padding:13px 4px;text-align:left;color:var(--fg);background:transparent;border:0;border-bottom:1px solid #203246;cursor:pointer;border-radius:0}
.factor-row:hover,.factor-row:focus-visible{background:#172b3b}.factor-row.selected{background:#172e39;border-radius:9px;border-bottom-color:#355a63}
.factor-title{font-size:11.5px}.factor-unit{font-size:9px}.factor-number{font-size:15px}.factor-number.beta{font-size:13px}
.factor-number.delta{font-size:13px}.factor-move{font-size:9px;margin-top:5px;color:#9badba;font-weight:650;text-align:right}.factor-row .factor-title:after{content:' ›';color:#718a9a;font-size:15px}
.trend-shell{border:1px solid #2a3e51;border-radius:13px;background:#0b1928;padding:13px 10px 10px;margin-top:16px}
.trend-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:9px}
.trend-top strong{font-size:13px}.trend-top small{color:#8da5b5;font-size:10px;text-align:right}
.trend-legends{display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 2px}
.trend-legend{border:1px solid #304456;border-radius:18px;padding:6px 9px;display:inline-flex;align-items:center;gap:6px;font-size:10px;color:#b3c7d5;background:#13273a}
.trend-legend.active{border-color:#548d8c;background:#18403e;color:#e5fff7}.legend-dot{width:8px;height:8px;border-radius:3px;display:inline-block;flex:none}
.trend-canvas{width:100%;height:224px;display:block}.trend-canvas svg{display:block;width:100%;height:100%}
.trend-hint{font-size:10px;color:#8a9faf;line-height:1.55;margin:8px 2px 0}
.factor-detail{margin-top:13px;border:1px solid #2e4b58;border-radius:12px;background:#111f30;padding:13px}
.factor-detail-head{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:9px}
.factor-detail-title{font-size:13px;font-weight:800}.factor-detail-close{border:1px solid #345364;border-radius:8px;background:#1c2f41;color:#c2dae6;padding:7px 10px;font-size:11px}
.factor-detail-stat{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:12px}
.factor-detail-stat>div{background:#0b1928;border:1px solid #2a4053;border-radius:9px;padding:9px 7px}
.factor-detail-stat small{display:block;font-size:9px;color:#8da5b7;margin-bottom:5px}.factor-detail-stat b{font-size:15px;font-variant-numeric:tabular-nums}
.mini-chart-title{color:#b8cbd8;font-size:11px;margin:12px 0 4px;font-weight:730}
.mini-chart{height:168px;background:#0b1928;border-radius:9px;padding:4px 2px}
.mini-chart svg{width:100%;height:100%;display:block}
@media(max-width:365px){.factor-head,.factor-row{grid-template-columns:minmax(0,1.34fr) minmax(0,.62fr) minmax(0,.73fr) minmax(0,.68fr);gap:3px}.factor-number{font-size:13px}.factor-number.delta{font-size:12px}.factor-number.beta{font-size:12px}.factor-head{font-size:8px}}
</style>
</head>
<body>
<div class="app">
<header class="top">
 <div class="brand"><div class="logo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15l5-5 4 3 6-8 3 3"/><path d="M3 20h18"/></svg></div><div><div class="eyebrow">MARKET INTELLIGENCE</div><div class="brand-name">K200 <span>Pulse</span></div></div></div>
 <div class="header-actions"><button type="button" class="iconbtn" id="refresh" aria-label="새로고침"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20 6v6h-6M4 18v-6h6"/><path d="M5 9a8 8 0 0 1 13-3l2 6M4 12l2 6a8 8 0 0 0 13-3"/></svg></button><button type="button" class="iconbtn" id="settingsTop" aria-label="설정"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M4 12a8 8 0 0 1 16 0 8 8 0 0 1-16 0"/></svg></button></div>
</header>
<div class="banner" id="banner"><strong>DEMO</strong><span>현재 화면은 모의 데이터로 구성된 시제품입니다. 실제 투자에 사용하지 마세요.</span></div>
<p class="subtitle" id="summary">데이터 소스: 데모 · KIS / 외부 데이터 API 연결 전</p>
<section id="market">
 <div class="section-head"><div><div class="label">OVERVIEW · 6 MARKETS</div><h2>주요 시장 지표</h2></div><span class="subtag" id="lastUpdate">최종 갱신 —</span></div>
 <div class="market-grid" id="marketGrid" aria-label="시장 지표 목록"></div>
 <p class="note">카드를 누르면 차트를 표시해. KOSPI와 KOSPI200 선물은 투자자별 순매수도 함께 보여줘. 수급과 시세의 갱신 시점은 각각 별도로 표시해.</p>
</section>
<section id="factors">
 <div class="section-head"><div><div class="label">CROSS-MARKET RELATIONSHIP</div><h2>KOSPI 대비 상관분석</h2></div><span class="subtag">60개 관측치 · 미국 전일</span></div>
 <div class="panel"><p class="factor-intro">KOSPI 당일 수익률과 <strong>그보다 먼저 확정된 미국 전일 지표 변화</strong>의 상관계수(r)와 민감도(β). 미래 정보를 제외하고 매일 계산해. <b>Δr은 5거래일 전과의 차이</b>이며 퍼센트(%)가 아니야.</p>
 <div class="factor-head"><span>비교 지표</span><span>현재 r</span><span>5일 Δr</span><span>베타 β</span></div><div id="factorRows"></div>
 <div class="trend-shell"><div class="trend-top"><strong>최근 8주 상관계수 추이</strong><small>60일 롤링 r · 주간 표본</small></div><div id="trendLegend" class="trend-legends"></div><div id="factorTrend" class="trend-canvas" aria-label="네 팩터의 최근 8주 상관계수 추이"></div><div class="trend-hint">각 선은 매일 계산한 60일 상관계수를 5거래일 간격으로 표시. 팩터를 누르면 해당 지표에 집중해 볼 수 있어.</div></div>
 <div id="factorDetail" class="factor-detail" hidden></div>
 <div class="factor-source" id="factorMeta">일별 분석 데이터 연결 전</div>
 <div class="action-row"><button class="btn secondary" type="button" id="uploadCsv">일별 CSV 불러오기</button><input class="visually-hidden" type="file" id="csvFile" accept=".csv,text/csv"></div></div>
 <p class="section-caption">미국채 30년물은 일간 금리 변화(bp), 나머지는 일간 수익률(%)을 사용해. 따라서 금리 β의 단위는 KOSPI 수익률 %p / 금리 1bp야. r의 부호 반전과 절댓값 변화는 별개로 표시해. 통계적 상관관계는 인과관계나 투자 신호가 아니야.</p>
</section>
<section id="options">
 <div class="section-head"><div><div class="label">DERIVATIVES POSITIONING</div><h2>KOSPI200 옵션 풋·콜 쏠림</h2></div><span class="subtag" id="optionStatus">미연결</span></div>
 <div class="option-block"><div id="optionMain" class="options-unknown">옵션 거래량·미결제약정 원자료가 연결되면 쏠림 지표가 표시돼.</div><div class="detail-timestamp" id="optionTime">—</div></div>
 <p class="section-caption">PCR = 풋 ÷ 콜. 거래량과 미결제약정은 분리해 계산해. 계약 수를 기준으로 한 쏠림이며, 순매수 방향이나 상승·하락 전망을 직접 뜻하지 않아. 기준 만기 및 종목 범위를 일관되게 유지해야 해.</p>
</section>
<section id="settings" class="config"><h2>연결 설정</h2><small>지금은 데모 데이터로 화면을 확인할 수 있어. 실데이터 연결은 KIS 및 미국 지수·금리·원유 데이터 제공처를 묶은 <strong>읽기 전용 HTTPS 중계 API</strong>가 필요해. GitHub Pages에는 증권사 API 키를 넣지 않아.</small>
<label class="field-label" for="gateway">중계 API 기본 주소</label><input id="gateway" class="field" placeholder="https://your-gateway.example.com" inputmode="url" autocomplete="off" spellcheck="false">
<label class="field-label" for="accessToken">대시보드 접근 토큰 (선택)</label><input id="accessToken" class="field" type="password" placeholder="중계 서비스가 요구하는 토큰" autocomplete="off" spellcheck="false">
<div class="action-row"><button class="btn" id="connect" type="button">실데이터 연결</button><button class="btn secondary" id="demo" type="button">데모로 보기</button><button class="btn secondary" id="empty" type="button">미연결 화면</button></div>
<p class="section-caption" id="connectMessage">중계 주소·토큰은 기기에 저장하지 않으며 페이지를 닫으면 초기화돼.</p>
<div class="action-row"><button class="btn secondary" id="downloadTemplate" type="button">일별 시계열 CSV 양식 받기</button></div>
</section>
<footer class="section-caption" style="text-align:center;margin-top:26px">K200 Pulse v0.7 · 조회 전용 · 주문 기능 없음</footer>
</div>
<nav class="bottom" aria-label="구역 탐색">
<button type="button" data-target="market" class="active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></svg>시장</button>
<button type="button" data-target="factors"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 16 5-5 4 4 8-9M3 21h18"/></svg>상관분석</button>
<button type="button" data-target="options"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="11" cy="18" r="2"/></svg>풋·콜</button>
<button type="button" data-target="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/></svg>설정</button>
</nav>
<div class="detail-cover" id="detailCover" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
 <div class="sheet"><div class="sheet-handle"></div><div class="sheet-header"><div><div class="sheet-title" id="detailTitle">차트</div><div class="sheet-sub" id="detailSub">—</div></div><button id="detailClose" type="button" aria-label="상세 닫기">✕</button></div>
 <div class="sheet-price" id="detailPrice">—</div><div id="detailChange" class="quote-change">—</div><div id="detailSource" class="detail-timestamp">—</div>
 <div class="sheet-chart" id="detailChart"></div><div class="chart-control" id="chartControls"><button type="button" data-range="1D" class="selected">1일</button><button type="button" data-range="5D">5일</button><button type="button" data-range="1M">1개월</button><button type="button" data-range="3M">3개월</button><button type="button" data-range="1Y">1년</button></div>
 <div id="flowBlock"></div>
 </div>
</div>
<div class="toast" id="toast" role="status"></div>
<script>
'use strict';
// K200 Pulse — Public static frontend. No KIS/OpenAI secrets or order endpoints.
const $=id=>document.getElementById(id);
const DEFINITIONS=[
 {id:'kospi',label:'KOSPI 종합',sub:'KRX · 종합주가지수',unit:'pt',digits:2,flow:true},
 {id:'k200f',label:'KOSPI200 선물',sub:'KRX · 최근월물',unit:'pt',digits:2,flow:true},
 {id:'ndx',label:'전일 NASDAQ 100',sub:'NASDAQ · 전일 종가',unit:'pt',digits:2,prior:true},
 {id:'sox',label:'전일 필라델피아 반도체',sub:'PHLX SOX · 전일 종가',unit:'pt',digits:2,prior:true},
 {id:'us30y',label:'미국채 30년물 금리',sub:'미국 국채 수익률',unit:'%',digits:3,rate:true},
 {id:'wti',label:'WTI 선물',sub:'NYMEX · 근월물',unit:'$/bbl',digits:2}
];
const FAC=[{id:'ndx',name:'NASDAQ 100',units:'KOSPI %p / NDX 1%p'},{id:'sox',name:'필라델피아 반도체',units:'KOSPI %p / SOX 1%p'},{id:'us30y',name:'미국채 30년물',units:'KOSPI %p / 금리 1bp'},{id:'wti',name:'WTI 선물',units:'KOSPI %p / WTI 1%p'}];
const state={factorFocus:'all',factorExpanded:null,mode:'demo',gateway:'',token:'',quotes:{},flows:{},options:null,daily:[],charts:{},latest:null,updated:null,selected:null,range:'1D',timer:null,polling:false,runId:0,dailySource:'none'};
const sane=n=>typeof n==='number'&&Number.isFinite(n);
const num=(n,d=2)=>sane(n)?n.toLocaleString('ko-KR',{minimumFractionDigits:d,maximumFractionDigits:d}):'—';
const signed=(n,d=2,suffix='')=>sane(n)?(n>0?'+':'')+num(n,d)+suffix:'—';
const findDef=id=>DEFINITIONS.find(x=>x.id===id);
const tFormat=t=>{if(!t)return '시간 미확인'; const d=new Date(t);return !Number.isFinite(d.getTime())?'시간 미확인':new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(d)+' KST'};
const latestValid=arr=>arr.filter(sane).at(-1);
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toast._timer);toast._timer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
function badge(q){if(state.mode==='demo')return {text:'모의',cls:'demo'};if(!q||!sane(q.value))return{text:'미연결',cls:''};const age=q.asof?Date.now()-new Date(q.asof).getTime():Infinity;const status=q.status;
 if(status==='live'&&age>=0&&age<15000)return{text:'실시간',cls:'live'};
 if(status==='prior_close')return{text:'전일마감',cls:'prior'};
 if(status==='closed')return{text:'장마감',cls:'prior'};
 if(status==='delayed'||(status==='live'&&age>=15000))return{text:'지연',cls:'late'};
 return{text:'시점확인',cls:'late'};}
function quoteValue(q,def){return q&&sane(q.value)?num(q.value,def.digits)+(def.rate?'%':''): '—';}
function priceChange(q,def){if(!q||!sane(q.pct))return '전일 대비 —';return `${signed(q.pct,2,'%')}${def.rate&&sane(q.bp)?'  ·  '+signed(q.bp,1,'bp'):''}`;}
function initGrid(){for(const d of DEFINITIONS){const b=document.createElement('button');b.type='button';b.className='quote'+(d.id==='kospi'||d.id==='k200f'?' featured':'');b.dataset.symbol=d.id;b.innerHTML=`<div class="quote-head"><span class="quote-name">${escapeHtml(d.label)}</span><span class="status" id="tag-${d.id}">—</span></div><div class="quote-value" id="val-${d.id}">—</div><div class="quote-change" id="chg-${d.id}">전일 대비 —</div><div class="quote-foot"><span class="quote-time" id="time-${d.id}">—</span><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="m9 5 7 7-7 7"/></svg></div>`;b.addEventListener('click',()=>showDetail(d.id));$('marketGrid').append(b);}}
function renderQuotes(){for(const d of DEFINITIONS){const q=state.quotes[d.id]||null, b=badge(q);$('tag-'+d.id).textContent=b.text;$('tag-'+d.id).className='status '+b.cls;$('val-'+d.id).textContent=quoteValue(q,d);$('chg-'+d.id).textContent=priceChange(q,d);$('chg-'+d.id).className='quote-change '+(q&&sane(q.pct)?q.pct>0?'up':q.pct<0?'down':'flat':'flat');$('time-'+d.id).textContent=q?(q.source||'출처 미확인')+' · '+tFormat(q.asof):'데이터 없음';}
 $('lastUpdate').textContent=state.updated?'갱신 '+tFormat(state.updated):'갱신 전';
 const demo=state.mode==='demo', live=state.mode==='live';$('banner').className='banner'+(live?' is-live':'');$('banner').innerHTML=demo?'<strong>DEMO</strong><span>모든 시세와 통계는 예시용 가상 수치입니다. 실거래 자료가 아닙니다.</span>':live?'<strong>CONNECTED</strong><span>연결된 데이터 소스를 사용합니다. 각 카드의 시점·지연 여부를 확인하세요.</span>':'<strong>OFFLINE</strong><span>데이터 연결 전입니다. 실측 자료를 연결하거나 데모를 선택하세요.</span>';
 $('summary').textContent=demo?'모의 데이터 · 시장 전체 가상 데이터':live?'조회 전용 데이터 API · 지표별 갱신 시점 확인':'데이터 소스 미연결';}
function pct(a,b){return sane(a)&&sane(b)&&b>0&&a>0?(a/b-1)*100:null;}
function getFactorPairs(rows,id){
 // date is common civil market close date. For Korean session t, use factor close t-1, known before KRX session t.
 // No forward filling. Missing values yield no pair. Raw daily rows must be normalized by backend into a KR session calendar.
 const pairs=[];
 for(let i=2;i<rows.length;i++){
  const today=rows[i],prior=rows[i-1],older=rows[i-2];
  const kret=pct(today.kospi,prior.kospi);
  const x=id==='us30y'?sane(prior.us30y)&&sane(older.us30y)?(prior.us30y-older.us30y)*100:null:pct(prior[id],older[id]);
  if(sane(x)&&sane(kret))pairs.push({x,y:kret,date:today.date});
 }
 return pairs.slice(-60);
}
function regression(pairs){if(pairs.length<60)return{r:null,beta:null,n:pairs.length};const a=pairs.reduce((s,v)=>s+v.x,0)/pairs.length,b=pairs.reduce((s,v)=>s+v.y,0)/pairs.length;let xx=0,xy=0,yy=0;for(const p of pairs){let dx=p.x-a,dy=p.y-b;xx+=dx*dx;xy+=dx*dy;yy+=dy*dy;}if(xx<1e-12||yy<1e-12)return{r:null,beta:null,n:pairs.length};return{r:xy/Math.sqrt(xx*yy),beta:xy/xx,n:pairs.length};}
// Each rolling point is computed from 60 *valid* paired Korean sessions, never from prices.
// A missing factor close at the target session yields no new point; no stale forward-fill.
function factorRolling(rows,id){
 const out=[];const pool=[];
 for(let i=2;i<rows.length;i++){
  const t=rows[i],y=pct(t.kospi,rows[i-1].kospi);
  const x=id==='us30y'?(sane(rows[i-1].us30y)&&sane(rows[i-2].us30y)?(rows[i-1].us30y-rows[i-2].us30y)*100:null):pct(rows[i-1][id],rows[i-2][id]);
  if(sane(x)&&sane(y))pool.push({x,y,date:t.date});
  // At most 90 KR sessions of history for 60 paired observations. Do not let gaps span years.
  const minDate=rows[Math.max(2,i-89)].date;
  while(pool.length&&pool[0].date<minDate)pool.shift();
  const stats=sane(x)&&sane(y)?regression(pool.slice(-60)):{r:null,beta:null,n:Math.min(pool.length,60)};
  out.push({date:t.date,index:i,r:stats.r,beta:stats.beta,n:stats.n});
 }
 return out;
}
const FAC_COLORS={ndx:'#72dabb',sox:'#84b4ff',us30y:'#ffc58c',wti:'#cb9cf8'};
function rTrendLabel(now,was){
 if(!sane(now)||!sane(was))return '자료 부족';
 if(now*was<0)return '부호 전환';
 const change=Math.abs(now)-Math.abs(was);
 return Math.abs(change)<.005?'관계 유지':change>0?'관계 강화':'관계 약화';
}
function chartSvg(lines,{mode='r',height=210,weekly=false}={}){
 const WIDTH=430,HEIGHT=height,L=36,R=13,T=15,B=30,W=WIDTH-L-R,H=HEIGHT-T-B;
 const values=lines.flatMap(l=>l.points.filter(p=>sane(p.v)).map(p=>p.v));
 if(!values.length)return '<div style="display:grid;place-items:center;height:100%;color:#859cae;font-size:11px">표시할 관측치가 부족해.</div>';
 let lo=-1,hi=1;
 if(mode==='beta'){
  const vmin=Math.min(...values),vmax=Math.max(...values),pad=Math.max((vmax-vmin)*.18,Math.abs(vmax)*.05,.04);
  lo=vmin-pad;hi=vmax+pad;
 }
 const n=Math.max(...lines.map(l=>l.points.length));
 const atX=i=>L+W*(n===1?.5:i/(n-1));
 const atY=v=>T+H*(hi-v)/(hi-lo);
 let out=`<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="none" role="img" aria-label="${mode==='beta'?'베타':'상관계수'} 변화 그래프">`;
 const ticks=mode==='r'?[-1,-.5,0,.5,1]:[lo,(lo+hi)/2,hi];
 for(const tick of ticks){const y=atY(tick);out+=`<path d="M${L} ${y.toFixed(1)} H${WIDTH-R}" stroke="${Math.abs(tick)<1e-10?'#618596':'#294052'}" stroke-dasharray="${Math.abs(tick)<1e-10?'2,4':'3,5'}" stroke-width="1"/><text x="${L-6}" y="${(y+3.5).toFixed(1)}" font-size="10" text-anchor="end" fill="#92aabc">${tick.toFixed(mode==='r'?1:2)}</text>`;}
 for(const l of lines){
  let segment=[];const flush=()=>{if(segment.length>1)out+=`<polyline fill="none" points="${segment.join(' ')}" stroke="${l.color}" stroke-width="${weekly?2.8:2.4}" stroke-linecap="round" stroke-linejoin="round" opacity="${l.opacity??1}"/>`;segment=[];};
  l.points.forEach((p,i)=>{if(!sane(p.v)){flush();return;}segment.push(`${atX(i).toFixed(1)},${atY(p.v).toFixed(1)}`);});flush();
  if(weekly){let j=l.points.length-1;while(j>=0&&!sane(l.points[j]?.v))j--;if(j>=0){const p=l.points[j];out+=`<circle cx="${atX(j).toFixed(1)}" cy="${atY(p.v).toFixed(1)}" r="3.1" fill="${l.color}"/>`;}}
 }
 if(n>1){const last=lines[0]?.points||[];const labels=[{i:0,align:'start'},{i:Math.floor((n-1)/2),align:'middle'},{i:n-1,align:'end'}];for(const tick of labels){const d=last[tick.i]?.date;out+=`<text x="${atX(tick.i).toFixed(1)}" y="${HEIGHT-8}" font-size="10" text-anchor="${tick.align}" fill="#93a8b9">${d?escapeHtml(d.slice(5)):'—'}</text>`;}}
 return out+'</svg>';
}
function weekSamples(rolling){
 // 8 × 5 business-day spans, 9 nodes including current. Never interpolate missing values.
 const out=[];const end=rolling.length-1;
 for(let k=8;k>=0;k--){const p=rolling[end-k*5];out.push({date:p?.date||'',v:sane(p?.r)?p.r:null});}
 return out;
}
function showTrendDetail(id,series){
 const holder=$('factorDetail');if(!id||!series[id]){holder.hidden=true;holder.innerHTML='';return;}
 const f=FAC.find(x=>x.id===id),points=series[id],last=points.at(-1),prev=points.at(-6),delta=sane(last?.r)&&sane(prev?.r)?last.r-prev.r:null;
 const recent=points.slice(-60),rPoints=recent.map(p=>({date:p.date,v:p.r})),betaPoints=recent.map(p=>({date:p.date,v:p.beta}));
 holder.hidden=false;
 holder.innerHTML=`<div class="factor-detail-head"><div><div class="factor-detail-title">${escapeHtml(f.name)} · 일별 상세</div><div class="factor-unit">60일 롤링 · ${escapeHtml(f.units)}</div></div><button type="button" class="factor-detail-close" id="factorClose">닫기 ✕</button></div>
 <div class="factor-detail-stat"><div><small>현재 상관계수</small><b>${signed(last?.r,3)}</b></div><div><small>5거래일 Δr</small><b>${signed(delta,3)}</b></div><div><small>현재 베타</small><b>${signed(last?.beta,3)}</b></div></div>
 <div class="mini-chart-title">최근 60거래일 · 상관계수 r</div><div class="mini-chart">${chartSvg([{color:FAC_COLORS[id],points:rPoints}],{mode:'r',height:170})}</div>
 <div class="mini-chart-title">최근 60거래일 · 베타 β</div><div class="mini-chart">${chartSvg([{color:'#80bcff',points:betaPoints}],{mode:'beta',height:170})}</div>
 <div class="trend-hint">마지막 유효 관측일 ${escapeHtml(last?.date||'—')} · 유효 표본 ${last?.n||0}/60쌍 · β의 단위는 위에 표시. 과거 시점의 60일 이동계수이며 미래 예측이 아니야.</div>`;
 $('factorClose').addEventListener('click',()=>{state.factorExpanded=null;renderFactors();});
}
function renderFactors(){
 const holder=$('factorRows');holder.innerHTML='';const series={};
 for(const f of FAC)series[f.id]=factorRolling(state.daily,f.id);
 for(const f of FAC){
  const points=series[f.id],last=points.at(-1),prev=points.at(-6),r=last?.r,beta=last?.beta;
  const delta=sane(r)&&sane(prev?.r)?r-prev.r:null,move=rTrendLabel(r,prev?.r);
  const row=document.createElement('button');row.type='button';row.className='factor-row'+(state.factorExpanded===f.id?' selected':'');
  row.setAttribute('aria-label',`${f.name} 상세 상관관계 추이 열기`);row.setAttribute('aria-expanded',state.factorExpanded===f.id?'true':'false');
  row.innerHTML=`<div><div class="factor-title">${escapeHtml(f.name)}</div><div class="factor-unit">${escapeHtml(f.units)}</div></div>
   <div class="factor-number ${!sane(r)?'na':r>0?'up':'down'}">${signed(r,2)}</div>
   <div><div class="factor-number delta ${!sane(delta)?'na':'flat'}">${signed(delta,2)}</div><div class="factor-move">${move}</div></div>
   <div class="factor-number beta ${!sane(beta)?'na':'flat'}">${signed(beta,3)}</div>`;
  row.addEventListener('click',()=>{state.factorExpanded=state.factorExpanded===f.id?null:f.id;state.factorFocus=f.id;renderFactors();if(state.factorExpanded)$('factorDetail').scrollIntoView({block:'nearest',behavior:'smooth'});});
  holder.append(row);
 }
 const legend=$('trendLegend');legend.innerHTML='';
 [{id:'all',name:'전체'},...FAC.map(f=>({id:f.id,name:f.name}))].forEach(f=>{
  const b=document.createElement('button');b.type='button';b.className='trend-legend'+(state.factorFocus===f.id?' active':'');b.setAttribute('aria-pressed',state.factorFocus===f.id?'true':'false');b.innerHTML=f.id==='all'?'전체':`<span class="legend-dot" style="background:${FAC_COLORS[f.id]}"></span>${escapeHtml(f.name)}`;
  b.addEventListener('click',()=>{state.factorFocus=f.id;renderFactors();});legend.append(b);
 });
 const focus=state.factorFocus;
 $('factorTrend').innerHTML=chartSvg(FAC.map(f=>({color:FAC_COLORS[f.id],points:weekSamples(series[f.id]),opacity:focus==='all'||focus===f.id?1:.13})),{mode:'r',height:224,weekly:true});
 showTrendDetail(state.factorExpanded,series);
 const count=state.daily.length;
 $('factorMeta').textContent=state.dailySource==='demo'?`모의 시계열 ${count}거래일 · 모든 통계 및 그래프는 예시용`:
 state.dailySource==='csv'?`CSV ${count}개 날짜 · 60개 유효 수익률 쌍 + 주간 변화를 위한 추가 5일 + 8주 추이를 위한 과거 40일 필요`:
 state.dailySource==='api'?`API 원자료 ${count}개 날짜 · 일별 60개 유효 수익률 쌍으로 재계산`:
 '일봉 미연결 · 시계열을 불러오면 자동 계산 (8주 추이까지 최소 약 102거래일 필요)';
}
function renderOptions(){const x=state.options;const tag=$('optionStatus');if(!x||!sane(x.callVolume)||!sane(x.putVolume)||x.callVolume<0||x.putVolume<0||!x.expiry){tag.textContent='미연결';$('optionMain').innerHTML='<div class="options-unknown">옵션 체결 거래량·미결제약정이 수집되면 풋·콜 쏠림을 계산해 보여줘.</div>';$('optionTime').textContent='원자료 미연결';return;}
 tag.textContent=state.mode==='demo'?'모의':badge({value:x.putVolume,asof:x.asof,status:x.status}).text;
 const sum=x.callVolume+x.putVolume, c=sum?100*x.callVolume/sum:null,p=sum?100*x.putVolume/sum:null,pcr=x.callVolume>0?x.putVolume/x.callVolume:null;
 const oiPCR=sane(x.callOI)&&sane(x.putOI)&&x.callOI>0?x.putOI/x.callOI:null;
 $('optionMain').innerHTML=`<div class="option-legend"><span class="call">콜 ${sane(c)?num(c,1)+'%':'—'}</span><span class="put">풋 ${sane(p)?num(p,1)+'%':'—'}</span></div><div class="pcr-line"><div class="pcr-call" style="width:${sane(c)?c:50}%"></div><div class="pcr-put" style="width:${sane(p)?p:50}%"></div></div><div class="pcr-detail"><div class="pcr-mini"><span>거래량 PCR</span><strong>${num(pcr,2)}</strong><small>콜 ${num(x.callVolume,0)} / 풋 ${num(x.putVolume,0)} 계약</small></div><div class="pcr-mini"><span>미결제약정 PCR</span><strong>${num(oiPCR,2)}</strong><small>콜 ${num(x.callOI,0)} / 풋 ${num(x.putOI,0)} 계약</small></div></div><div class="pcr-summary">기준: ${escapeHtml(x.expiry)} · ${escapeHtml(x.scope||'수집 대상 범위 미확인')}<br>거래량의 콜·풋 비중을 나타내며, 순매수 방향은 알 수 없어.</div>`;
 $('optionTime').textContent=(x.source||'출처 미확인')+' · '+tFormat(x.asof);}
function lineSVG(series, rate=false){const nums=series.filter(v=>sane(v));if(nums.length<2)return'<div style="display:grid;place-items:center;height:100%;color:#90a7ba;font-size:12px">표시할 시계열 데이터가 없어.</div>';
 const width=400,height=200,pad=15,min=Math.min(...nums),max=Math.max(...nums),span=Math.max(max-min,Math.abs(max)*.003,.001),lo=min-(span-(max-min))*.5,hi=lo+span;
 const coords=nums.map((p,i)=>({x:pad+(width-pad*2)*i/(nums.length-1),y:height-pad-(p-lo)/span*(height-pad*2)}));
 const points=coords.map(q=>q.x.toFixed(1)+','+q.y.toFixed(1)).join(' ');const positive=nums.at(-1)>=nums[0],color=positive?'#65d8b9':'#f18b9d';
 const area=`${pad},${height-pad} ${points} ${width-pad},${height-pad}`;
 return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="가격 추이 선 차트"><defs><linearGradient id="grad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".17"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path d="M${pad} 48 H${width-pad} M${pad} 103 H${width-pad} M${pad} 158 H${width-pad}" stroke="#294457" opacity=".6" stroke-dasharray="3,5" fill="none"/><polygon points="${area}" fill="url(#grad)"/><polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${coords.at(-1).x}" cy="${coords.at(-1).y}" r="3.7" fill="${color}"/></svg>`;}
function flowBlock(id){const flow=state.flows[id];if(!flow||!['foreign','institution','retail'].some(k=>sane(flow[k]))){return `<div class="flow-title">투자자별 수급</div><div class="flowfoot">투자주체별 순매수 데이터 미연결. 단순 체결 거래량을 순매수로 표시하지 않아.</div>`;}
 const max=Math.max(1,...['foreign','institution','retail'].map(k=>Math.abs(flow[k]||0)));
 const labels={foreign:'외국인',institution:'기관',retail:'개인'};
 const lines=['foreign','institution','retail'].map(k=>{const val=flow[k],pos=sane(val)&&val>=0,w=sane(val)?(Math.abs(val)/max*48):0;return `<div class="flowrow"><span>${labels[k]}</span><div class="flowtrack">${sane(val)?`<div class="flowfill ${pos?'':'neg'}" style="${pos?'left:50%':'left:'+(50-w)+'%'};width:${w}%"></div>`:''}</div><span class="flowval ${sane(val)?val>=0?'up':'down':''}">${sane(val)?signed(val,0):'—'}</span></div>`;}).join('');
 return `<div class="flow-title">투자자별 당일 누적 순매수</div>${lines}<div class="flowfoot">단위: ${escapeHtml(flow.unit||'제공 단위 미확인')} · ${escapeHtml(flow.source||'출처 미확인')} · ${tFormat(flow.asof)}<br>시세와 수급의 갱신 시각은 다를 수 있어.</div>`;}
async function showDetail(id){state.selected=id;state.range='1D';$('detailCover').classList.add('open');document.body.style.overflow='hidden';for(const b of $('chartControls').querySelectorAll('button'))b.classList.toggle('selected',b.dataset.range==='1D');renderDetail();if(state.mode==='live')await loadSeries(id,'1D');}
function renderDetail(){const d=findDef(state.selected);if(!d)return;const q=state.quotes[d.id];$('detailTitle').textContent=d.label;$('detailSub').textContent=d.sub;
 $('detailPrice').textContent=quoteValue(q,d);$('detailChange').textContent=priceChange(q,d);$('detailChange').className='quote-change '+(q&&sane(q.pct)?q.pct>0?'up':q.pct<0?'down':'flat':'flat');
 $('detailSource').textContent=(state.mode==='demo'?'[모의] ':'' )+(q?.source||'데이터 미연결')+' · '+tFormat(q?.asof);
 const arr=state.charts[d.id]?.[state.range]||[];$('detailChart').innerHTML=lineSVG(arr,d.rate);$('flowBlock').innerHTML=d.flow?flowBlock(d.id):'<div class="flowfoot">이 지표는 차트 조회만 제공해.</div>';
}
function closeDetail(){state.selected=null;$('detailCover').classList.remove('open');document.body.style.overflow='';}
function seeded(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function demoHistory(){const rand=seeded(54347),arr=[];let k=2670,n=16500,s=3100,y=4.25,o=73.2;const now=new Date('2026-03-02T00:00:00Z');while(arr.length<190){if(now.getUTCDay()!==0&&now.getUTCDay()!==6){const z=(rand()-.5)*2;k*=(1+.0005+z*.010);n*=(1+.0008+z*.018+(rand()-.5)*.008);s*=(1+.0007+z*.022+(rand()-.5)*.012);y+=((rand()-.5)*.06-z*.01);o*=(1+z*.007+(rand()-.5)*.025);arr.push({date:now.toISOString().slice(0,10),kospi:k,ndx:n,sox:s,us30y:y,wti:o});}now.setUTCDate(now.getUTCDate()+1);}return arr;}
function demoChart(base,seed){const rand=seeded(seed),out={};for(const [key,n] of Object.entries({'1D':55,'5D':65,'1M':66,'3M':90,'1Y':180})){let start=base*(.96+.05*rand());const a=[];for(let i=0;i<n;i++){start*=1+(rand()-.5)*.005;a.push(start)}a[a.length-1]=base;out[key]=a;}return out;}
function setDemo(){state.runId++;state.mode='demo';state.updated=new Date().toISOString();const base={kospi:[3198.72,.61],k200f:[436.90,.75],ndx:[25184.25,-.42],sox:[6748.20,1.22],us30y:[4.765,-.28],wti:[72.56,-.83]};state.quotes={};state.charts={};for(const [i,d] of DEFINITIONS.entries()){const [val,p]=base[d.id];state.quotes[d.id]={value:val,pct:p,bp:d.rate?-.8:null,status:'demo',asof:state.updated,source:'가상 시세'};state.charts[d.id]=demoChart(val,2014+i*79);}state.latest={basis:null};state.flows={kospi:{foreign:-1542,institution:2085,retail:-543,unit:'억원',asof:state.updated,source:'모의'},k200f:{foreign:2920,institution:-1635,retail:-1285,unit:'계약',asof:state.updated,source:'모의'}};state.options={callVolume:113500,putVolume:140200,callOI:182000,putOI:221000,expiry:'예시 월물',scope:'전체 행사가(모의)',status:'demo',source:'가상 시세',asof:state.updated};state.daily=demoHistory();state.dailySource='demo';paint();$('connectMessage').textContent='데모 보기 중 · 실제 데이터는 전혀 사용하지 않아.';}
function setEmpty(){state.runId++;state.mode='empty';state.updated=null;state.quotes={};state.flows={};state.options=null;state.latest={};state.charts={};state.daily=[];state.dailySource='none';clearInterval(state.timer);state.timer=null;paint();$('connectMessage').textContent='실시간 시세 연결 전입니다.';}
function paint(){renderQuotes();renderFactors();renderOptions();if(state.selected)renderDetail();}
function normalizeDaily(raw){if(!Array.isArray(raw))throw Error('daily rows 배열이 없어.');const seen=new Set();return raw.map(row=>{if(!row||typeof row.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(row.date)||new Date(row.date+'T00:00:00Z').toISOString().slice(0,10)!==row.date)throw Error('일자 형식 오류');if(seen.has(row.date))throw Error('중복 일자 '+row.date);seen.add(row.date);const x={date:row.date};for(const key of ['kospi','ndx','sox','us30y','wti']){const v=row[key];x[key]=v===''||v===null||v===undefined?null:Number(v);if(x[key]!==null&&!sane(x[key]))throw Error(key+' 값 오류');}return x;}).sort((a,b)=>a.date.localeCompare(b.date));}
function parseCSV(text){const lines=text.trim().replace(/^\uFEFF/,'').split(/\r?\n/).filter(x=>x.trim());if(lines.length<2)throw Error('헤더 및 데이터 필요');const cols=lines[0].split(',').map(s=>s.trim().toLowerCase());for(const c of ['date','kospi','ndx','sox','us30y','wti'])if(!cols.includes(c))throw Error('열 누락: '+c);const rows=lines.slice(1).map(line=>{const xs=line.split(',');const row={};cols.forEach((k,i)=>row[k]=(xs[i]||'').trim());return row;});return normalizeDaily(rows);}
async function getJSON(path,abortMs=10000){const c=new AbortController(),timer=setTimeout(()=>c.abort(),abortMs);try{const resp=await fetch(state.gateway+path,{method:'GET',headers:{'Accept':'application/json',...(state.token?{'Authorization':'Bearer '+state.token}:{})},signal:c.signal,cache:'no-store'});if(!resp.ok)throw Error('HTTP '+resp.status);return await resp.json();}finally{clearTimeout(timer);}}
function normalizePayload(payload){if(!payload||!payload.quotes||typeof payload.quotes!=='object')throw Error('quotes 객체가 없어.');const quotes={};for(const d of DEFINITIONS){const q=payload.quotes[d.id];if(!q)continue;const v=Number(q.value),p=q.pct===null||q.pct===undefined?null:Number(q.pct),bp=q.bp===null||q.bp===undefined?null:Number(q.bp);quotes[d.id]={value:sane(v)?v:null,pct:sane(p)?p:null,bp:sane(bp)?bp:null,status:String(q.status||'unknown'),asof:q.asof||null,source:String(q.source||'')};}
 const flows={};for(const id of ['kospi','k200f']){const x=payload.flows?.[id];if(!x)continue;const v=k=>x[k]===null||x[k]===undefined?null:Number(x[k]);flows[id]={foreign:v('foreign'),institution:v('institution'),retail:v('retail'),unit:String(x.unit||''),asof:x.asof||null,source:String(x.source||'')};}
 let options=null;const o=payload.options;if(o){const v=k=>o[k]===null||o[k]===undefined?null:Number(o[k]);options={callVolume:v('callVolume'),putVolume:v('putVolume'),callOI:v('callOI'),putOI:v('putOI'),expiry:String(o.expiry||''),scope:String(o.scope||''),status:String(o.status||''),source:String(o.source||''),asof:o.asof||null};}
 return {quotes,flows,options,basis:sane(Number(payload.basis))&&payload.basis!==null?Number(payload.basis):null,updated:payload.updated||new Date().toISOString()};}
async function connect(){let url=$('gateway').value.trim().replace(/\/+$/,'');if(!/^https:\/\/[^\s/]+/.test(url))return toast('HTTPS 중계 서버 주소를 입력해.');state.runId++;clearInterval(state.timer);state.timer=null;state.mode='empty';const run=state.runId;state.gateway=url;state.token=$('accessToken').value.trim();$('connectMessage').textContent='데이터 연결 중…';try{const data=normalizePayload(await getJSON('/api/v1/dashboard'));if(run!==state.runId)return;state.mode='live';state.quotes=data.quotes;state.flows=data.flows;state.options=data.options;state.latest={basis:data.basis};state.updated=data.updated;state.charts={};$('connectMessage').textContent='연결 성공 · 시세 5초마다 조회 · 데이터 수집은 별도 서버가 담당';paint();toast('데이터 연결 성공');await loadDaily();if(run!==state.runId||state.mode!=='live')return;state.timer=setInterval(poll,5000);}catch(e){if(run!==state.runId)return;state.mode='empty';$('connectMessage').textContent='연결 실패: '+e.message+' (중계 서버·CORS·인증을 확인해.)';paint();}}
async function poll(){if(state.polling||state.mode!=='live'||document.visibilityState==='hidden')return;state.polling=true;const run=state.runId;try{const d=normalizePayload(await getJSON('/api/v1/dashboard',7000));if(run!==state.runId)return;state.quotes=d.quotes;state.flows=d.flows;state.options=d.options;state.latest={basis:d.basis};state.updated=d.updated;paint();}catch(e){if(run!==state.runId)return;$('connectMessage').textContent='갱신 오류: '+e.message;for(const q of Object.values(state.quotes))if(q.status==='live')q.status='delayed';paint();}finally{state.polling=false;}}
async function loadDaily(){const run=state.runId;try{const raw=await getJSON('/api/v1/daily?limit=180');if(state.mode!=='live'||run!==state.runId)return;state.daily=normalizeDaily(raw.rows||raw);state.dailySource='api';renderFactors();}catch(e){if(state.mode!=='live'||run!==state.runId)return;state.daily=[];state.dailySource='none';renderFactors();$('factorMeta').textContent='일봉 API 미연결: '+e.message+' · CSV 가져오기도 가능';}}
async function loadSeries(id,range){if(state.mode!=='live'||!findDef(id))return;const run=state.runId;try{const raw=await getJSON('/api/v1/series?symbol='+encodeURIComponent(id)+'&range='+range);if(run!==state.runId)return;const rows=raw.points||raw;const arr=Array.isArray(rows)?rows.map(p=>typeof p==='number'?p:Number(p.close??p.value)).filter(sane):[];state.charts[id]??={};state.charts[id][range]=arr;if(state.selected===id&&state.range===range)renderDetail();}catch(e){if(state.selected===id&&state.range===range)$('detailChart').innerHTML='<div style="display:grid;place-items:center;height:100%;font-size:12px;color:#92a9b8">차트 조회 실패: '+escapeHtml(e.message)+'</div>';}}
function blobDownload(name,content,type){const b=new Blob([content],{type});const url=URL.createObjectURL(b);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
initGrid();setDemo();
$('detailClose').addEventListener('click',closeDetail);$('detailCover').addEventListener('click',e=>{if(e.target===$('detailCover'))closeDetail()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDetail()});$('chartControls').addEventListener('click',e=>{const b=e.target.closest('button[data-range]');if(!b||!state.selected)return;state.range=b.dataset.range;for(const el of $('chartControls').children)el.classList.toggle('selected',el===b);renderDetail();if(state.mode==='live')loadSeries(state.selected,state.range);});
for(const btn of document.querySelectorAll('.bottom button'))btn.addEventListener('click',()=>{document.getElementById(btn.dataset.target).scrollIntoView({behavior:'smooth'});document.querySelectorAll('.bottom button').forEach(b=>b.classList.toggle('active',b===btn))});
$('settingsTop').addEventListener('click',()=>$('settings').scrollIntoView({behavior:'smooth'}));$('refresh').addEventListener('click',()=>{if(state.mode==='live')poll();else if(state.mode==='demo')toast('데모 데이터: 실제 시세로 갱신되지 않아.');else toast('데이터를 먼저 연결해.')});$('connect').addEventListener('click',connect);$('demo').addEventListener('click',()=>{clearInterval(state.timer);state.timer=null;setDemo();toast('모의 데이터 표시')});$('empty').addEventListener('click',()=>{setEmpty();toast('미연결 화면으로 전환')});
$('uploadCsv').addEventListener('click',()=>$('csvFile').click());$('csvFile').addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;try{state.daily=parseCSV(await file.text());state.dailySource='csv';renderFactors();toast('CSV '+state.daily.length+'행을 불러왔어.');}catch(err){toast('CSV 오류: '+err.message)}finally{e.target.value='';}});
$('downloadTemplate').addEventListener('click',()=>blobDownload('k200_daily_template.csv','date,kospi,ndx,sox,us30y,wti\n', 'text/csv;charset=utf-8'));
</script>
</body>
</html>

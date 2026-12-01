<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#08121f">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="K200 Pulse">
<meta name="description" content="KOSPI200 현물·선물·옵션 모니터. 읽기 전용.">



<style>
:root{color-scheme:dark;--bg:#08121f;--surface:#111e2c;--surface2:#182a3a;--line:#26384b;--text:#ebf2f8;--muted:#889db0;--mint:#69dfba;--gold:#eebf72;--red:#f28d9e;--cyan:#6caefa}*{box-sizing:border-box}html{font-family:-apple-system,BlinkMacSystemFont,'Pretendard','Noto Sans KR',system-ui,sans-serif;background:var(--bg);-webkit-text-size-adjust:100%}body{margin:0;color:var(--text);background:radial-gradient(ellipse at 95% -10%,#153048 0,transparent 45%),var(--bg);min-height:100dvh}button,input{font:inherit}button{cursor:pointer}input{min-width:0}button:focus-visible,input:focus-visible{outline:2px solid var(--mint);outline-offset:2px}.app-shell{max-width:640px;min-height:100dvh;margin:0 auto;padding:calc(env(safe-area-inset-top) + 18px) 18px calc(95px + env(safe-area-inset-bottom))}.app-head{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:4px 0 18px}.brand-row{display:flex;align-items:center;gap:12px}.mark{display:flex;width:46px;height:46px;justify-content:center;align-items:center;border:1px solid #2b5660;border-radius:15px;background:linear-gradient(145deg,#183c4b,#102132)}.mark svg{width:29px}.eyebrow{font-size:9px;letter-spacing:2px;color:#8195a9;font-weight:800}h1{font-size:23px;letter-spacing:-.9px;line-height:1.18;margin:4px 0 0}h1 span{color:var(--mint)}.icon-btn{width:40px;height:40px;border-radius:13px;border:1px solid var(--line);background:#142335;color:#b4c7d5;display:grid;place-items:center}.icon-btn svg{width:22px}.connection-strip{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:39px;border:1px solid #25414e;background:#10242e;border-radius:12px;padding:10px 12px;font-size:12px}.status-combo{display:flex;align-items:center;gap:7px;min-width:0}.status-combo span{white-space:nowrap}.status-dot{height:8px;width:8px;border-radius:999px;background:var(--gold);box-shadow:0 0 0 3px #eebf721a;flex-shrink:0}.status-dot.ok{background:var(--mint);box-shadow:0 0 0 3px #69dfba1c}.status-dot.err{background:var(--red);box-shadow:0 0 0 3px #f28d9e20}.splitter,.timestamp{color:#7792a3}.timestamp{font-size:11px;white-space:nowrap}.view{display:none}.view.active{display:block}.section-heading{display:flex;justify-content:space-between;align-items:end;gap:10px;margin:28px 0 13px}.section-heading.compact{margin-top:29px}.mini-heading{color:#7d9aaf;font-size:10px;font-weight:750;letter-spacing:1.8px}.section-heading h2{margin:5px 0 0;font-size:22px;line-height:1.2;letter-spacing:-.75px}.readonly-tag{font-size:11px;color:#9daebe;background:#182939;border:1px solid #29404d;padding:5px 8px;border-radius:30px}.market-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.market-card{min-width:0;background:linear-gradient(155deg,#19293a,#121f2e);border:1px solid #294058;border-radius:17px;padding:16px 14px}.market-card.primary{min-height:150px}.market-card.minor{min-height:115px;background:#111f2d}.card-top{display:flex;justify-content:space-between;align-items:center;gap:4px;color:#adc0cd;font-size:11px;font-weight:650}.ring-icon{height:25px;width:25px;display:grid;place-items:center;border-radius:9px;color:var(--mint);background:#244a47;font-size:12px}.ring-icon.alt{color:#83bafe;background:#233c5b}.main-value{margin-top:22px;font-size:clamp(24px,6.7vw,35px);font-weight:730;letter-spacing:-1.5px;font-variant-numeric:tabular-nums;line-height:1.1}.sub-value{margin-top:8px;font-size:11px;font-variant-numeric:tabular-nums}.muted{color:#8398aa}.up{color:var(--mint)}.down{color:var(--red)}.mid-value{font-size:26px;margin-top:18px;letter-spacing:-.7px;font-variant-numeric:tabular-nums;font-weight:690}.hint{color:#657f94;font-size:10px;margin-top:8px}.basis-row{border:1px solid #284353;background:linear-gradient(90deg,#12313c,#132433);margin-top:10px;padding:14px 16px;border-radius:14px;display:flex;justify-content:space-between;gap:12px;align-items:center}.small-label{font-size:11px;color:#9cb1c0}.basis-value{font-variant-numeric:tabular-nums;font-size:21px;margin-top:5px;font-weight:730}.basis-copy{font-size:10px;color:#8198aa;text-align:right;max-width:112px;line-height:1.5}.segmented{display:flex;border:1px solid var(--line);border-radius:10px;padding:3px;background:#101e2c;gap:2px;flex-shrink:0}.segmented button{border:0;background:transparent;color:#8fa7b9;border-radius:7px;min-width:44px;padding:7px 8px;font-size:11px;font-weight:700}.segmented button.active{color:#dbf5eb;background:#244e52}.coefficient-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.metric-card{border:1px solid #2c4156;background:#142438;border-radius:18px;padding:18px 15px;min-height:143px}.metric-name{font-size:12px;color:#c4d2dc;font-weight:650}.metric-name span{color:var(--mint);font-weight:800}.metric-number{margin:16px 0 6px;color:#e9faf6;font-size:clamp(28px,7vw,39px);font-weight:790;letter-spacing:-1.4px;line-height:1;font-variant-numeric:tabular-nums}.metric-foot{font-size:10px;color:#859bad}.metric-state{display:flex;justify-content:space-between;align-items:center;padding:12px 3px 0;font-size:11px;color:#a4b4c3}.metric-state .left{display:flex;gap:7px;align-items:center}.stat-dot{display:inline-block;height:7px;width:7px;border-radius:100%;background:var(--gold)}.stat-dot.ok{background:var(--mint)}.stat-dot.err{background:var(--red)}.chart-card{background:#111f2d;border:1px solid var(--line);padding:17px 14px;border-radius:18px;margin-top:23px}.chart-head{display:flex;align-items:center;justify-content:space-between}.chart-head h3{font-size:17px;margin:5px 0 0}.chart-container{width:100%;height:165px;margin-top:16px}.chart-container svg{display:block;width:100%;height:100%}.chart-axis{display:flex;justify-content:space-between;font-size:10px;color:#7991a8;margin:2px 2px 0}.footnote{font-size:11px;line-height:1.65;color:#7d92a7;margin:16px 0 20px}.bottom-nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);height:calc(65px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);width:100%;max-width:640px;display:grid;grid-template-columns:repeat(3,1fr);background:#0d1a28f2;border-top:1px solid #2b4050;backdrop-filter:blur(16px);z-index:10}.bottom-nav button{background:none;border:0;color:#8196aa;display:flex;flex-direction:column;gap:4px;justify-content:center;align-items:center;font-size:10px;font-weight:650}.bottom-nav button.active{color:var(--mint)}.bottom-nav svg{width:21px;height:21px}.insight-card{border:1px solid var(--line);border-radius:17px;background:#142233;padding:18px;margin:13px 0}.model-label{font-size:12px;color:#9ab1bf;font-weight:650}.insight-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-top:15px}.insight-grid>div{display:flex;flex-direction:column;gap:6px}.insight-grid span{font-size:11px;color:#7f99aa}.insight-grid strong{font-size:28px;color:#e6f8f2;letter-spacing:-1px;font-variant-numeric:tabular-nums}.under-info{font-size:11px;color:#8fa7b8;border-top:1px solid var(--line);padding-top:12px;margin-top:15px}.explanation{padding:18px;border:1px solid var(--line);border-radius:16px;background:#111e2d;margin:14px 0}.explanation h3{font-size:14px;margin:0 0 10px}.explanation p{font-size:12px;line-height:1.7;color:#a2b4c4;margin:7px 0;word-break:keep-all}.settings-card{margin-top:14px;border:1px solid var(--line);border-radius:17px;background:#132233;padding:18px}.settings-title{font-size:14px;font-weight:720;margin-bottom:13px}.mode-picker{display:grid;grid-template-columns:1fr 1fr;gap:9px}.mode-picker button{min-width:0;padding:13px 10px;background:#192b3c;color:#c0d1de;border:1px solid #355066;border-radius:12px;font-size:13px;font-weight:680;text-align:left}.mode-picker button span{font-size:10px;color:#879cad;font-weight:450;display:block;margin-top:5px}.mode-picker button.active{border-color:#4aa894;background:#1b4545;color:#bffde8}.mode-picker button.active span{color:#80d0bb}.settings-help{font-size:11px;color:#95aabc;line-height:1.65;margin:12px 0 0;word-break:keep-all}label{display:block;color:#a9bdcc;font-size:11px;margin-bottom:8px}input{width:100%;border:1px solid #3b5366;background:#0d1a28;color:#f0f5fb;padding:12px;border-radius:10px;font-size:14px}input::placeholder{color:#5f788c}.settings-actions{display:flex;gap:8px;margin-top:10px}.settings-actions button{min-width:0;white-space:nowrap;padding:11px 13px;border-radius:10px;font-size:12px;font-weight:720}.primary-button{background:#3aba9b;border:1px solid #3aba9b;color:#042922;flex:1}.secondary-button{background:#1b3144;border:1px solid #335368;color:#c3dce9}.settings-actions input{flex:1;width:auto}.version-line{text-align:center;color:#687f91;font-size:10px;margin-top:25px}@media(min-width:600px){.app-shell{padding-left:24px;padding-right:24px}.market-card{padding:20px}.main-value{font-size:37px}}


/* Four-factor daily correlation section */
.factor-card{background:#132234;border:1px solid #30465c;border-radius:18px;padding:15px 13px;margin-top:11px}
.factor-intro{font-size:11px;color:#a2b8c9;line-height:1.7;margin-bottom:11px}
.factor-header,.factor-row{display:grid;grid-template-columns:minmax(0,1.48fr) minmax(0,.67fr) minmax(0,.9fr);gap:6px;align-items:center}
.factor-header{font-size:10px;color:#7692a8;text-align:right;padding:8px 4px;border-bottom:1px solid #2b4051}
.factor-header span:first-child{text-align:left}
.factor-row{padding:13px 4px;border-bottom:1px solid #25394c;font-variant-numeric:tabular-nums}
.factor-row:last-child{border-bottom:0}
.factor-label{font-size:12px;font-weight:700;color:#e0edf6;line-height:1.4}
.factor-label small{display:block;font-size:10px;font-weight:450;color:#8ba3b6;margin-top:3px}
.factor-stat{text-align:right;font-size:17px;letter-spacing:-.4px;font-weight:730}
.factor-stat.neg{color:#f29aa6}.factor-stat.pos{color:#76e1bd}
.factor-stat.none{color:#8296a6}.factor-stat.beta{font-size:15px}
.factor-note{font-size:10px;line-height:1.7;color:#89a0b3;margin-top:12px}
.factor-window button{min-width:36px;padding:7px 6px}
.factor-status{margin-top:10px;font-size:10px;color:#92a5b7}

</style>
<title>K200 Pulse v0.2 — 4팩터 분석</title>
</head>
<body>
<div id="app" class="app-shell">
 <header class="app-head">
  <div class="brand-row"><span class="mark"><svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M3 21l6-4 5 3 5-12 6 3" stroke="#57DFBC" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
   <div><div class="eyebrow">KOSPI200 MONITOR</div><h1>K200 <span>Pulse</span></h1></div></div>
  <button id="headSettings" class="icon-btn" aria-label="설정 열기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.05.05-1.9 1.9-.05-.05a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.05 1.57V20.5h-2.7V20a1.7 1.7 0 0 0-1.05-1.57 1.7 1.7 0 0 0-1.87.34l-.05.05-1.9-1.9.05-.05A1.7 1.7 0 0 0 7.74 15a1.7 1.7 0 0 0-1.57-1.05H5.5v-2.7h.67a1.7 1.7 0 0 0 1.57-1.05 1.7 1.7 0 0 0-.34-1.87l-.05-.05 1.9-1.9.05.05A1.7 1.7 0 0 0 11.17 6.77 1.7 1.7 0 0 0 12.22 5.2V4.5h2.7v.7a1.7 1.7 0 0 0 1.05 1.57 1.7 1.7 0 0 0 1.87-.34l.05-.05 1.9 1.9-.05.05A1.7 1.7 0 0 0 19.4 10.2a1.7 1.7 0 0 0 1.57 1.05h.53v2.7h-.53A1.7 1.7 0 0 0 19.4 15z" transform="translate(-1.5 -1) scale(.99)"/></svg></button>
 </header>
 <div class="connection-strip" aria-live="polite">
  <div class="status-combo"><span id="liveDot" class="status-dot"></span><span id="sourceLabel">모의 데이터</span><span class="splitter">·</span><span id="subStatus">시뮬레이션</span></div>
  <span id="timestamp" class="timestamp">—</span>
 </div>
 <main>
  <section id="view-dashboard" class="view active" aria-label="대시보드">
   <div class="section-heading"><div><div class="mini-heading">MARKET OVERVIEW</div><h2>지수 현황</h2></div><span class="readonly-tag">조회 전용</span></div>
   <div class="market-grid">
    <article class="market-card primary"><div class="card-top"><span>현물 · KOSPI200</span><span class="ring-icon">S</span></div><div id="spotValue" class="main-value">—</div><div id="spotMove" class="sub-value muted">연결 대기</div></article>
    <article class="market-card primary"><div class="card-top"><span>선물 · 최근월물</span><span class="ring-icon alt">F</span></div><div id="futureValue" class="main-value">—</div><div id="futureMove" class="sub-value muted">연결 대기</div></article>
    <article class="market-card minor"><div class="card-top">콜옵션 · 선택 계약</div><div id="callValue" class="mid-value">—</div><div class="hint">현재가</div></article>
    <article class="market-card minor"><div class="card-top">풋옵션 · 선택 계약</div><div id="putValue" class="mid-value">—</div><div class="hint">현재가</div></article>
   </div>
   <div class="basis-row"><div><div class="small-label">선물 − 현물 · 베이시스</div><div id="basisValue" class="basis-value">—</div></div><div class="basis-copy" id="basisDescription">동일 시각 기준 가격 차이</div></div>
   <div class="section-heading compact"><div><div class="mini-heading">STATISTICAL RELATIONSHIP</div><h2>동행 분석</h2></div><div class="segmented" role="tablist" aria-label="통계 계산 간격"><button id="interval1s" class="active" data-interval="1s" role="tab" aria-selected="true">1초</button><button id="interval1m" data-interval="1m" role="tab" aria-selected="false">1분</button></div></div>
   <div class="coefficient-grid"><article class="metric-card"><div class="metric-name">상관계수 <span>r</span></div><div id="corrValue" class="metric-number">—</div><div class="metric-foot">수익률 간 선형 상관</div></article><article class="metric-card"><div class="metric-name">베타 <span>β</span></div><div id="betaValue" class="metric-number">—</div><div class="metric-foot">현물 대비 선물 민감도</div></article></div>
   <div class="metric-state"><div class="left"><span id="statDot" class="stat-dot"></span><span id="statStatus">데이터 확인 중</span></div><span id="validPairs">표본 —</span></div>

   <div class="section-heading compact"><div><div class="mini-heading">MACRO FACTOR MATRIX</div><h2>4개 팩터 상관분석</h2></div><div class="segmented factor-window" role="tablist" aria-label="일간 분석 구간"><button data-window="20" role="tab" aria-selected="false">20일</button><button data-window="60" role="tab" aria-selected="true" class="active">60일</button><button data-window="120" role="tab" aria-selected="false">120일</button></div></div>
   <div class="factor-card"><div class="factor-intro">비교 기준: <strong>KOSPI200 현물 일간 수익률</strong><br>금리는 국고채 3년물 수익률 <strong>전일 대비 변화(bp)</strong>를 사용해.</div>
     <div class="factor-header"><span>비교 팩터</span><span>상관계수 r</span><span>베타 β</span></div>
     <div id="factorRows" aria-live="polite"></div>
     <div id="factorStatus" class="factor-status">데이터 준비 중</div>
     <div class="factor-note">β는 <strong>KOSPI200 변동률을 결과변수</strong>로 둔 단순 회귀계수야. 금리는 1bp 움직일 때 KOSPI200 변화(%p), 나머지는 팩터가 1% 움직일 때 KOSPI200 변화(%)를 뜻해. 실제 데이터가 연결되기 전 수치는 전부 모의 값이야.</div>
   </div>
   <div class="chart-card"><div class="chart-head"><div><div class="mini-heading">PRICE TREND</div><h3>가격 추이</h3></div><div class="segmented" role="tablist" aria-label="추이 종목"><button class="active" data-series="spot" role="tab" aria-selected="true">현물</button><button data-series="future" role="tab" aria-selected="false">선물</button></div></div>
    <div class="chart-container"><svg id="priceChart" viewBox="0 0 360 150" role="img" aria-label="선택한 가격 시계열 그래프" preserveAspectRatio="none"><text x="180" y="80" fill="#8597AD" text-anchor="middle">데이터 준비 중</text></svg></div><div class="chart-axis"><span id="chartStart">—</span><span id="chartEnd">—</span></div></div>
   <p class="footnote">상관계수와 베타는 관측된 통계량이며 미래 수익을 예측하거나 매수·매도 신호를 의미하지 않습니다. 1초 값은 비동기 체결과 미시구조 잡음에 민감합니다.</p>
  </section>
  <section id="view-statistics" class="view" aria-label="통계 상세">
   <div class="section-heading"><div><div class="mini-heading">MODEL DIAGNOSTICS</div><h2>통계 상세</h2></div></div>
   <div class="insight-card"><div class="model-label">1초 수익률 · 최대 300쌍</div><div class="insight-grid"><div><span>상관계수</span><strong id="detail1sR">—</strong></div><div><span>베타</span><strong id="detail1sB">—</strong></div></div><div class="under-info" id="detail1sStatus">데이터 대기</div></div>
   <div class="insight-card"><div class="model-label">1분 수익률 · 최대 60쌍</div><div class="insight-grid"><div><span>상관계수</span><strong id="detail1mR">—</strong></div><div><span>베타</span><strong id="detail1mB">—</strong></div></div><div class="under-info" id="detail1mStatus">데이터 대기</div></div>
   <div class="explanation"><h3>계산 정의</h3><p><strong>r</strong> = Corr(현물 수익률, 선물 수익률)</p><p><strong>β</strong> = Cov(선물 수익률, 현물 수익률) ÷ Var(현물 수익률)</p><p>동일한 시간 구간의 종가 수익률만 비교해. 가격이 아닌 <strong>수익률의 공분산</strong>으로 계산하며, 유효 표본이 부족하거나 변동성이 거의 없으면 값을 표시하지 않아.</p></div>
   <div class="explanation"><h3>4팩터 비교 기준</h3><p>지수선물은 KOSPI200 최근월물의 일간 수익률, 금리는 국고채 3년물 수익률의 일간 bp 변화, 원/달러는 USD/KRW의 일간 수익률, 유가는 WTI 근월물 연속 시계열의 일간 수익률을 사용해.</p><p>WTI는 국내 증시 시각에 아직 알 수 없었던 같은 날짜 미국 종가를 사용하면 미래 정보를 섞는 오류가 발생해. 실제 분석에서는 국내 장 시작 전 확인 가능한 마지막 미국 장 마감 값을 사용하고, 만기 교체로 인한 가격 점프도 보정해야 해.</p><p>금리의 장중 1초 데이터는 기본값으로 가정하지 않아. 네 팩터를 동시에 비교할 때는 20·60·120거래일 일간 데이터가 기본이야.</p></div>
   <div class="explanation"><h3>해석할 때 주의</h3><p>같은 기초자산을 추종하는 현물지수와 지수선물은 높은 상관계수가 자연스러워. 상관계수 상승 자체가 강세 신호는 아니야. 옵션 가격은 변동성·감마·세타 등 비선형 요인이 있어 이 지표에 포함하지 않아.</p></div>
  </section>
  <section id="view-settings" class="view" aria-label="설정">
   <div class="section-heading"><div><div class="mini-heading">PREFERENCES</div><h2>연결 및 설정</h2></div></div>
   <div class="settings-card"><div class="settings-title">데이터 소스</div><div class="mode-picker"><button id="modeDemo" class="active">데모 보기<span>모의 데이터</span></button><button id="modeLive">실시간 연결<span>KIS 수집 서버</span></button></div><p class="settings-help">데모 수치는 실제 거래소 데이터가 아니야. 실시간 연결에는 기존 KIS 서버와 인증 토큰이 필요해.</p></div>
   <div class="settings-card"><div class="settings-title">서버 인증</div><label for="token">MONITOR_TOKEN</label><input id="token" type="password" placeholder="서버 인증 토큰" spellcheck="false" autocomplete="off" autocapitalize="off"><div class="settings-actions"><button id="connect" class="primary-button">서버 연결</button><button id="disconnect" class="secondary-button">연결 해제</button></div><p id="connectionMessage" class="settings-help">토큰은 현재 앱 메모리에만 보관하고 저장하지 않아. KIS App Key·Secret은 여기에 입력하지 마.</p></div>
   <div class="settings-card"><div class="settings-title">기록 내보내기</div><p class="settings-help">서버의 지정 날짜 1초 기록을 CSV로 내보내. 실시간 연결 중에만 사용 가능해.</p><div class="settings-actions"><input id="exportDay" aria-label="내보낼 날짜" type="date"><button id="export" class="secondary-button">CSV 저장</button></div></div>
   <div class="settings-card"><div class="settings-title">홈 화면에 설치</div><p class="settings-help">실제 HTTPS 주소에서 Safari로 열고 공유 메뉴 → <strong>홈 화면에 추가</strong>를 선택하면 앱처럼 사용할 수 있어. 앱은 조회 화면만 담당하고 시세 수집은 서버에서 계속 실행돼.</p></div>
   <div class="version-line">K200 Pulse v0.2 · Read-only · No orders</div>
  </section>
 </main>
 <nav class="bottom-nav" aria-label="주요 메뉴"><button data-view="dashboard" class="active" aria-current="page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/></svg><span>대시보드</span></button><button data-view="statistics"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 17l5-6 4 3 5-9 4 3"/><path d="M3 21h18"/></svg><span>통계</span></button><button data-view="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M4 12a8 8 0 0 1 16 0 8 8 0 0 1-16 0"/></svg><span>설정</span></button></nav>
</div>
<script>
/* K200 Pulse mobile PWA. Demo is explicitly simulated. No trading functions. */
'use strict';
const $ = (id) => document.getElementById(id);
const state = {mode:'demo',token:'',connected:false,selectedInterval:'1s',selectedSeries:'spot',values:null,previous:null,stats:{},chart:[],lastPoll:0,requestBusy:false,demo:null,refreshTimer:null,historyTimer:null,factorWindow:60,factorData:null,factorSource:'waiting'};
const fmt = (v,d=2) => Number.isFinite(Number(v))&&v!==null&&v!=='' ? Number(v).toLocaleString('ko-KR',{minimumFractionDigits:d,maximumFractionDigits:d}) : '—';
const isNum = v => typeof v==='number' && Number.isFinite(v);
const fmtTime = (t) => { if(!t)return '—'; const date = new Date(t);return Number.isNaN(date.getTime())?'—': date.toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})};
function showView(name){
  for(const v of document.querySelectorAll('.view')) v.classList.toggle('active',v.id==='view-'+name);
  for(const b of document.querySelectorAll('.bottom-nav button')){const active=b.dataset.view===name;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
  window.scrollTo({top:0,behavior:'auto'});
}
function setBadge(mode,label,detail){
  $('sourceLabel').textContent=label;$('subStatus').textContent=detail;
  $('liveDot').className='status-dot '+(mode==='ok'?'ok':mode==='err'?'err':'');
}
function setMessage(msg){ $('connectionMessage').textContent=msg; }
function changeMode(mode){
 state.mode=mode; state.connected=false; state.token='';$('token').value='';
 $('modeDemo').classList.toggle('active',mode==='demo');$('modeLive').classList.toggle('active',mode==='live');
 if(mode==='demo'){
   state.demo=createDemo(); state.chart=state.demo.second.slice(-90).map((x,i)=>({ts:Date.now()-((89-i)*1000),spot:x.spot,future:x.future}));
   setBadge('','모의 데이터','시뮬레이션');state.factorData=makeDemoFactors();state.factorSource='demo';renderFactors();tickDemo();setMessage('데모 모드입니다. 모든 가격과 통계는 임의 생성된 값입니다.');
 }else{
   state.values=null;state.previous=null;state.stats={};state.chart=[];state.factorData=null;state.factorSource='waiting';renderFactors();
   setBadge('err','실시간 연결','인증 필요');setMessage('서버에서 설정한 MONITOR_TOKEN만 입력해. 한국투자증권 App Key/Secret은 서버에만 있어야 해.');
   $('timestamp').textContent='—'; render();
 }
}
// Box-Muller: test-only synthetic correlated price movements; never show as real quotes.
function normal(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function simulatePath(count,startSpot,startFuture,vol){
 let spot=startSpot,future=startFuture;const out=[];
 for(let i=0;i<count;i++){
  const s=normal()*vol, f=1.07*s+normal()*vol*.25;
  spot*=1+s;future*=1+f;
  out.push({spot,future});
 }return out;
}
function calcStats(path,n){
 if(path.length<n+1)return {r:null,beta_future_on_spot:null,valid_pairs:Math.max(0,path.length-1),status:'insufficient_data'};
 const xs=[],ys=[];for(let i=path.length-n;i<path.length;i++){const p=path[i-1],q=path[i];if(p&&q&&p.spot>0&&p.future>0){xs.push(q.spot/p.spot-1);ys.push(q.future/p.future-1)}}
 if(xs.length<20) return {r:null,beta_future_on_spot:null,valid_pairs:xs.length,status:'insufficient_data'};
 const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,mx=mean(xs),my=mean(ys);
 let vx=0,vy=0,cov=0;for(let i=0;i<xs.length;i++){const dx=xs[i]-mx,dy=ys[i]-my;vx+=dx*dx;vy+=dy*dy;cov+=dx*dy}
 if(vx<1e-18||vy<1e-18)return {r:null,beta_future_on_spot:null,valid_pairs:xs.length,status:'zero_variance'};
 return {r:cov/Math.sqrt(vx*vy),beta_future_on_spot:cov/vx,valid_pairs:xs.length,status:'ready'};
}

const FACTORS = [
 {key:'future',label:'지수선물',desc:'KOSPI200 최근월물 · 일간 수익률',unit:'%'},
 {key:'rate',label:'금리',desc:'국고채 3년물 · 금리 변화(bp)',unit:'bp'},
 {key:'fx',label:'원/달러',desc:'USD/KRW · 일간 수익률',unit:'%'},
 {key:'oil',label:'유가',desc:'WTI 연속선물 · 일간 수익률',unit:'%'}
];
// Daily correlation: factor is X and KOSPI200 return in percentage points is Y.
// Rate X is bp change; other X values are percentage returns.
function factorRegression(rows,key,window){
 const selected=rows.slice(-window),xs=[],ys=[];
 for(const v of selected){
   const x=v[key],y=v.spot;
   if(isNum(x)&&isNum(y)){xs.push(x);ys.push(y)}
 }
 if(xs.length<Math.max(15,Math.ceil(window*.8)))return {r:null,beta:null,n:xs.length,status:'insufficient_data'};
 const mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;
 let xx=0,yy=0,xy=0;
 for(let i=0;i<xs.length;i++){const dx=xs[i]-mx,dy=ys[i]-my;xx+=dx*dx;yy+=dy*dy;xy+=dx*dy}
 if(xx<=1e-14||yy<=1e-14)return {r:null,beta:null,n:xs.length,status:'zero_variance'};
 return {r:xy/Math.sqrt(xx*yy),beta:xy/xx,n:xs.length,status:'ready'};
}
function makeDemoFactors(){
 // Synthetic, not market data. Spot and factors in percent except rate in bp.
 const out=[];
 for(let i=0;i<155;i++){
  const spot=normal()*.7;
  out.push({
   spot,
   future:1.02*spot+normal()*.16,
   rate:-1.9*spot+normal()*2.7,
   fx:-.45*spot+normal()*.60,
   oil:.28*spot+normal()*1.35
  });
 }
 return out;
}
function renderFactors(){
 const wrap=$('factorRows');if(!wrap)return;
 wrap.replaceChildren();
 const w=state.factorWindow;
 const source=state.factorSource;
 const raw=state.factorData;
 for(const f of FACTORS){
  let result=null;
  if(source==='demo' && Array.isArray(raw))result=factorRegression(raw,f.key,w);
  if(source==='live' && raw && raw.factors && raw.factors[f.key]) result=raw.factors[f.key];
  const row=document.createElement('div');row.className='factor-row';
  const label=document.createElement('div');label.className='factor-label';label.textContent=f.label;
  const small=document.createElement('small');small.textContent=f.desc;label.appendChild(small);
  const r=document.createElement('div'),b=document.createElement('div');
  const rv=result?.r,bv=result?.beta;
  r.className='factor-stat '+(isNum(rv)?(rv<0?'neg':'pos'):'none');r.textContent=isNum(rv)?(rv>=0?'+':'')+fmt(rv,3):'—';
  b.className='factor-stat beta '+(isNum(bv)?(bv<0?'neg':'pos'):'none');b.textContent=isNum(bv)?(bv>=0?'+':'')+fmt(bv,3):'—';
  row.append(label,r,b);wrap.appendChild(row);
 }
 const lbl=$('factorStatus');
 lbl.textContent=source==='demo' ? `모의 데이터 · 최근 ${w}거래일 · 실측치 아님` : source==='live' ? `실제 서버 계산값 · 최근 ${w}거래일 · 업데이트 ${raw?.asof||'확인 필요'}` : '팩터 데이터 없음 · 서버 /v1/factors 미연결';
}
async function loadFactors(){
 if(state.mode!=='live'||!state.connected)return;
 const w=state.factorWindow;
 try{
  const data=await requestJSON('/v1/factors?window='+w);
  if(state.mode!=='live'||w!==state.factorWindow)return;
  if(!data||!data.factors)throw Error('factor payload missing');
  state.factorData=data;state.factorSource='live';renderFactors();
 }catch(_){state.factorData=null;state.factorSource='waiting';renderFactors()}
}
function createDemo(){
 const minutes=simulatePath(82,398.5,399.1,.0012);
 const base=minutes[minutes.length-1]; const second=simulatePath(325,base.spot,base.future,.00016);
 return {minute:minutes,second,step:0,lastMinute:Date.now()};
}
function tickDemo(){
 if(state.mode!=='demo')return;
 const d=state.demo;
 const prev=d.second[d.second.length-1];const z=normal()*.00013;
 const next={spot:prev.spot*(1+z),future:prev.future*(1+1.06*z+normal()*.000055)};
 d.second.push(next);if(d.second.length>360)d.second.shift();
 if(Date.now()-d.lastMinute>60000){d.minute.push(next);if(d.minute.length>100)d.minute.shift();d.lastMinute=Date.now()}
 state.previous=state.values;
 state.values={spot:next.spot,future:next.future,call:Math.max(.01,3.24+(next.spot-398.5)*.08),put:Math.max(.01,2.88-(next.spot-398.5)*.07),ts:Date.now()/1000};
 state.stats={'1s':calcStats(d.second,300),'1m':calcStats(d.minute,60)};
 state.chart=d.second.slice(-90).map((x,i)=>({ts:Date.now()-((89-i)*1000),spot:x.spot,future:x.future}));
 $('timestamp').textContent=fmtTime(Date.now());render();
}
function updateNum(id,v){ $(id).textContent=fmt(v); }
function renderMove(id,key){
 const el=$(id),v=state.values&&state.values[key],prior=state.previous&&state.previous[key];
 if(!isNum(v)||!isNum(prior)){el.textContent='업데이트 전';el.className='sub-value muted';return}
 const diff=v-prior,pct=prior?diff/prior*100:0;
 el.textContent=`이전 갱신 대비 ${diff>=0?'+':''}${fmt(diff,3)} (${pct>=0?'+':''}${fmt(pct,3)}%)`;
 el.className='sub-value '+(diff>0?'up':diff<0?'down':'muted');
}
function explainStatus(s){
 const status=s&&s.status;
 return ({ready:'계산 완료',insufficient_data:'표본 수 부족',zero_variance:'변동성 부족',data_stale:'데이터 지연',market_closed_historical:'장 종료 · 과거 통계'}[status]||'데이터 확인 중');
}
function render(){
 const v=state.values||{};
 ['spot','future','call','put'].forEach(k=>updateNum(k+'Value',v[k]));
 renderMove('spotMove','spot');renderMove('futureMove','future');
 if(isNum(v.spot)&&isNum(v.future)){
    const b=v.future-v.spot; $('basisValue').textContent=(b>=0?'+':'')+fmt(b,3)+' pt';
 }else $('basisValue').textContent='—';
 const s=state.stats[state.selectedInterval]||{};
 $('corrValue').textContent=isNum(s.r)?fmt(s.r,3):'—';
 $('betaValue').textContent=isNum(s.beta_future_on_spot)?fmt(s.beta_future_on_spot,3):'—';
 $('statStatus').textContent=explainStatus(s);
 $('statDot').className='stat-dot '+(s.status==='ready'?'ok':s.status==='data_stale'?'err':'');
 $('validPairs').textContent='유효 표본 '+(s.valid_pairs??'—')+'쌍';
 for(const interval of ['1s','1m']){
    const x=state.stats[interval]||{};
    $(interval==='1s'?'detail1sR':'detail1mR').textContent=isNum(x.r)?fmt(x.r,4):'—';
    $(interval==='1s'?'detail1sB':'detail1mB').textContent=isNum(x.beta_future_on_spot)?fmt(x.beta_future_on_spot,4):'—';
    $(interval==='1s'?'detail1sStatus':'detail1mStatus').textContent=explainStatus(x)+' · 유효 수익률 쌍 '+(x.valid_pairs??'—');
 }
 drawChart();
}
function drawChart(){
 const pts=state.chart.filter(p=>isNum(p[state.selectedSeries]));
 const svg=$('priceChart');
 while(svg.firstChild)svg.removeChild(svg.firstChild);
 const ns='http://www.w3.org/2000/svg';
 const make=(tag,attrs={})=>{const el=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el};
 if(pts.length<2){let t=make('text',{x:180,y:80,fill:'#8299ab','text-anchor':'middle','font-size':'13'});t.textContent='기록 데이터가 없습니다';svg.appendChild(t);$('chartStart').textContent='—';$('chartEnd').textContent='—';return}
 const arr=pts.map(p=>p[state.selectedSeries]);let low=Math.min(...arr),high=Math.max(...arr);let pad=(high-low)*.18||.1;low-=pad;high+=pad;
 for(let i=0;i<4;i++){const y=12+i*39;svg.appendChild(make('line',{x1:0,y1:y,x2:360,y2:y,stroke:'#263a4c','stroke-width':'0.8','stroke-dasharray':'3 6'}))}
 const path=arr.map((v,i)=>`${i?'L':'M'}${(i/(arr.length-1)*360).toFixed(2)},${(140-(v-low)/(high-low)*130).toFixed(2)}`).join(' ');
 const color=state.selectedSeries==='spot'?'#69dfba':'#86bbff';
 svg.appendChild(make('path',{d:path,fill:'none',stroke:color,'stroke-width':'2.3','stroke-linecap':'round','stroke-linejoin':'round'}));
 const last=arr[arr.length-1],y=140-(last-low)/(high-low)*130;
 svg.appendChild(make('circle',{cx:360,cy:y,r:3.5,fill:color,stroke:'#111f2d','stroke-width':2}));
 $('chartStart').textContent=fmtTime(pts[0].ts* (pts[0].ts<1e11?1000:1));
 $('chartEnd').textContent=fmtTime(pts[pts.length-1].ts* (pts[pts.length-1].ts<1e11?1000:1));
}
async function requestJSON(url){
 const r=await fetch(url,{headers:{Authorization:'Bearer '+state.token},cache:'no-store'});
 if(!r.ok)throw Error(r.status===401?'인증 실패: MONITOR_TOKEN 확인':`서버 오류 HTTP ${r.status}`);
 return r.json();
}
async function pollLive(){
 if(state.mode!=='live'||!state.connected||state.requestBusy)return;
 state.requestBusy=true;
 try{
   const body=await requestJSON('/v1/state');
   if(state.mode!=='live')return;
   const market=body.market||{},latest=market.latest||{};
   state.previous=state.values;
   state.values={spot:latest.spot??null,future:latest.future??null,call:latest.call??null,put:latest.put??null,ts:latest.ts};
   state.stats={'1s':body.corr_beta_1s||{},'1m':body.corr_beta_1m||{}};
   let age=market.status?.sample_age_sec,feed=market.status?.feed||'unknown';
   let valid=market.session_now&&feed==='live'&&age!==undefined&&age<=6&&state.values.spot!=null&&state.values.future!=null;
   const label=market.session_now ? (valid?'실시간 수집':'지연 또는 연결 대기'):'장 종료 · 과거 기록';
   setBadge(valid?'ok':market.session_now?'err':'','KIS 실시간',label);
   $('timestamp').textContent=latest.ts?fmtTime(latest.ts*1000):'기록 없음';
   state.lastPoll=Date.now();render();
 }catch(err){setBadge('err','KIS 연결 오류','데이터 조회 실패');setMessage(String(err.message));}
 finally{state.requestBusy=false}
}
async function refreshHistory(){
 if(state.mode!=='live'||!state.connected)return;
 try{
   const r=await requestJSON('/v1/history?interval=1m&limit=120');
   if(state.mode==='live') {state.chart=r.points||[];drawChart()}
 }catch(_e){} // Keep state error visible from main polling endpoint.
}
async function connect(){
 const value=$('token').value.trim();
 if(state.mode!=='live'){changeMode('live');$('token').value=value;}
 if(!value){setMessage('서버 인증 토큰을 입력해.');return}
 state.token=value; setMessage('연결 확인 중…');
 try{
   await requestJSON('/v1/state');state.connected=true;setMessage('연결 성공. 인증 토큰은 메모리에만 저장됩니다.');await pollLive();await refreshHistory();await loadFactors();showView('dashboard');
 }catch(err){state.connected=false;state.token='';setBadge('err','실시간 연결','인증 실패');setMessage(String(err.message))}
}
function disconnect(){state.connected=false;state.token='';$('token').value='';state.values=null;state.stats={};state.chart=[];state.previous=null;setBadge('err','실시간 연결','연결 해제');$('timestamp').textContent='—';setMessage('실시간 연결이 해제되었습니다.');render()}
async function exportCSV(){
 if(state.mode!=='live'||!state.connected){setMessage('CSV 내보내기는 실시간 서버 연결 중에 사용할 수 있어.');return}
 const day=$('exportDay').value;if(!day){setMessage('내보낼 날짜를 선택해.');return}
 try{
  const r=await fetch('/v1/export.csv?day='+encodeURIComponent(day),{headers:{Authorization:'Bearer '+state.token},cache:'no-store'});
  if(!r.ok)throw Error('HTTP '+r.status);
  const blob=await r.blob(),href=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=href;a.download='kospi200-'+day+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),3000);
  setMessage(day+' CSV 내보내기를 요청했습니다.');
 }catch(err){setMessage('내보내기 실패: '+err.message)}
}
function initialize(){
 document.querySelectorAll('.bottom-nav button').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
 $('headSettings').addEventListener('click',()=>showView('settings'));
 document.querySelectorAll('[data-interval]').forEach(b=>b.addEventListener('click',()=>{
    state.selectedInterval=b.dataset.interval;
    document.querySelectorAll('[data-interval]').forEach(x=>{const yes=x===b;x.classList.toggle('active',yes);x.setAttribute('aria-selected',yes?'true':'false')});render();
 }));
 document.querySelectorAll('[data-series]').forEach(b=>b.addEventListener('click',()=>{
    state.selectedSeries=b.dataset.series;
    document.querySelectorAll('[data-series]').forEach(x=>{const yes=x===b;x.classList.toggle('active',yes);x.setAttribute('aria-selected',yes?'true':'false')});drawChart();
 }));
 document.querySelectorAll('[data-window]').forEach(b=>b.addEventListener('click',()=>{
   state.factorWindow=Number(b.dataset.window);
   document.querySelectorAll('[data-window]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-selected',on?'true':'false')});
   if(state.mode==='live'){state.factorData=null;state.factorSource='waiting';renderFactors();loadFactors()}
   else renderFactors();
 }));
 $('modeDemo').addEventListener('click',()=>changeMode('demo'));
 $('modeLive').addEventListener('click',()=>changeMode('live'));
 $('connect').addEventListener('click',connect);
 $('disconnect').addEventListener('click',disconnect);
 $('export').addEventListener('click',exportCSV);
 $('exportDay').value=new Date(Date.now()+9*3600*1000).toISOString().slice(0,10);
 changeMode('demo');state.refreshTimer=setInterval(()=>{if(state.mode==='demo')tickDemo();else if(state.connected)pollLive()},1000);
 state.historyTimer=setInterval(()=>{refreshHistory();loadFactors()},30000);
 // Standalone GitHub Pages demo: no service worker required.
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initialize); else initialize();

</script>
</body></html>

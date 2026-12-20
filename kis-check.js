(() => {
  const el = id => document.getElementById(id);
  const token = el('kisToken'), status = el('kisResult'), button = el('kisCheck');
  const messages = {
    denied:'K200_TOKEN을 확인하세요.', setup:'Worker의 Secret 세 개를 확인하세요.',
    auth:'한투 인증 요청 실패 · 실전 키와 서버 접속 여부를 확인하세요.',
    auth_wait:'인증 재시도 대기 중입니다. 1분 후 다시 시도하세요.',
    quote:'한투 지수 조회 실패 · 중계 서버와 한투 간 통신을 확인하세요.',
    quote_wait:'5초 후 다시 시도하세요.', format:'한투 지수 응답 형식을 확인하세요.'
  };
  el('kisGenerate').onclick = async () => {
    if (token.value) { status.textContent='새로 만들려면 기존 토큰 입력란을 먼저 비우세요.'; return; }
    token.value=Array.from(crypto.getRandomValues(new Uint8Array(32)),
      b=>b.toString(16).padStart(2,'0')).join('');
    try {
      await navigator.clipboard.writeText(token.value);
      status.textContent='복사 완료 · 비밀번호 관리자에 저장한 뒤 Worker의 K200_TOKEN에 붙여넣으세요.';
    } catch {
      token.focus(); token.select();
      status.textContent='복사 권한이 없습니다. 비밀번호 관리자로 소문자 16진수 64자 토큰을 만들어 사용하세요.';
      token.value='';
    }
  };
  button.onclick = async () => {
    const host=el('gateway').value.trim().replace(/\/+$/,'');
    if (!/^https:\/\/fia-kis\.[a-z0-9-]+\.workers\.dev$/.test(host)) {
      status.textContent='중계 API 기본 주소에 https://fia-kis.내계정.workers.dev 형식으로 입력하세요.'; return;
    }
    if (!/^[a-f0-9]{64}$/.test(token.value)) { status.textContent='K200_TOKEN 64자를 입력하세요. 한투 키는 입력하지 마세요.'; return; }
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),12000);
    button.disabled=true;
    status.textContent='한투 코스피 지수를 조회하고 있습니다…';
    try {
      const res=await fetch(host+'/api/v1/dashboard',{headers:{Authorization:'Bearer '+token.value},
        credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal});
      const data=await res.json();
      if(!res.ok && data?.error==='auth'){
        const reasons={
          broker:'한투 인증 거절',http:'인증 서버 HTTP 오류',format:'인증 응답 형식 오류',
          timeout:'인증 요청 시간 초과',network:'인증 서버 통신 실패'
        };
        const code=typeof data.code==='string' && /^EGW[0-9]{5}$/.test(data.code)?data.code:'';
        const http=Number.isInteger(data.http) && data.http>=100 && data.http<=599?'HTTP '+data.http:'';
        const label=typeof data.reason==='string' && Object.hasOwn(reasons,data.reason)?reasons[data.reason]:messages.auth;
        status.textContent=[label,http,code].filter(Boolean).join(' · ');
        return;
      }
      if(!res.ok){status.textContent=Object.hasOwn(messages,data.error)?messages[data.error]:'중계 오류 HTTP '+res.status;return;}
      const q=data.quotes?.kospi;
      if(data.dataMode!=='kis-snapshot'||q?.source!=='KIS'||!Number.isFinite(q.value)||q.value<=0||
         !Number.isFinite(q.pct)||!Number.isFinite(Date.parse(data.updated))) throw Error();
      const time=new Date(data.updated).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'});
      status.textContent='한투 조회 성공 · KOSPI '+q.value.toFixed(2)+' ('+(q.pct>0?'+':'')+q.pct.toFixed(2)+'%) · 서버 수신 '+time+' KST · 거래소 시각 미확인';
    } catch {status.textContent='조회 실패 · Worker 주소, 배포 상태, 접속 허용 출처와 네트워크를 확인하세요.';}
    finally {clearTimeout(timer);button.disabled=false;}
  };
  window.addEventListener('pagehide',()=>{token.value='';});
})();

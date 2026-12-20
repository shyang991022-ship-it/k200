'use strict';
(()=>{
  const $=id=>document.getElementById(id), C=FiaSectorContract;
  let data=null, selected=null, importId=0, marketId=0;
  const fmt=v=>v===null?'—':(v>0?'+':'')+(100*v).toFixed(2)+'%';
  const pp=v=>v===null?'—':(v>0?'+':'')+(100*v).toFixed(2)+'%p';
  const ratio=v=>(100*v).toFixed(1)+'%';
  const cls=v=>v>0?'up':v<0?'down':'flat';
  const money=v=>{
    const n=Number(v), a=Math.abs(n);
    const [div,unit]=a>=1e12?[1e12,'조']:a>=1e8?[1e8,'억']:a>=1e4?[1e4,'만']:[1,'원'];
    return (n>0?'+':n<0?'-':'')+(a/div).toLocaleString('ko-KR',{maximumFractionDigits:2})+unit;
  };
  const set=(id,value,style)=>{const el=$(id);el.textContent=value;if(style!==undefined)el.className=style;};
  const stamp=v=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(v))+' KST';
  const option=(value,label)=>{const e=document.createElement('option');e.value=String(value);e.textContent=label;return e;};
  const cell=(value,style)=>{const el=document.createElement('td');el.textContent=value;if(style)el.className=style;return el;};
  const contextName={bullish:'상승장',sideways:'횡보장',bearish:'하락장'};
  const contextStatus={unapproved_candidate:'연구용 미승인',registered:'등록된 시장 판정',not_requested:'미요청',unavailable:'판정 없음',no_matching_cutoff:'동일 시점 판정 없음',unmatched:'연계 없음'};
  function renderDetail(r){
    set('detailName',r.sector_id);set('detailRank','상대강도 '+r.relative_strength_rank+'위');
    set('detailRs',fmt(r.relative_strength),cls(r.relative_strength));
    set('detailGap',pp(r.leader_laggard_gap),cls(r.leader_laggard_gap));
    set('detailCount',ratio(r.positive_count_ratio));set('detailCap',ratio(r.positive_float_cap_ratio));
    set('detailForeign',money(r.foreign_net_buy_krw),cls(Number(r.foreign_net_buy_krw)));
    set('detailForeignRaw',r.foreign_net_buy_krw+'원 · '+r.foreign_rank+'위');
    set('detailInstitution',money(r.institution_net_buy_krw),cls(Number(r.institution_net_buy_krw)));
    set('detailInstitutionRaw',r.institution_net_buy_krw+'원 · '+r.institution_rank+'위');
    const box=$('changes');box.replaceChildren();
    for(const h of C.H){
      const c=r.changes[String(h)],wrap=document.createElement('div'),label=document.createElement('span'),v=document.createElement('b');
      wrap.className='metric';label.textContent=h+'거래일 전 대비';v.textContent=pp(c?.change??null);v.className=cls(c?.change??null);wrap.append(label,v);
      if(c){const note=document.createElement('small');note.textContent=c.composition_changed===true?'구성/가중치 변경':c.composition_changed===false?'동일 구성/가중치':'구성 미확인';wrap.append(note);}
      box.append(wrap);
    }
  }
  function updateHorizons(){
    const day=$('day').value, old=Number($('horizon').value), hs=[...new Set(data.rows.filter(r=>r.end===day).map(r=>r.horizon))].sort((a,b)=>a-b);
    $('horizon').replaceChildren(...hs.map(h=>option(h,h+'거래일')));
    $('horizon').value=String(hs.includes(old)?old:hs.includes(20)?20:hs[0]);
    render();
  }
  function render(){
    if(!data)return;
    const lag=Number($('lag').value);
    const rows=C.select(data,$('day').value,Number($('horizon').value),$('sort').value,lag);
    if(!rows.length){$('workspace').hidden=true;return;}
    if(!rows.some(r=>r.sector_id===selected))selected=rows[0].sector_id;
    const rs=rows.find(r=>r.relative_strength_rank===1),foreign=rows.find(r=>r.foreign_rank===1),inst=rows.find(r=>r.institution_rank===1);
    set('scopeText',data.classification_system+' / '+data.classification_level+' · '+rows[0].end);
    set('decisionLabel',stamp(rows[0].decision_at));
    const link=data.regime_links.find(l=>FiaContract.time(l.sector_decision_at)===FiaContract.time(rows[0].decision_at));
    const context=link?.regime?contextName[link.regime]:'미확인';
    set('contextLabel','KOSPI 시장 환경: '+context+' · '+(contextStatus[link?.status]||'미확인')+(link?.market_decision_at?' · 시장 기준 '+stamp(link.market_decision_at):''));
    set('leader',rs.sector_id);set('leaderValue',fmt(rs.relative_strength),cls(rs.relative_strength));
    set('positiveSectors',rows.filter(r=>r.relative_strength>0).length+' / '+rows.length);set('sectorCount','지수 대비 양의 상대강도');
    set('foreignLeader',foreign.sector_id);set('foreignValue',money(foreign.foreign_net_buy_krw),cls(Number(foreign.foreign_net_buy_krw)));
    set('institutionLeader',inst.sector_id);set('institutionValue',money(inst.institution_net_buy_krw),cls(Number(inst.institution_net_buy_krw)));
    set('changeHead','RS 변화 '+lag+'일');
    const body=$('rows');body.replaceChildren();
    for(const r of rows){
      const tr=document.createElement('tr'),name=document.createElement('td'),b=document.createElement('button');
      tr.className=r.sector_id===selected?'selected':'';b.type='button';b.textContent=r.relative_strength_rank+'. '+r.sector_id;
      b.setAttribute('aria-pressed',String(r.sector_id===selected));
      b.addEventListener('click',()=>{selected=r.sector_id;render();$('rows').querySelector('button[aria-pressed="true"]')?.focus();});
      name.append(b);tr.append(name,cell(fmt(r.relative_strength),cls(r.relative_strength)),cell(money(r.foreign_net_buy_krw),cls(Number(r.foreign_net_buy_krw))),cell(money(r.institution_net_buy_krw),cls(Number(r.institution_net_buy_krw))),cell(ratio(r.positive_float_cap_ratio)));
      const ch=r.changes[String(lag)]?.change??null;tr.append(cell(pp(ch),cls(ch)));body.append(tr);
    }
    renderDetail(rows.find(r=>r.sector_id===selected));$('workspace').hidden=false;
  }
  $('sectorFile').addEventListener('change',async()=>{
    const file=$('sectorFile').files[0],id=++importId;marketId++;data=null;selected=null;$('workspace').hidden=true;$('marketFile').disabled=true;$('marketFile').value='';set('marketStatus','아직 대조하지 않음','');
    if(!file){set('status','데이터 미연결','');return;}
    set('status','파일 검증 중…','');
    try{
      if(file.size>C.MAX_BYTES)throw Error('32MB 이하 파일을 선택하세요.');
      const value=await C.unpack(await file.text());if(id!==importId)return;
      data=value;
      const days=[...new Set(data.rows.map(r=>r.end))].sort().reverse();
      $('day').replaceChildren(...days.map(d=>option(d,d)));$('day').value=days[0];
      $('marketFile').disabled=false;set('status','SHA-256 및 사용자 데이터 검증 완료 · '+data.rows.length.toLocaleString('ko-KR')+'행 · 연구 기준 '+stamp(data.as_of),'');
      updateHorizons();
    }catch(e){if(id===importId)set('status','파일을 불러오지 못했습니다: '+e.message,'error');}
  });
  $('marketFile').addEventListener('change',async()=>{
    const file=$('marketFile').files[0],id=++marketId;if(!data||!file){set('marketStatus','아직 대조하지 않음','');return;}
    try{
      if(file.size>50*1024*1024)throw Error('시장 패키지 50MB 제한');
      const hash=await C.digest(await file.arrayBuffer());if(id!==marketId)return;
      if(hash!==data.market_sha256)throw Error('시장 패키지 해시 불일치');
      set('marketStatus','시장 패키지 원본 SHA-256 일치','');
    }catch(e){if(id===marketId)set('marketStatus','시장 연결 미확인: '+e.message,'error');}
  });
  $('day').addEventListener('change',updateHorizons);
  for(const id of ['horizon','sort','lag'])$(id).addEventListener('change',render);
})();

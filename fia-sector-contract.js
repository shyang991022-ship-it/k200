'use strict';
(function(root,factory){
  const api=factory(typeof module==='object'&&module.exports?require('./fia-contract.js'):root.FiaContract);
  if(typeof module==='object'&&module.exports)module.exports=api;else root.FiaSectorContract=api;
})(globalThis,function(C){
  const H=[1,5,20,60,120], MAX_BYTES=32*1024*1024;
  const sha=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
  const text=s=>typeof s==='string'&&s.trim().length>0;
  const num=x=>typeof x==='number'&&Number.isFinite(x);
  const rate=x=>num(x)&&x>=0&&x<=1;
  const integer=x=>Number.isSafeInteger(x)&&x>0;
  const money=x=>typeof x==='string'&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(x)&&Number.isFinite(Number(x));
  const keys=(o,fields)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join('|')===[...fields].sort().join('|');
  const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&C.instant(s+'T00:00:00Z');
  const kst=s=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(s));
  const user=['schema_version','data_mode','sector_id','horizon','anchor','end','decision_at','classification_system','classification_level','weighting','composition_id','price_basis','formula_version','relative_strength','relative_strength_rank','foreign_net_buy_krw','foreign_rank','institution_net_buy_krw','institution_rank','positive_count_ratio','positive_float_cap_ratio','leader_laggard_gap','changes'];
  const envelope=['schema_version','data_mode','research_only','as_of','prediction_run_id','market_sha256','context_market','classification_system','classification_level','provenance','kind','regime_links','rows'];
  const linkFields=['sector_decision_at','context_market','source','market_decision_at','available_at','source_id','market_record_id','methodology_id','regime','status'];
  const changeFields=['sector_id','current','previous','change','rank','horizon','lag','weighting','composition_changed'];
  function validate(p){
    if(!keys(p,envelope)||p.schema_version!=='fia.sector.companion.v1'||p.kind!=='user'||p.data_mode!=='research'||p.research_only!==true||p.provenance!=='caller_attested'||p.context_market!=='KOSPI'||!sha(p.market_sha256)||!sha(p.prediction_run_id)||!C.instant(p.as_of)||!text(p.classification_system)||!text(p.classification_level)||!Array.isArray(p.rows)||!p.rows.length||!Array.isArray(p.regime_links))throw Error('섹터 사용자 데이터 형식 오류');
    const cutoff=C.time(p.as_of), groups=new Map(), decisions=new Map(), ids=new Set();
    for(const r of p.rows){
      if(!keys(r,user)||r.schema_version!=='fia.sector.output.v1'||r.data_mode!=='research'||r.weighting!=='free_float'||r.price_basis!=='adjusted_close'||r.formula_version!=='fia-s-rs-v1'||r.classification_system!==p.classification_system||r.classification_level!==p.classification_level||!sha(r.composition_id)||!text(r.sector_id)||!H.includes(r.horizon)||!date(r.anchor)||!date(r.end)||r.anchor>=r.end||!C.instant(r.decision_at)||C.time(r.decision_at)>cutoff||r.end>kst(r.decision_at)||!num(r.relative_strength)||r.relative_strength<=-1||!integer(r.relative_strength_rank)||!money(r.foreign_net_buy_krw)||!money(r.institution_net_buy_krw)||!integer(r.foreign_rank)||!integer(r.institution_rank)||!rate(r.positive_count_ratio)||!rate(r.positive_float_cap_ratio)||!(r.leader_laggard_gap===null||num(r.leader_laggard_gap))||!r.changes||typeof r.changes!=='object'||Array.isArray(r.changes))throw Error('섹터 행 검증 실패');
      const t=C.time(r.decision_at), g=r.end+'|'+r.horizon;
      if(decisions.has(r.end)&&decisions.get(r.end)!==t)throw Error('일자별 기준 시각 불일치');
      decisions.set(r.end,t);
      const id=JSON.stringify([r.end,r.horizon,r.sector_id]);
      if(ids.has(id))throw Error('중복 섹터 행');ids.add(id);
      if(!groups.has(g))groups.set(g,[]);groups.get(g).push(r);
      for(const [lag,c] of Object.entries(r.changes)){
        if(!H.map(String).includes(lag)||!keys(c,changeFields)||c.sector_id!==r.sector_id||c.horizon!==r.horizon||c.lag!==Number(lag)||c.weighting!=='free_float'||!num(c.current)||!num(c.previous)||!num(c.change)||!integer(c.rank)||!(c.composition_changed===null||typeof c.composition_changed==='boolean')||Math.abs(c.current-r.relative_strength)>1e-10||Math.abs(c.current-c.previous-c.change)>1e-10)throw Error('상대강도 변화율 검증 실패');
      }
    }
    for(const rows of groups.values()){
      for(const key of ['relative_strength_rank','foreign_rank','institution_rank']){
        const ranks=rows.map(r=>r[key]).sort((a,b)=>a-b);
        if(ranks.some((r,i)=>r!==i+1))throw Error('섹터 순위 범위 오류');
      }
      const ranked=[...rows].sort((a,b)=>a.relative_strength_rank-b.relative_strength_rank);
      if(ranked.some((r,i)=>i&&r.relative_strength>ranked[i-1].relative_strength))throw Error('상대강도 순위 불일치');
      if(rows.some(r=>r.anchor!==rows[0].anchor||r.composition_id!==rows[0].composition_id))throw Error('구성 스냅샷 불일치');
    }
    const required=new Set(decisions.values()), seen=new Set();
    for(const l of p.regime_links){
      if(!keys(l,linkFields)||l.context_market!=='KOSPI'||!['preview','registered'].includes(l.source)||!C.instant(l.sector_decision_at))throw Error('레짐 링크 오류');
      const sd=C.time(l.sector_decision_at);
      if(!required.has(sd)||seen.has(sd))throw Error('레짐 링크 중복/범위 오류');seen.add(sd);
      const present=['registered','unapproved_candidate'].includes(l.status);
      if(l.status==='unmatched'){
        if(['market_decision_at','available_at','source_id','market_record_id','methodology_id','regime'].some(k=>l[k]!==null))throw Error('미연계 레짐 값 오류');
      }else{
        if(!C.instant(l.market_decision_at)||!C.instant(l.available_at)||C.time(l.market_decision_at)>C.time(l.available_at)||C.time(l.available_at)>sd||kst(l.market_decision_at)!==kst(l.sector_decision_at)||!sha(l.market_record_id))throw Error('레짐 시간 정합성 오류');
        if(present){
          if(!['bullish','sideways','bearish'].includes(l.regime)||!text(l.methodology_id)||!sha(l.source_id)||(l.source==='preview')!==(l.status==='unapproved_candidate'))throw Error('레짐 상태 오류');
        }else if(!['unavailable','no_matching_cutoff','not_requested'].includes(l.status)||l.regime!==null)throw Error('미확인 레짐 값 오류');
      }
    }
    if(seen.size!==required.size)throw Error('레짐 링크 누락');
    return p;
  }
  async function digest(s){
    if(!globalThis.crypto?.subtle)throw Error('해시 검증에는 HTTPS 또는 localhost가 필요합니다.');
    const b=typeof s==='string'?new TextEncoder().encode(s):s;
    const hash=await crypto.subtle.digest('SHA-256',b);
    return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
  }
  async function unpack(raw){
    if(typeof raw!=='string'||new TextEncoder().encode(raw).length>MAX_BYTES)throw Error('파일 크기 오류');
    const t=JSON.parse(raw);
    if(!keys(t,['schema_version','data_mode','research_only','entry'])||t.schema_version!=='fia.sector.user.transport.v1'||t.data_mode!=='research'||t.research_only!==true||!keys(t.entry,['sha256','utf8'])||!sha(t.entry.sha256)||typeof t.entry.utf8!=='string'||await digest(t.entry.utf8)!==t.entry.sha256)throw Error('섹터 사용자 파일 SHA-256 오류');
    return validate(JSON.parse(t.entry.utf8));
  }
  function select(p,day,horizon,sort='relative_strength_rank',lag=5){
    const allowed=['relative_strength_rank','foreign_rank','institution_rank','positive_float_cap_ratio','positive_count_ratio','change'];
    if(!H.includes(horizon)||!H.includes(lag)||!allowed.includes(sort))throw Error('조회 조건 오류');
    const value=r=>sort==='change'?r.changes[String(lag)]?.change??null:r[sort];
    const descending=!sort.endsWith('_rank');
    return p.rows.filter(r=>r.end===day&&r.horizon===horizon).sort((a,b)=>{
      const x=value(a),y=value(b);
      if(x===null)return y===null?a.relative_strength_rank-b.relative_strength_rank:1;
      if(y===null)return -1;
      return (descending?y-x:x-y)||a.relative_strength_rank-b.relative_strength_rank;
    });
  }
  return {H,MAX_BYTES,validate,digest,unpack,select};
});

'use strict';
(function(root){
  const SCHEMA='fia.public.beta.v1', MAX_BYTES=16384;
  const keys='schema_version data_mode target_id horizon as_of decision_at direction probability absolute_grade relative_grade base_regime sub_regime persistence_grade volatility_strength'.split(' ').sort();
  const regimes={bullish:'상승장',sideways:'횡보장',bearish:'하락장',unknown:'미확인'};
  const grades={high:'상',medium:'중',low:'하',unknown:'미확인'};
  const relative={very_high:'VERY HIGH',high:'HIGH',medium:'MEDIUM',low:'LOW',very_low:'VERY LOW'};
  const strength={high:'강',low:'약'};
  const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const en=(v,o)=>v===null||typeof v==='string'&&has(o,v);
  const time=v=>{if(typeof v!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{6}\+00:00$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString()!==v.slice(0,23)+'Z')throw Error('시각 형식 오류');return v;};
  function validate(p, now=Date.now()){
    if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).sort().join(' ')!==keys.join(' ')||p.schema_version!==SCHEMA||p.data_mode!=='historical_research'||p.target_id!=='kospi'||p.horizon!==1)throw Error('공개 산출물 규격 오류');
    const cutoff=time(p.as_of),decision=time(p.decision_at);
    if(decision>cutoff||cutoff>new Date(now).toISOString().replace('Z','000+00:00'))throw Error('시각 순서 오류');
    if(![null,1,-1].includes(p.direction)||!(p.probability===null||typeof p.probability==='number'&&Number.isFinite(p.probability)&&p.probability>=0&&p.probability<=1)||!en(p.absolute_grade,grades)||!en(p.relative_grade,relative)||!en(p.base_regime,regimes)||!en(p.sub_regime,regimes)||!en(p.persistence_grade,grades)||!en(p.volatility_strength,strength))throw Error('공개 산출물 값 오류');
    return p;
  }
  function accept(previous, next){
    if(previous){
      const a=time(previous.as_of),b=time(next.as_of);
      if(b<a||time(next.decision_at)<time(previous.decision_at)||b===a&&keys.some(k=>previous[k]!==next[k]))throw Error('이전 또는 동일 컷오프 변경');
    }
    return next;
  }
  if(typeof module==='object'&&module.exports){module.exports={validate,accept};return;}
  const doc=root.document, $=id=>doc.getElementById('public-fia-'+id);
  if(!$('status'))return;
  const label=(o,k)=>has(o,k)?o[k]:'—';
  const stamp=v=>new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'short'}).format(new Date(v))+' KST';
  let last=null,busy=false;
  function render(p){
    $('values').hidden=false;
    $('decision').textContent=stamp(p.decision_at);
    $('cutoff').textContent=stamp(p.as_of);
    $('direction').textContent=p.direction===1?'상승':p.direction===-1?'하락':'판단 유보';
    $('probability').textContent=p.probability===null?'—':(p.probability*100).toFixed(1)+'%';
    $('grade').textContent=label(grades,p.absolute_grade);
    $('relative').textContent=label(relative,p.relative_grade);
    $('base').textContent=label(regimes,p.base_regime);
    $('sub').textContent=label(regimes,p.sub_regime);
    $('persistence').textContent=label(grades,p.persistence_grade);
    $('volatility').textContent=label(strength,p.volatility_strength);
  }
  async function refresh(){
    if(busy)return;
    busy=true;
    const c=new AbortController(),timer=root.setTimeout(()=>c.abort(),10000);
    try{
      const url=new URL('./fia-public-latest.json',root.location.href);
      const res=await root.fetch(url,{credentials:'omit',redirect:'error',signal:c.signal});
      if(!res.ok)throw Error('HTTP '+res.status);
      if(!/^application\/json(?:;|$)/i.test(res.headers.get('content-type')||''))throw Error('JSON 응답 필요');
      const reader=res.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
      let count=0,raw='';
      try{for(;;){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;if(count>MAX_BYTES){await reader.cancel();throw Error('크기 제한 초과');}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();}finally{reader.releaseLock();}
      last=accept(last,validate(JSON.parse(raw)));render(last);
      $('status').textContent='공개 연구 자료 · 확인 '+stamp(new Date().toISOString());
    }catch(e){$('status').textContent=last?'갱신 실패 · 마지막 정상 연구 자료 유지':'공개 연구 자료 미배포 또는 연결 불가';}
    finally{root.clearTimeout(timer);busy=false;}
  }
  refresh();
  root.setInterval(()=>{if(doc.visibilityState==='visible')refresh();},300000);
})(typeof window==='undefined'?globalThis:window);

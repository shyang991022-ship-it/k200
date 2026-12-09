'use strict';
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.FiaContract=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  // Python datetime exports up to microsecond precision; Date.parse truncates it.
  function time(v){
    const m=typeof v==='string'&&/^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)(?:\.(\d{1,6}))?(Z|[+-]\d\d:\d\d)$/.exec(v);
    if(!m)throw Error('Invalid timestamp');
    const local=Date.parse(m[1]+'Z');
    if(!Number.isFinite(local)||new Date(local).toISOString().slice(0,19)!==m[1])throw Error('Invalid calendar timestamp');
    const zone=m[3];let offset=0;
    if(zone!=='Z'){
      const h=Number(zone.slice(1,3)),min=Number(zone.slice(4,6));
      if(h>23||min>59)throw Error('Invalid offset');
      offset=(zone[0]==='-'?-1:1)*(60*h+min)*60000;
    }
    return BigInt(local-offset)*1000n+BigInt((m[2]||'').padEnd(6,'0')||'0');
  }
  const instant=v=>{try{time(v);return true;}catch(e){return false;}};
  const grades=['unknown','low','medium','high'];
  const contexts=['regular','monday','monday_extended','holiday_reopen'];
  const prob=v=>v===null||typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1;
  const hash=v=>typeof v==='string'&&/^[0-9a-f]{64}$/.test(v);
  const id=v=>typeof v==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(v);
  function validatePrediction(r){
    const l=r.legacy_probability,a=r.augmented_probability,e=r.effective_probability,q=r.relative_percentile,n=r.relative_reference_count;
    if(!contexts.includes(r.context)||!grades.includes(r.legacy_grade)||![l,a,e,q].every(prob)||!(n===null||Number.isSafeInteger(n)&&n>=0))throw Error('예측 문맥 또는 확률 범위 오류');
    const selected=a===null?l:a,source=a!==null?'augmented':l!==null?'legacy':'unavailable',grade=selected===null?'unknown':selected<.60?'low':selected<.75?'medium':'high';
    if(e!==selected||r.probability_source!==source||r.absolute_grade!==grade||(q!==null&&(n===null||n===0))||(selected===null&&(q!==null||n!==null))||(r.direction===null&&(selected!==null||r.legacy_grade!=='unknown')))throw Error('예측 확률·신뢰도·판단 유보 불일치');
    const decision=time(r.decision_at);
    const at=r.regime_asof;
    if(!(at===null||instant(at)&&time(at)===decision)||!(r.regime_audit_sha256===null||hash(r.regime_audit_sha256)))throw Error('정식 레짐 시각 또는 감사 ID 오류');
    if((r.regime_status==='evaluated'&&at===null)||(['not_requested','no_matching_cutoff'].includes(r.regime_status)&&at!==null))throw Error('정식 레짐 상태 불일치');
    if(r.research_regime_rule!=='prior_close_ma20_ma60_slope20_v1')throw Error('연구 레짐 규칙 불일치');
    const score=r.research_regime_score,anchor=r.research_regime_anchor,digest=r.research_regime_input_sha256;
    if(r.research_regime_candidate===null){
      if(score!==null||anchor!==null||digest!==null)throw Error('미산출 연구 레짐의 부가 값 오류');
    }else if(typeof score!=='number'||!Number.isFinite(score)||score< -1||score>1||!instant(anchor)||time(anchor)>=decision||!hash(digest)||(r.research_regime_candidate==='bullish'?score!==1:r.research_regime_candidate==='bearish'?score!==-1:Math.abs(score)>=1))throw Error('연구 레짐 점수 또는 앵커 오류');
    return r;
  }
  return {time,instant,validatePrediction,id};
});

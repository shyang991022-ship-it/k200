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
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const grade=Object.fromEntries(grades.map(x=>[x,true]));
  const risk={normal:true,caution:true,defensive:true,unknown:true};
  const source={legacy:true,augmented:true,unavailable:true};
  const validRegime=v=>v===null||['bullish','sideways','bearish'].includes(v);
  function validatePreview(d) {
    if (!d || d.schema_version !== 'fia.market_preview.export.v1' || d.data_mode !== 'research' || d.research_only !== true || d.horizon !== 1 || !id(d.target_id) || !hash(d.prediction_run_id) || !instant(d.as_of) || !hash(d.csv_sha256) || !Array.isArray(d.rows) || d.row_count !== d.rows.length || !d.rows.length || d.rows.length > 50000) throw Error('지원하지 않는 연구용 산출물 또는 빈 데이터입니다.');
    let previous = -Infinity, keys = null; const seen=new Set();
    for (const r of d.rows) {
      if (!r || r.schema_version !== 'fia.market_output.v2' || r.data_mode !== 'research' || r.target_id !== d.target_id || r.horizon !== 1 || r.prediction_run_id !== d.prediction_run_id || !instant(r.decision_at) || time(r.decision_at) <= previous || time(r.decision_at) > time(d.as_of) || ![-1,1,null].includes(r.direction) || !prob(r.effective_probability) || !prob(r.relative_percentile) || !own(grade,r.absolute_grade) || !own(source,r.probability_source) || !validRegime(r.regime) || !validRegime(r.research_regime_candidate) || !own(risk,r.risk) || !own(grade,r.regime_predictability) || !['evaluated','unavailable','not_requested','no_matching_cutoff'].includes(r.regime_status) || (r.regime_status === 'evaluated') !== (r.regime !== null) || !['unavailable','unapproved_candidate'].includes(r.research_regime_status) || (r.research_regime_status === 'unapproved_candidate') !== (r.research_regime_candidate !== null) || ![true,false,null].includes(r.regime_forced_low) || ![true,false,null].includes(r.regime_review) || ![true,false,null].includes(r.regime_transition_pending) || ![true,false,null].includes(r.regime_transition_evidence_confirmed) || !hash(r.record_id) || !hash(r.combined_content_id) || !hash(r.preview_content_id)) throw Error('레코드 형식 또는 시간 순서가 잘못되었습니다.');
      if(seen.has(r.record_id))throw Error('중복 예측 기록');
      seen.add(r.record_id);validatePrediction(r);
      previous = time(r.decision_at);
      const weights = Object.keys(r).filter(k => k.startsWith('weight:')).sort();
      if (!weights.length || weights.some(k=>!id(k.slice(7))) || weights.some(k => typeof r[k] !== 'number' || !Number.isFinite(r[k]) || r[k]<0 || r[k]>1+1e-9) || (keys && JSON.stringify(keys)!==JSON.stringify(weights))) throw Error('팩터 가중치 형식 오류');
      const total = weights.reduce((sum,k)=>sum+r[k],0);
      if (Math.abs(total-1)>1e-9 && !(r.direction===null && total===0)) throw Error('팩터 가중치 합계 오류');
      keys=weights;
    }
    return d;
  }
  return {time,instant,validatePrediction,validatePreview,id};
});

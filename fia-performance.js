'use strict';
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.FiaPerformance=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  const instant=v=>typeof v==='string'&&/(?:Z|[+-]\d\d:\d\d)$/.test(v)&&Number.isFinite(Date.parse(v));
  const same=(a,b)=>instant(a)&&instant(b)&&Date.parse(a)===Date.parse(b);
  function validate(d,base){
    if(!base||!d||d.schema_version!=='fia.performance.export.v1'||d.data_mode!=='research'||d.research_only!==true||d.horizon!==1||d.target_id!==base.target_id||d.prediction_run_id!==base.prediction_run_id||!same(d.as_of,base.as_of)||d.prediction_count!==base.rows.length||!Array.isArray(d.rows)||d.row_count!==d.rows.length)throw Error('성과 파일 실행 범위 불일치');
    const records=new Map(base.rows.map(r=>[r.record_id,r]));let last=-Infinity;const seen=new Set();
    for(const r of d.rows){
      const b=r&&records.get(r.record_id);
      if(!b||seen.has(r.record_id)||!same(r.decision_at,b.decision_at)||r.context!==b.context||!instant(r.end_at)||!instant(r.available_at)||!(Date.parse(r.decision_at)<Date.parse(r.end_at)&&Date.parse(r.end_at)<=Date.parse(r.available_at)&&Date.parse(r.available_at)<=Date.parse(d.as_of))||Date.parse(r.decision_at)<=last||![-1,0,1].includes(r.realized_direction)||r.hit!==(b.direction===null?null:Number(b.direction===r.realized_direction)))throw Error('성과 레코드 정합성 오류');
      last=Date.parse(r.decision_at);seen.add(r.record_id);
    }
    return d;
  }
  const init=()=>({total:0,matured:0,pending:0,abstain:0,scored:0,hits:0,up:0,down:0,flat:0,probCount:0,probSum:0,probHits:0,sq:0});
  const ratio=(n,d)=>d?n/d:null;
  function add(s,r,y,cutoff){
    s.total++;
    if(!y||Date.parse(y.available_at)>cutoff){s.pending++;return;}
    s.matured++;
    if(r.direction===null){s.abstain++;return;}
    s.scored++;s.hits+=y.hit;
    s.up+=Number(y.realized_direction===1);s.down+=Number(y.realized_direction===-1);s.flat+=Number(y.realized_direction===0);
    const p=r.effective_probability;
    if(p!==null){s.probCount++;s.probSum+=p;s.probHits+=y.hit;s.sq+=(p-y.hit)**2;}
  }
  function finish(s){return {...s,accuracy:ratio(s.hits,s.scored),coverage:ratio(s.scored,s.matured),alwaysUp:ratio(s.up,s.scored),alwaysDown:ratio(s.down,s.scored),brier:ratio(s.sq,s.probCount),meanProbability:ratio(s.probSum,s.probCount),probAccuracy:ratio(s.probHits,s.probCount)};}
  function summarize(base,labels,asOf,regimeSource='research'){
    if(!instant(asOf)||Date.parse(asOf)>Date.parse(base.as_of)||!['research','registered'].includes(regimeSource))throw Error('평가 시점 오류');
    const cutoff=Date.parse(asOf), byId=new Map(labels.rows.map(r=>[r.record_id,r]));
    const total=init(),regime={bullish:init(),sideways:init(),bearish:init(),unknown:init()},grade={high:init(),medium:init(),low:init(),unknown:init()},sources={legacy:init(),augmented:init(),unavailable:init()};
    for(const r of base.rows){
      if(Date.parse(r.decision_at)>cutoff)break;
      const y=byId.get(r.record_id),g=(regimeSource==='research'?r.research_regime_candidate:r.regime)||'unknown';
      for(const s of [total,regime[g],grade[r.absolute_grade],sources[r.probability_source]])add(s,r,y,cutoff);
    }
    const group=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,finish(v)]));
    return {total:finish(total),regime:group(regime),grade:group(grade),sources:group(sources)};
  }
  return {validate,summarize};
});

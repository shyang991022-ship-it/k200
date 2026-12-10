'use strict';
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.FiaPerformance=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  const {time,instant}=typeof module==='object'&&module.exports?require('./fia-contract.js'):globalThis.FiaContract;
  const same=(a,b)=>instant(a)&&instant(b)&&time(a)===time(b);
  function validate(d,base){
    if(!base||!d||!['fia.performance.export.v1','fia.performance.export.v2'].includes(d.schema_version)||d.data_mode!=='research'||d.research_only!==true||d.horizon!==1||d.target_id!==base.target_id||d.prediction_run_id!==base.prediction_run_id||!same(d.as_of,base.as_of)||d.prediction_count!==base.rows.length||!Array.isArray(d.rows)||d.row_count!==d.rows.length)throw Error('성과 파일 실행 범위 불일치');
    const v2=d.schema_version==='fia.performance.export.v2';
    if(v2?d.benchmark!=='ndx_raw_return_sign_v1':Object.prototype.hasOwnProperty.call(d,'benchmark'))throw Error('대조군 방식 오류');
    const records=new Map(base.rows.map(r=>[r.record_id,r]));let last=-Infinity;const seen=new Set();
    for(const r of d.rows){
      const b=r&&records.get(r.record_id);
      if(!b||seen.has(r.record_id)||!same(r.decision_at,b.decision_at)||r.context!==b.context||!instant(r.end_at)||!instant(r.available_at)||!(time(r.decision_at)<time(r.end_at)&&time(r.end_at)<=time(r.available_at)&&time(r.available_at)<=time(d.as_of))||time(r.decision_at)<=last||![-1,0,1].includes(r.realized_direction)||r.hit!==(b.direction===null?null:Number(b.direction===r.realized_direction)))throw Error('성과 레코드 정합성 오류');
      if(v2?![-1,1,null].includes(r.ndx_direction):Object.prototype.hasOwnProperty.call(r,'ndx_direction'))throw Error('NDX 방향 오류');
      last=time(r.decision_at);seen.add(r.record_id);
    }
    return d;
  }
  const init=()=>({total:0,matured:0,pending:0,abstain:0,scored:0,hits:0,up:0,down:0,flat:0,probCount:0,probSum:0,probHits:0,sq:0});
  const ratio=(n,d)=>d?n/d:null;
  function add(s,r,y,cutoff){
    s.total++;
    if(!y||time(y.available_at)>cutoff){s.pending++;return;}
    s.matured++;
    if(r.direction===null){s.abstain++;return;}
    s.scored++;s.hits+=y.hit;
    s.up+=Number(y.realized_direction===1);s.down+=Number(y.realized_direction===-1);s.flat+=Number(y.realized_direction===0);
    const p=r.effective_probability;
    if(p!==null){s.probCount++;s.probSum+=p;s.probHits+=y.hit;s.sq+=(p-y.hit)**2;}
  }
  function finish(s){return {...s,accuracy:ratio(s.hits,s.scored),coverage:ratio(s.scored,s.matured),alwaysUp:ratio(s.up,s.scored),alwaysDown:ratio(s.down,s.scored),brier:ratio(s.sq,s.probCount),meanProbability:ratio(s.probSum,s.probCount),probAccuracy:ratio(s.probHits,s.probCount)};}
  function summarize(base,labels,asOf,regimeSource='research'){
    if(!instant(asOf)||time(asOf)>time(base.as_of)||!['research','registered'].includes(regimeSource))throw Error('평가 시점 오류');
    const cutoff=time(asOf), byId=new Map(labels.rows.map(r=>[r.record_id,r]));
    const total=init(),regime={bullish:init(),sideways:init(),bearish:init(),unknown:init()},grade={high:init(),medium:init(),low:init(),unknown:init()},sources={legacy:init(),augmented:init(),unavailable:init()};
    for(const r of base.rows){
      if(time(r.decision_at)>cutoff)break;
      const y=byId.get(r.record_id),g=(regimeSource==='research'?r.research_regime_candidate:r.regime)||'unknown';
      for(const s of [total,regime[g],grade[r.absolute_grade],sources[r.probability_source]])add(s,r,y,cutoff);
    }
    const group=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,finish(v)]));
    return {total:finish(total),regime:group(regime),grade:group(grade),sources:group(sources)};
  }
  // Only expose outcomes available by the chosen evaluation cutoff.
  function history(base,labels,asOf,{grade='all',limit=20}={}){
    if(!instant(asOf)||time(asOf)>time(base.as_of)||!['all','high','medium','low','unknown'].includes(grade)||![20,60,120].includes(limit))throw Error('이력 조회 조건 오류');
    const cutoff=time(asOf),byId=new Map(labels.rows.map(y=>[y.record_id,y]));
    const records=[];let matched=0;
    for(let i=base.rows.length-1;i>=0;i--){
      const r=base.rows[i];
      if(time(r.decision_at)>cutoff||(grade!=='all'&&r.absolute_grade!==grade))continue;
      matched++;
      if(records.length>=limit)continue;
      const y=byId.get(r.record_id),available=Boolean(y&&time(y.available_at)<=cutoff);
      records.push({decision_at:r.decision_at,direction:r.direction,grade:r.absolute_grade,probability:r.effective_probability,
        realized:available?y.realized_direction:null,
        status:!available?'pending':r.direction===null?'abstain':y.hit===1?'hit':'miss'});
    }
    return {matched,records};
  }
  function pairedBenchmark(base,labels,asOf){
    if(!instant(asOf)||time(asOf)>time(base.as_of))throw Error('평가 시점 오류');
    if(labels.schema_version!=='fia.performance.export.v2')return null;
    const cutoff=time(asOf),byId=new Map(labels.rows.map(y=>[y.record_id,y]));
    const init=()=>({fiaScored:0,paired:0,fiaHits:0,ndxHits:0,fiaOnly:0,ndxOnly:0});
    const total=init(),grades={high:init(),medium:init(),low:init(),unknown:init()};
    for(const r of base.rows){
      if(time(r.decision_at)>cutoff)break;
      const y=byId.get(r.record_id);
      if(!y||time(y.available_at)>cutoff||r.direction===null)continue;
      for(const s of [total,grades[r.absolute_grade]]){
        s.fiaScored++;
        if(y.ndx_direction===null)continue;
        s.paired++;
        const f=Number(r.direction===y.realized_direction),n=Number(y.ndx_direction===y.realized_direction);
        s.fiaHits+=f;s.ndxHits+=n;s.fiaOnly+=Number(f===1&&n===0);s.ndxOnly+=Number(n===1&&f===0);
      }
    }
    const finish=s=>({...s,fiaAccuracy:ratio(s.fiaHits,s.paired),ndxAccuracy:ratio(s.ndxHits,s.paired),
      difference:ratio(s.fiaHits-s.ndxHits,s.paired),pairedCoverage:ratio(s.paired,s.fiaScored)});
    return {total:finish(total),grade:Object.fromEntries(Object.entries(grades).map(([k,v])=>[k,finish(v)]))};
  }
  return {validate,summarize,history,pairedBenchmark};
});

'use strict';
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.FiaModelDiagnostics=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  const instant=v=>typeof v==='string'&&/(?:Z|[+-]\d\d:\d\d)$/.test(v)&&Number.isFinite(Date.parse(v));
  const same=(a,b)=>instant(a)&&instant(b)&&Date.parse(a)===Date.parse(b);
  const p=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1;
  const optional=v=>v===null||p(v);
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function change(s,ids,decision){
    if(!s||!Array.isArray(s.factor_ids)||!s.factor_ids.length||new Set(s.factor_ids).size!==s.factor_ids.length||s.factor_ids.some(i=>!ids.includes(i))||!Number.isInteger(s.updates)||s.updates<0||!(s.last_matured_at===null||instant(s.last_matured_at)&&Date.parse(s.last_matured_at)<=Date.parse(decision))||!p(s.dropped_mass)||!optional(s.outlier_probability))throw Error('변화점 진단 범위 오류');
    const v=[s.recent_reset,s.older_reset,s.no_recent_reset];
    if(!v.every(x=>x===null)&&(!v.every(p)||Math.abs(v.reduce((a,b)=>a+b,0)-1)>1e-8))throw Error('변화점 확률 질량 오류');
  }
  function validate(d,base){
    if(!base||!d||d.schema_version!=='fia.model_diagnostics.export.v1'||d.data_mode!=='research'||d.research_only!==true||d.horizon!==1||d.target_id!==base.target_id||d.prediction_run_id!==base.prediction_run_id||!same(d.as_of,base.as_of)||!Array.isArray(d.rows)||d.row_count!==d.rows.length||d.rows.length!==base.rows.length||!Array.isArray(d.factor_ids)||!d.factor_ids.length||new Set(d.factor_ids).size!==d.factor_ids.length||d.factor_ids.some(i=>typeof i!=='string'))throw Error('모형 진단 실행 범위 불일치');
    const ids=d.factor_ids;
    d.rows.forEach((r,i)=>{
      const b=base.rows[i],keys=Object.keys(b).filter(k=>k.startsWith('weight:')).map(k=>k.slice(7)).sort();
      if(!r||r.record_id!==b.record_id||r.context!==b.context||!same(r.decision_at,b.decision_at)||!equal([...ids].sort(),keys)||![r.fia_up,r.dvs_up,r.covariance_up,r.independent_fraction,r.buffer_fraction].every(optional)||!Array.isArray(r.factors)||r.factors.length!==ids.length)throw Error('모형 진단 레코드 오류');
      r.factors.forEach((f,j)=>{
        if(!f||f.factor_id!==ids[j]||!p(f.mean_weight)||Math.abs(f.mean_weight-b['weight:'+f.factor_id])>1e-9)throw Error('평균 가중치 불일치');
        const v=[f.selection_probability,f.weight_q05,f.weight_q95];
        if(r.fia_up===null?!v.every(x=>x===null):!v.every(p)||f.weight_q05>f.weight_q95)throw Error('선택 빈도 또는 분위수 오류');
      });
      if(r.change!==null){
        if(!r.change||!Array.isArray(r.change.pairs))throw Error('변화점 진단 구조 오류');
        change(r.change.joint,ids,r.decision_at);
        r.change.pairs.forEach(s=>change(s,ids,r.decision_at));
        if(r.change.pairs.some(s=>s.factor_ids.length!==1)||!equal(r.change.pairs.map(s=>s.factor_ids[0]).sort(),[...r.change.joint.factor_ids].sort()))throw Error('변화점 집단 불일치');
      }
    });
    return d;
  }
  return {validate};
});

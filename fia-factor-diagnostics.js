'use strict';
(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.FiaFactorDiagnostics=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  const {time,instant}=typeof module==='object'&&module.exports?require('./fia-contract.js'):globalThis.FiaContract;
  const states=['reversal','breakdown','formation','strengthening','weakening','stable','weak'];
  const number=(v,lo,hi)=>typeof v==='number'&&Number.isFinite(v)&&v>=lo-1e-9&&v<=hi+1e-9;
  const equalTime=(a,b)=>instant(a)&&instant(b)&&time(a)===time(b);
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function validate(d,base){
    if(!base||!d||d.schema_version!=='fia.factor_diagnostics.export.v1'||d.data_mode!=='research'||d.research_only!==true||d.horizon!==1||d.target_id!==base.target_id||d.prediction_run_id!==base.prediction_run_id||!equalTime(d.as_of,base.as_of)||!Array.isArray(d.rows)||d.row_count!==d.rows.length||d.rows.length!==base.rows.length||!Array.isArray(d.factor_ids)||!d.factor_ids.length||new Set(d.factor_ids).size!==d.factor_ids.length||d.factor_ids.some(i=>typeof i!=='string'))throw Error('진단 파일과 리플레이 실행 범위가 일치하지 않습니다.');
    const ids=d.factor_ids;
    d.rows.forEach((r,i)=>{
      const b=base.rows[i];
      const keys=Object.keys(b).filter(k=>k.startsWith('weight:')).map(k=>k.slice(7)).sort();
      if(!r||r.record_id!==b.record_id||r.context!==b.context||!equalTime(r.decision_at,b.decision_at)||!equal([...ids].sort(),keys)||!Array.isArray(r.factors)||r.factors.length!==ids.length)throw Error('진단 레코드 정합성 오류');
      r.factors.forEach((f,j)=>{
        if(!f||f.factor_id!==ids[j]||!number(f.weight,0,1)||Math.abs(f.weight-b['weight:'+f.factor_id])>1e-9||!Array.isArray(f.windows)||((f.correlation===null)!==(f.reliability===null))||((f.correlation===null)!==(f.windows.length===0))||(f.correlation!==null&&(!number(f.correlation,-1,1)||!number(f.reliability,0,1))))throw Error('팩터 진단값 오류');
        let last=0;
        for(const w of f.windows){
          if(!w||!Number.isInteger(w.window)||w.window<3||w.window<=last||!states.includes(w.state)||!number(w.correlation,-1,1)||!number(w.previous_correlation,-1,1)||!number(w.delta,-2,2)||Math.abs(w.delta-(w.correlation-w.previous_correlation))>1e-9||!Number.isInteger(w.current_pairs)||w.current_pairs<3||w.current_pairs>w.window||!Number.isInteger(w.previous_pairs)||w.previous_pairs<3||w.previous_pairs>w.window||!number(w.reliability,0,1))throw Error('구간별 진단값 오류');
          last=w.window;
        }
      });
    });
    return d;
  }
  return {validate};
});

'use strict';
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.FiaResearchPackage=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  const {time,instant}=typeof module==='object'&&module.exports?require('./fia-contract.js'):globalThis.FiaContract;
  const names=['preview','factors','model','performance','source','csv'];
  const hash=v=>typeof v==='string'&&/^[0-9a-f]{64}$/.test(v);
  async function sha256(s){
    if(!globalThis.crypto||!crypto.subtle||typeof TextEncoder==='undefined')
      throw Error('SHA-256 검증에는 HTTPS 또는 localhost 보안 환경이 필요합니다.');
    const bytes=new TextEncoder().encode(s);
    const h=await crypto.subtle.digest('SHA-256',bytes);
    return Array.from(new Uint8Array(h),v=>v.toString(16).padStart(2,'0')).join('');
  }
  async function unpack(p,validators,digest=sha256){
    if(!p||p.schema_version!=='fia.research.package.v1'||p.data_mode!=='research'||p.research_only!==true||!p.entries||Object.keys(p.entries).sort().join(',')!==[...names].sort().join(','))throw Error('연구 패키지 형식 오류');
    const files={};
    for(const n of names){
      const e=p.entries[n];
      if(!e||!hash(e.sha256)||typeof e.utf8!=='string'||await digest(e.utf8)!==e.sha256)throw Error('SHA-256 불일치: '+n);
      files[n]=n==='csv'?e.utf8:JSON.parse(e.utf8);
    }
    const base=validators.preview(files.preview);
    if(base.csv_sha256!==p.entries.csv.sha256||!files.csv.startsWith('\ufeff'))throw Error('CSV 교차 해시 불일치');
    const s=files.source;
    if(!s||s.schema_version!=='fia.research.source.v1'||s.research_only!==true||s.provenance!=='caller_attested'||s.target_id!==base.target_id||s.prediction_run_id!==base.prediction_run_id||s.as_of!==base.as_of||typeof s.model_version!=='string'||!s.model_version||!hash(s.input_sha256)||!hash(s.integrated_manifest_sha256))throw Error('출처 메타데이터 범위 오류');
    return {preview:base,factors:validators.factors(files.factors,base),model:validators.model(files.model,base),
      performance:validators.performance(files.performance,base),source:s,verifiedEntries:names.length};
  }
  function summarize(p,index){
    const rows=p.preview.rows.slice(0,index+1),d=p.factors.rows.slice(0,index+1),m=p.model.rows.slice(0,index+1);
    const cutoff=time(rows[rows.length-1].decision_at),labels=p.performance.rows.filter(r=>time(r.available_at)<=cutoff);
    return {count:rows.length,missingProbability:rows.filter(r=>r.effective_probability===null).length,
      abstained:rows.filter(r=>r.direction===null).length,missingRegistered:rows.filter(r=>r.regime===null).length,
      missingResearch:rows.filter(r=>r.research_regime_candidate===null).length,
      factorSlots:d.reduce((n,r)=>n+r.factors.length,0),
      missingCorrelation:d.reduce((n,r)=>n+r.factors.filter(f=>f.correlation===null).length,0),
      missingModel:m.filter(r=>r.fia_up===null).length,matured:labels.length};
  }
  return {unpack,summarize,sha256};
});

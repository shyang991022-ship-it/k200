'use strict';
// Run: node tests/research-contract.test.cjs (Node 18+)
const assert=require('node:assert/strict');
const {webcrypto}=require('node:crypto');
if(!globalThis.crypto)globalThis.crypto=webcrypto;
const C=require('../fia-contract.js'), P=require('../fia-performance.js');
const F=require('../fia-factor-diagnostics.js'), M=require('../fia-model-diagnostics.js');
const R=require('../fia-research-package.js');
const h='a'.repeat(64),s='2026-01-01T00:00:00',t0=s+'.000001Z',t1=s+'.000002Z',t2=s+'.000003Z',t3=s+'.000004Z';
const row={schema_version:'fia.market_output.v2',data_mode:'research',target_id:'kospi',horizon:1,prediction_run_id:h,decision_at:t0,direction:1,context:'regular',legacy_grade:'medium',legacy_probability:.65,augmented_probability:null,effective_probability:.65,relative_percentile:null,relative_reference_count:null,absolute_grade:'medium',probability_source:'legacy',regime:null,research_regime_candidate:null,risk:'unknown',regime_predictability:'unknown',regime_status:'not_requested',regime_asof:null,regime_audit_sha256:null,research_regime_status:'unavailable',research_regime_rule:'prior_close_ma20_ma60_slope20_v1',research_regime_score:null,research_regime_anchor:null,research_regime_input_sha256:null,regime_forced_low:null,regime_review:null,regime_transition_pending:null,regime_transition_evidence_confirmed:null,record_id:h,combined_content_id:h,preview_content_id:h,'weight:x':1};
const scope={data_mode:'research',research_only:true,target_id:'kospi',horizon:1,prediction_run_id:h,as_of:t3,row_count:2};
const d={...scope,schema_version:'fia.market_preview.export.v1',csv_sha256:h,rows:[row,{...row,record_id:'b'.repeat(64),decision_at:t2}]};
assert.equal(C.validatePreview(d),d);
assert(C.time(t0)<C.time(t1)&&C.time(t1)<C.time(t2));
assert(!C.instant('2026-02-30T00:00:00Z'));
assert.equal(C.time(t0),C.time('2026-01-01T09:00:00.000001+09:00'));
for(const mut of [q=>q.rows[0].context='bad',q=>q.rows[0].absolute_grade='high',q=>q.rows[0].probability_source='augmented',q=>q.rows[0].direction=null,q=>q.rows[0].relative_percentile=.5,q=>q.rows[1].record_id=h,q=>q.rows[0].regime_asof=t1,q=>q.rows[0].research_regime_score=.2,q=>q.rows[1].decision_at=t0]){
  const q=JSON.parse(JSON.stringify(d));mut(q);assert.throws(()=>C.validatePreview(q));
}

// Optional research sub envelope, legacy compatibility and percentile boundaries.
assert.equal(C.relativeBand(null),'unknown');
for(const [q,g] of [[0,'very_low'],[.4,'low'],[.6,'medium'],[.8,'high'],[.9,'very_high'],[1,'very_high']])assert.equal(C.relativeBand(q),g);
const sub={rule:'ma_default_er5_20_vol20_sub_v1',status:'unapproved_candidate',input_sha256:h,
 default_regime:'bullish',er:.28,er5:.2,er20:.4,er_median:.3,er_strength:'low',
 annualized_volatility:.3,volatility_median:.2,volatility_strength:'high',sub_method:'range_shift',
 sub_regime:'sideways',persistence_grade:'medium',standardized_trend:.7,regression_slope:.5,
 range_overlap:.8,range_regime:'sideways',standardized_regime:'sideways',slope_regime:'sideways'};
const extended={...row,research_regime_candidate:'bullish',research_regime_score:1,research_regime_anchor:'2025-12-31T00:00:00Z',research_regime_input_sha256:h,research_regime_status:'unapproved_candidate',research_regime_sub:sub,sub_preview_content_id:h};
C.validateSub(extended);
assert.equal(C.validatePreview({...d,rows:[extended,d.rows[1]]}).rows[0],extended);
for(const mut of [v=>delete v.sub_preview_content_id,v=>v.research_regime_sub.persistence_grade='high',v=>v.research_regime_sub.er5=.8,v=>v.research_regime_sub.sub_method='slope',v=>v.research_regime_sub.default_regime='bearish']){
  const q=JSON.parse(JSON.stringify(extended));mut(q);assert.throws(()=>C.validateSub(q));
}

const p={...scope,schema_version:'fia.performance.export.v1',prediction_count:2,row_count:1,rows:[{record_id:h,decision_at:t0,context:'regular',end_at:t1,available_at:t3,realized_direction:1,hit:1}]};
assert.equal(P.validate(p,d),p);
assert.equal(P.summarize(d,p,t2).total.scored,0);
assert.equal(P.summarize(d,p,t3).total.scored,1);
assert.equal(P.summarize(d,p,t2).total.pending,2);
assert.equal(P.pairedBenchmark(d,p,t3),null);
const v2={...p,schema_version:'fia.performance.export.v2',benchmark:'ndx_raw_return_sign_v1',rows:p.rows.map(r=>({...r,ndx_direction:-1}))};
assert.equal(P.validate(v2,d),v2);
assert.equal(P.pairedBenchmark(d,v2,t2).total.paired,0);
assert.equal(P.pairedBenchmark(d,v2,t3).total.difference,1);
assert.equal(P.pairedBenchmark(d,v2,t3).grade.medium.fiaOnly,1);
const missing={...v2,rows:v2.rows.map(r=>({...r,ndx_direction:null}))};
assert.equal(P.pairedBenchmark(d,missing,t3).total.pairedCoverage,0);
assert.equal(P.pairedBenchmark(d,missing,t3).total.fiaAccuracy,null);
assert.throws(()=>P.validate({...v2,rows:v2.rows.map(r=>({...r,ndx_direction:0}))},d));
assert.deepEqual(P.history(d,p,t2).records.map(r=>[r.realized,r.status]),[[null,'pending'],[null,'pending']]);
assert.deepEqual(P.history(d,p,t3).records.map(r=>[r.realized,r.status]),[[null,'pending'],[1,'hit']]);
assert.equal(P.history(d,p,t3,{grade:'high',limit:20}).matched,0);
assert.throws(()=>P.history(d,p,t3,{limit:1000}));
const historyBase={...d,rows:[{...d.rows[0],direction:null},{...d.rows[1],direction:-1}]};
const historyLabels={...p,rows:[{...p.rows[0],hit:null},{...p.rows[0],record_id:d.rows[1].record_id,realized_direction:0,hit:0}]};
assert.deepEqual(P.history(historyBase,historyLabels,t3).records.map(r=>[r.realized,r.status]),[[0,'miss'],[1,'abstain']]);
const bad=JSON.parse(JSON.stringify(p));bad.rows[0].available_at=s+'.000005Z';assert.throws(()=>P.validate(bad,d));
const key=r=>({record_id:r.record_id,decision_at:r.decision_at,context:r.context});
const factors={...scope,schema_version:'fia.factor_diagnostics.export.v1',factor_ids:['x'],rows:d.rows.map(r=>({...key(r),factors:[{factor_id:'x',weight:1,correlation:.4,reliability:.5,windows:[{window:20,state:'stable',correlation:.4,previous_correlation:.4,delta:0,current_pairs:20,previous_pairs:20,reliability:.5}]}]}))};
const model={...scope,schema_version:'fia.model_diagnostics.export.v1',factor_ids:['x'],rows:d.rows.map(r=>({...key(r),fia_up:.6,dvs_up:null,covariance_up:null,independent_fraction:0,buffer_fraction:0,factors:[{factor_id:'x',mean_weight:1,selection_probability:1,weight_q05:1,weight_q95:1}],change:null}))};
assert.equal(F.validate(factors,d),factors);
assert.equal(M.validate(model,d),model);
(async()=>{
  assert.equal(await R.sha256('abc'),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  const csv='\ufeffrecord_id\n'+h+'\n';
  d.csv_sha256=await R.sha256(csv);
  const source={schema_version:'fia.research.source.v1',research_only:true,provenance:'caller_attested',target_id:d.target_id,prediction_run_id:h,as_of:t3,model_version:'synthetic',input_sha256:h,integrated_manifest_sha256:h};
  const entries={};
  for(const [name,value] of Object.entries({preview:d,factors,model,performance:p,source,csv})){
    const utf8=name==='csv'?value:JSON.stringify(value)+'\n';
    entries[name]={utf8,sha256:await R.sha256(utf8)};
  }
  const pkg={schema_version:'fia.research.package.v1',data_mode:'research',research_only:true,entries};
  const validators={preview:C.validatePreview,factors:F.validate,model:M.validate,performance:P.validate};
  const out=await R.unpack(pkg,validators);
  assert.equal(out.verifiedEntries,6);
  assert.equal(R.summarize(out,1).matured,0);
  entries.model.utf8+=' ';
  await assert.rejects(()=>R.unpack(pkg,validators),/SHA-256/);
  console.log('Research contract regression passed (synthetic, native SHA-256).');
})().catch(e=>{console.error(e);process.exitCode=1;});

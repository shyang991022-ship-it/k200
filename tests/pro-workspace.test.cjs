'use strict';
// Run: node tests/pro-workspace.test.cjs. Lightweight DOM contract integration,
// not a browser layout or actual market-data test.
async function exercise(src, digest) {
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const ids=html=>[...html.split('<script')[0].matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  const html=src['index.html'],all=ids(html),standalone=ids(src['fia-replay.html']);
  check(new Set(all).size===all.length,'duplicate main IDs');
  check(new Set(standalone).size===standalone.length,'duplicate standalone IDs');
  for(const id of standalone)check(all.includes('fia-'+id),'missing embedded '+id);
  const scripts=[...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(m=>m[1]);
  for(const name of ['fia-contract.js','fia-factor-history.js','fia-factor-diagnostics.js','fia-performance.js','fia-model-diagnostics.js','fia-research-package.js'])
    check(scripts.indexOf(name)>=0&&scripts.indexOf(name)<scripts.indexOf('fia-replay.js'),'dependency order '+name);
  check(html.includes('initGrid();setEmpty();'),'default must be offline');
  const viewIds=['marketView','fiaView','factorView','derivativeView','validationView','settings'];
  function mock(markup,embedded){
    class Node {
      constructor(tag='div'){this.tag=tag;this.children=[];this.handlers={};this.attrs={};this.style={};this.dataset={};this.value='';this.hidden=false;this.disabled=false;this.textContent='';this.className='';this.classList={toggle:(n,b)=>{const s=new Set(this.className.split(/\s+/).filter(Boolean));if(b)s.add(n);else s.delete(n);this.className=[...s].join(' ');}}}
      get options(){return this.children;}
      append(...nodes){for(const n of nodes)this.children.push(...(n.tag==='fragment'?n.children:[n]));}
      replaceChildren(...nodes){this.children=[];this.append(...nodes);}
      setAttribute(k,v){this.attrs[k]=String(v);}
      removeAttribute(k){delete this.attrs[k];}
      addEventListener(k,f){(this.handlers[k]??=[]).push(f);}
      async fire(k,event={}){for(const f of this.handlers[k]||[])await f(event);}
    }
    const els=Object.fromEntries(ids(markup).map(id=>[id,new Node()]));
    const prefix=embedded?'fia-':'',get=id=>els[prefix+id];
    get('factorPeriod').value='60';get('evaluationCutoff').value='selected';get('performanceRegime').value='research';
    const tabs=embedded?viewIds.slice(0,5).map(v=>{const n=new Node('button');n.dataset.proOpen=v;return n;}):[];
    const doc={getElementById:id=>els[id]??null,createElement:tag=>new Node(tag),createElementNS:(_,tag)=>new Node(tag),createDocumentFragment:()=>new Node('fragment'),
      querySelectorAll:s=>s==='[data-pro-view]'?viewIds.map(id=>Object.assign(els[id],{id})):s==='.pro-bottom [data-pro-open]'||s==='[data-pro-open]'?tabs:[]};
    const win={scrollTo(){},setInterval(){return 1;},clearInterval(){},setTimeout(){return 2;},clearTimeout(){},fetch:async()=>{throw Error('mock disconnected');}};
    return {els,get,tabs,doc,win};
  }
  const globals={};
  for(const name of ['fia-contract.js','fia-factor-history.js','fia-factor-diagnostics.js','fia-performance.js','fia-model-diagnostics.js','fia-research-package.js'])
    new Function('globalThis','module',src[name])(globals,undefined);
  // Unpack still executes the original hash comparison; caller provides SHA-256.
  const real=globals.FiaResearchPackage;
  globals.FiaResearchPackage={...real,unpack:(p,v)=>real.unpack(p,v,digest)};
  const h='a'.repeat(64),at=['2026-01-05T00:00:00Z','2026-01-06T00:00:00Z'],end='2026-01-06T06:00:00Z';
  const baseRow={schema_version:'fia.market_output.v2',data_mode:'research',target_id:'kospi',horizon:1,prediction_run_id:h,direction:1,context:'regular',legacy_grade:'medium',legacy_probability:.65,augmented_probability:null,effective_probability:.65,relative_percentile:null,relative_reference_count:null,absolute_grade:'medium',probability_source:'legacy',regime:null,research_regime_candidate:null,risk:'unknown',regime_predictability:'unknown',regime_status:'not_requested',regime_asof:null,regime_audit_sha256:null,research_regime_status:'unavailable',research_regime_rule:'prior_close_ma20_ma60_slope20_v1',research_regime_score:null,research_regime_anchor:null,research_regime_input_sha256:null,regime_forced_low:null,regime_review:null,regime_transition_pending:null,regime_transition_evidence_confirmed:null,combined_content_id:h,preview_content_id:h,'weight:x':1};
  const scope={data_mode:'research',research_only:true,target_id:'kospi',horizon:1,prediction_run_id:h,as_of:end,row_count:2};
  const rows=at.map((t,i)=>({...baseRow,decision_at:t,record_id:(i?'b':'a').repeat(64),direction:i?1:-1}));
  const csv='\ufeffrecord_id\n'+h+'\n';
  const preview={...scope,schema_version:'fia.market_preview.export.v1',csv_sha256:await digest(csv),rows};
  const key=r=>({record_id:r.record_id,decision_at:r.decision_at,context:r.context});
  const factors={...scope,schema_version:'fia.factor_diagnostics.export.v1',factor_ids:['x'],rows:rows.map(r=>({...key(r),factors:[{factor_id:'x',weight:1,correlation:.4,reliability:.5,windows:[{window:20,state:'stable',correlation:.4,previous_correlation:.4,delta:0,current_pairs:20,previous_pairs:20,reliability:.5}]}]}))};
  const model={...scope,schema_version:'fia.model_diagnostics.export.v1',factor_ids:['x'],rows:rows.map(r=>({...key(r),fia_up:.6,dvs_up:null,covariance_up:null,independent_fraction:0,buffer_fraction:0,factors:[{factor_id:'x',mean_weight:1,selection_probability:1,weight_q05:1,weight_q95:1}],change:null}))};
  const performance={...scope,schema_version:'fia.performance.export.v1',prediction_count:2,rows:rows.map((r,i)=>({...key(r),end_at:i?end:'2026-01-05T06:00:00Z',available_at:i?end:'2026-01-05T06:00:00Z',realized_direction:r.direction,hit:1}))};
  const source={schema_version:'fia.research.source.v1',research_only:true,provenance:'caller_attested',target_id:preview.target_id,prediction_run_id:h,as_of:end,model_version:'synthetic',input_sha256:h,integrated_manifest_sha256:h};
  const entries={};
  for(const [name,value] of Object.entries({preview,factors,model,performance,source,csv})){
    const utf8=name==='csv'?value:JSON.stringify(value)+'\n';entries[name]={utf8,sha256:await digest(utf8)};
  }
  const pkg={schema_version:'fia.research.package.v1',data_mode:'research',research_only:true,entries};
  const fileEvent=v=>({target:{files:[{size:JSON.stringify(v).length,text:async()=>JSON.stringify(v)}]}});
  for(const embedded of [true,false]){
    const {els,get,tabs,doc,win}=mock(embedded?html:src['fia-replay.html'],embedded);
    new Function('document','window',...Object.keys(globals),src['fia-replay.js'])(doc,win,...Object.values(globals));
    if(embedded)new Function('document','window',src['pro-workspace.js'])(doc,win);
    if(embedded){
      await tabs[1].fire('click');check(!els.fiaView.hidden&&els.marketView.hidden,'FIA tab');
      const stream=text=>{let sent=false;return {getReader:()=>({read:async()=>sent?{done:true}:(sent=true,{done:false,value:new TextEncoder().encode(text)}),releaseLock(){},cancel:async()=>{}})}};
      let raw=JSON.stringify(pkg), calls=0;
      win.fetch=async(url,opts)=>{calls++;check(url==='https://research.example.com/api/v1/research/latest'&&opts.headers.Authorization==='Bearer '+'x'.repeat(32)&&opts.redirect==='error','authenticated research request');return {ok:true,headers:{get:()=>null},body:stream(raw)};};
      get('syncUrl').value='https://research.example.com';get('syncToken').value='x'.repeat(32);
      await get('syncStart').fire('click');
      check(calls===1&&!get('dashboard').hidden&&get('market-status').textContent.includes('서버 수신'),'automatic package load: '+get('syncStatus').textContent);
      check(get('syncToken').value==='','token not retained in input');
      raw=JSON.stringify({broken:true});await get('syncNow').fire('click');
      check(!get('dashboard').hidden&&get('syncStatus').textContent.includes('기존 자료 유지'),'invalid server replacement preserves verified package');
      els.feedbackCategory.value='general';els.feedbackRating.value='4';els.feedbackMessage.value='UI feedback';
      const priorFetch=win.fetch;let feedbackCalls=0;
      win.fetch=async(url,opts)=>{
        if(opts.method!=='POST')return priorFetch(url,opts);
        feedbackCalls++;check(url==='https://research.example.com/api/v1/research/feedback'&&opts.headers.Authorization==='Bearer '+'x'.repeat(32),'authenticated feedback');
        const p=JSON.parse(opts.body);check(Object.keys(p).sort().join(',')==='category,message,rating'&&p.rating===4,'minimal explicit feedback');
        return {status:201,json:async()=>({receipt_id:'a'.repeat(32)})};
      };
      check(feedbackCalls===0,'no implicit feedback');
      await els.feedbackSend.fire('click');check(feedbackCalls===1&&els.feedbackStatus.textContent.includes('접수 완료'),'explicit feedback receipt');
      await get('syncStop').fire('click');await get('syncNow').fire('click');check(calls===2,'stop prevents requests');
      await els.feedbackSend.fire('click');check(feedbackCalls===1&&els.feedbackStatus.textContent.includes('미연결'),'offline does not transmit feedback');
    }
    await get('file').fire('change',fileEvent(pkg));
    check(!get('dashboard').hidden,'package dashboard visible: '+get('status').textContent);
    check(get('integrityHashes').textContent==='6 / 6','six components');
    check(get('direction').textContent==='상승','latest direction');
    check(get('diagnosticFile').disabled&&get('performanceFile').disabled&&get('modelFile').disabled,'package locks individual files');
    check(!get('diagnosticPanel').hidden&&!get('performancePanel').hidden&&!get('modelPanel').hidden,'all sidecars active');
    if(embedded){
      check(!get('market-values').hidden&&get('market-empty').hidden&&get('market-direction').textContent==='상승','main card');
      check(get('market-regime').textContent==='미확인'&&get('market-regime-status').textContent==='미요청','unavailable formal regime not replaced with research candidate');
      await tabs[2].fire('click');
      check(!els.factorView.hidden&&els.fiaView.hidden&&!get('factor-dashboard').hidden,'factor view shares package');
      await tabs[4].fire('click');
      check(!els.validationView.hidden&&!get('validation-dashboard').hidden,'validation view shares package');
      await tabs[1].fire('click');
    }
    await get('prev').fire('click');
    check(get('direction').textContent==='하락','selected direction changes');
    check(get('performanceSamples').textContent==='0 / 0','no future label at selected timestamp');
    check(get('outcomeHistoryRows').children.length===1&&get('outcomeHistoryRows').children[0].children[4].textContent==='—'&&get('outcomeHistoryRows').children[0].children[5].textContent==='미평가','future actual hidden');
    if(embedded)check(get('market-direction').textContent==='상승'&&get('factor-selection').textContent.includes('1 / 2'),'latest main versus selected factor');
    get('evaluationCutoff').value='full';await get('evaluationCutoff').fire('change');
    check(get('performanceSamples').textContent==='2 / 2','explicit full evaluation');
    check(get('ndxBenchmarkPanel').hidden,'v1 missing benchmark is not invented');
    check(get('outcomeHistoryRows').children.length===2&&get('outcomeHistoryRows').children[0].children[4].textContent==='상승'&&get('outcomeHistoryRows').children[0].children[5].textContent==='적중','full actual visible');
    get('historyGrade').value='high';await get('historyGrade').fire('change');
    check(get('outcomeHistoryScope').textContent.startsWith('0건')&&get('performanceSamples').textContent==='2 / 2','history filter leaves aggregate unchanged');
    get('historyGrade').value='all';await get('historyGrade').fire('change');
    await get('file').fire('change',fileEvent(preview));
    const v2={...performance,schema_version:'fia.performance.export.v2',benchmark:'ndx_raw_return_sign_v1',rows:performance.rows.map((r,i)=>({...r,ndx_direction:i?-1:null}))};
    await get('performanceFile').fire('change',fileEvent(v2));
    check(!get('ndxBenchmarkPanel').hidden&&get('ndxFiaAccuracy').textContent==='100.0%'&&get('ndxAccuracy').textContent==='0.0%'&&get('ndxCoverage').textContent==='1 / 2 (50.0%)','v2 paired comparison');
    get('evaluationCutoff').value='selected';await get('evaluationCutoff').fire('change');
    check(get('ndxFiaAccuracy').textContent==='—'&&get('ndxCoverage').textContent==='0 / 1 (0.0%)','future benchmark outcomes hidden');
    await get('file').fire('change',fileEvent({broken:true}));
    check(get('dashboard').hidden&&!get('diagnosticFile').disabled,'invalid replacement clears old data');
    if(embedded)check(get('market-values').hidden&&!get('market-empty').hidden&&get('factor-dashboard').hidden&&get('validation-dashboard').hidden&&!get('factor-empty').hidden,'all embedded data cleared');
    await get('file').fire('change',fileEvent(preview));
    check(!get('dashboard').hidden&&get('performancePanel').hidden,'standalone preview fallback');
  }
  return 'Embedded and standalone workspace contract integration passed';
}
if(typeof module==='object'&&module.exports){
  module.exports={exercise};
  if(require.main===module){
    const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
    const names=['index.html','fia-replay.html','fia-contract.js','fia-factor-history.js','fia-factor-diagnostics.js','fia-performance.js','fia-model-diagnostics.js','fia-research-package.js','fia-replay.js','pro-workspace.js'];
    const src=Object.fromEntries(names.map(n=>[n,fs.readFileSync(path.join(__dirname,'..',n),'utf8')]));
    exercise(src,async s=>createHash('sha256').update(s,'utf8').digest('hex')).then(console.log).catch(e=>{console.error(e);process.exitCode=1;});
  }
}

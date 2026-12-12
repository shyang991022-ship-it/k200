'use strict';
(() => {
  const embedded=Boolean(document.getElementById('fia-file'));
  const $ = id => document.getElementById((embedded?'fia-':'')+id);
  const set = (id, value, cls = '') => { $(id).textContent = value; $(id).className = cls; };
  const regime = {bullish:'상승장', sideways:'횡보장', bearish:'하락장'};
  const grade = {high:'상',medium:'중',low:'하',unknown:'미확인'};
  const risk = {normal:'정상',caution:'주의',defensive:'방어',unknown:'미확인'};
  const status = {not_requested:'미요청', unavailable:'판정 없음', no_matching_cutoff:'동일 시점 판정 없음', evaluated:'평가 기록 있음', unapproved_candidate:'연구용 미승인'};
  const source = {legacy:'기존 모델',augmented:'증강 모델',unavailable:'확률 미산출'};
  const validate=FiaContract.validatePreview;
  const yes = v => v === null ? '미확인' : v === true ? '예' : '아니오';
  const pct = v => v === null ? '—' : (100*v).toFixed(1)+'%';
  const own = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
  const label = (obj,key) => own(obj,key) ? obj[key] : '미확인';
  const stamp = v => new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date(v))+' KST';
  let data = null, index = 0, loadId = 0, dataOrigin='file';
  const bands={very_high:'VERY HIGH',high:'HIGH',medium:'MEDIUM',low:'LOW',very_low:'VERY LOW',unknown:'미확인'};
  const relative=r=>label(bands,FiaContract.relativeBand(r?.relative_percentile??null));
  const strength={high:'강',low:'약'};
  const methods={range_shift:'가격 범위',standardized:'표준화 추세',slope:'회귀 기울기'};
  function renderSub(prefix,r){
    const sub=r?.research_regime_sub, ok=sub?.status==='unapproved_candidate';
    const dec=v=>typeof v==='number'&&Number.isFinite(v)?v.toFixed(3):'—';
    const rg=v=>v==='bullish'?'up':v==='bearish'?'down':'';
    set(prefix+'sub-base',label(regime,r?.research_regime_candidate),rg(r?.research_regime_candidate));
    set(prefix+'sub-candidate',ok?label(regime,sub.sub_regime):'—',ok?rg(sub.sub_regime):'');
    set(prefix+'sub-persistence',ok?label(grade,sub.persistence_grade):'—');
    set(prefix+'sub-vol',ok?label(strength,sub.volatility_strength):'—');
    set(prefix+'sub-er',dec(ok?sub.er:null));
    set(prefix+'sub-er5',dec(ok?sub.er5:null));
    set(prefix+'sub-er20',dec(ok?sub.er20:null));
    set(prefix+'sub-rv',pct(ok?sub.annualized_volatility:null));
    set(prefix+'sub-rv-ref',pct(ok?sub.volatility_median:null));
    set(prefix+'sub-status',ok?'연구용 미승인 · '+label(methods,sub.sub_method):sub?'서브 레짐 산출 불가':'서브 레짐 미전송','note');
  }
  function renderMarketFactors(r){
    const body=$('market-factors');body.replaceChildren();
    if(!r)return;
    const fs=diagnostics?.rows[data.rows.length-1]?.factors;
    const names=Object.keys(r).filter(k=>k.startsWith('weight:')).map(k=>k.slice(7)).sort();
    for(const name of names){
      const f=fs?.find(v=>v.factor_id===name);
      const tr=document.createElement('tr');
      for(const v of [name,'미전송',typeof f?.correlation==='number'?f.correlation.toFixed(3):'—']){
        const td=document.createElement('td');td.textContent=v;tr.append(td);
      }
      body.append(tr);
    }
  }
  function renderMarketPreview(){
    if(!embedded)return;
    const r=data?.rows[data.rows.length-1];
    $('market-values').hidden=!r;
    $('market-empty').hidden=Boolean(r);
    set('market-regime',label(regime,r?.regime),r?.regime==='bullish'?'up':r?.regime==='bearish'?'down':'');
    set('market-regime-status',r?label(status,r.regime_status):'','note');
    set('market-risk',label(risk,r?.risk));
    set('market-status',r?data.target_id.toUpperCase()+' · '+stamp(r.decision_at)+' · '+(dataOrigin==='server'?'서버 수신 연구 결과':'파일 최신 판단'):'연구 파일 미연동','note');
    set('market-direction',r?.direction===1?'상승':r?.direction===-1?'하락':r?'판단 유보':'—',r?.direction===1?'up':r?.direction===-1?'down':'');
    set('market-probability',pct(r?.effective_probability??null));
    set('market-grade',label(grade,r?.absolute_grade));
    set('market-candidate',label(regime,r?.research_regime_candidate),r?.research_regime_candidate==='bullish'?'up':r?.research_regime_candidate==='bearish'?'down':'');
    renderSub('market-',r);
    set('market-relative',relative(r));
    renderMarketFactors(r);
    const sub=r?.research_regime_sub;
    const parts=r?['기본 '+label(regime,r.research_regime_candidate),sub?.status==='unapproved_candidate'?'보조 '+label(regime,sub.sub_regime)+' · 지속성 '+label(grade,sub.persistence_grade)+' · 변동성 '+label(strength,sub.volatility_strength):'서브 진단 없음','종가 방향 '+(r.direction===1?'상승':r.direction===-1?'하락':'유보')]:[];
    set('market-conclusion',parts.join(' / ')||'—','note');
  }
  function setDashboard(visible){
    $('dashboard').hidden=!visible;
    if(embedded){
      for(const id of ['factor','validation']){
        $(id+'-dashboard').hidden=!visible;
        $(id+'-empty').hidden=visible;
      }
      renderMarketPreview();
    }
  }
  function chart() {
    const svg=$('history'), ns='http://www.w3.org/2000/svg', rows=data.rows.slice(Math.max(0,index-119),index+1);
    svg.replaceChildren();
    const add=(tag,attrs)=>{const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);svg.append(node);return node;};
    const colors={bullish:'#13745b',bearish:'#b52c42',sideways:'#8a5a0a'};
    const w=552/rows.length, x=i=>40+w*(i+.5), y=p=>10+110*(1-p);
    rows.forEach((r,i)=>add('rect',{x:40+w*i,y:10,width:w,height:110,fill:label(colors,r.research_regime_candidate)==='미확인'?'#526276':colors[r.research_regime_candidate],opacity:.18}));
    for(const p of [0,.5,1]) {add('line',{x1:40,x2:592,y1:y(p),y2:y(p),stroke:'#9fb1c6','stroke-opacity':.35});const t=add('text',{x:2,y:y(p)+4,fill:'#526276','font-size':10});t.textContent=Math.round(100*p)+'%';}
    let last=null;
    rows.forEach((r,i)=>{const p=r.effective_probability;if(p===null){last=null;return;}if(last!==null)add('line',{x1:x(last.i),y1:y(last.p),x2:x(i),y2:y(p),stroke:'#17263a','stroke-width':1.7});add('circle',{cx:x(i),cy:y(p),r:rows.length>30?1:2,fill:'#17263a'});last={i,p};});
  }
  let diagnostics=null, diagnosticLoadId=0;
  function resetDiagnostics(){
    diagnosticLoadId++;diagnostics=null;$('diagnosticFile').value='';
    $('diagnosticPanel').hidden=true;set('diagnosticStatus','진단 파일 미연동','muted');
  }
  function renderDiagnostics(){
    if(embedded)renderMarketPreview();
    $('diagnosticPanel').hidden=!diagnostics||!data;
    if(!diagnostics||!data)return;
    const f=diagnostics.rows[index].factors.find(v=>'weight:'+v.factor_id===$('factorPick').value);
    if(!f){$('diagnosticPanel').hidden=true;return;}
    const num=v=>v===null?'—':v.toFixed(3);
    const signed=v=>(v>0?'+':'')+v.toFixed(3);
    const states={reversal:'방향 반전',breakdown:'결합 붕괴',formation:'결합 형성',strengthening:'강화',weakening:'약화',stable:'안정',weak:'약함'};
    set('nativeCorr',num(f.correlation));set('nativeReliability',pct(f.reliability));
    set('nativeFactor',f.factor_id+' · '+data.rows[index].context+' · '+stamp(data.rows[index].decision_at),'muted');
    const tbody=$('nativeWindows');tbody.replaceChildren();
    if(!f.windows.length){
      const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=7;td.textContent='해당 시점의 구간별 진단값 없음';tr.append(td);tbody.append(tr);
    }
    for(const w of f.windows){
      const tr=document.createElement('tr');
      for(const v of [w.window,num(w.correlation),num(w.previous_correlation),signed(w.delta),pct(w.reliability),w.current_pairs+'/'+w.previous_pairs,states[w.state]]){
        const td=document.createElement('td');td.textContent=v;tr.append(td);
      }
      tbody.append(tr);
    }
  }
  $('diagnosticFile').addEventListener('change',async e=>{
    const current=++diagnosticLoadId,base=data;
    diagnostics=null;renderDiagnostics();
    const file=e.target.files[0];
    if(!file){set('diagnosticStatus','진단 파일 미연동','muted');return;}
    try{
      if(!base)throw Error('리플레이 파일을 먼저 불러오세요.');
      if(file.size>50*1024*1024)throw Error('50MB 이하 JSON만 지원합니다.');
      const parsed=FiaFactorDiagnostics.validate(JSON.parse(await file.text()),base);
      if(current!==diagnosticLoadId||base!==data)return;
      diagnostics=parsed;set('diagnosticStatus','동일 실행 진단 '+parsed.row_count+'개 연결 완료 (출처 미검증)','muted');
      renderDiagnostics();
    }catch(err){if(current===diagnosticLoadId){diagnostics=null;renderDiagnostics();set('diagnosticStatus','연결 실패: '+err.message,'muted');}}
  });
  function factorHistory() {
    if(!data)return;
    const period=Number($('factorPeriod').value);
    const h=FiaFactorHistory.summarize(data.rows,index,period);
    const pick=$('factorPick'), prior=pick.value;
    if(!h.factors.length)return;
    const keys=h.factors.map(f=>f.key).sort();
    if(JSON.stringify(Array.from(pick.options,o=>o.value))!==JSON.stringify(keys)){
      pick.replaceChildren();
      keys.forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=k.slice(7);pick.append(o);});
      pick.value=keys.includes(prior)?prior:h.factors[0].key;
    }
    const selected=h.factors.find(f=>f.key===pick.value)||h.factors[0];
    renderDiagnostics();
    set('factorCoverage',h.count+' / '+period+'개 관측치 · '+stamp(h.rows[0].decision_at)+' ~ '+stamp(h.rows[h.count-1].decision_at),'muted');
    const body=$('factorTable');body.replaceChildren();
    for(const f of h.factors){
      const tr=document.createElement('tr');
      const delta=f.delta===null?'—':(f.delta>0?'+':'')+(f.delta*100).toFixed(1)+'%p';
      for(const value of [f.key.slice(7),pct(f.now),pct(f.mean),delta]){
        const td=document.createElement('td');td.textContent=value;tr.append(td);
      }
      body.append(tr);
    }
    const svg=$('factorTrend'),ns='http://www.w3.org/2000/svg';
    svg.replaceChildren();
    const add=(tag,attrs)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);return n;};
    const y=v=>10+125*(1-v),x=i=>h.count===1?318:42+552*i/(h.count-1);
    for(const v of [0,.25,.5,.75,1]){
      add('line',{x1:42,x2:594,y1:y(v),y2:y(v),stroke:'#9fb1c6','stroke-opacity':.3});
      const t=add('text',{x:2,y:y(v)+4,fill:'#526276','font-size':10});t.textContent=Math.round(v*100)+'%';
    }
    let last=null;
    selected.values.forEach((v,i)=>{
      if(v===null){last=null;return;}
      if(last!==null)add('line',{x1:x(last.i),y1:y(last.v),x2:x(i),y2:y(v),stroke:'#13745b','stroke-width':2});
      add('circle',{cx:x(i),cy:y(v),r:h.count>30?1:2.5,fill:'#13745b'});last={i,v};
    });
  }
  let performance=null, performanceLoadId=0;
  function resetPerformance(){
    performanceLoadId++;performance=null;$('performanceFile').value='';
    $('performancePanel').hidden=true;set('performanceStatus','성과 파일 미연동','muted');
  }
  function renderPerformance(){
    $('performancePanel').hidden=!performance||!data;
    if(!performance||!data)return;
    const full=$('evaluationCutoff').value==='full',cutoff=full?data.as_of:data.rows[index].decision_at;
    const s=FiaPerformance.summarize(data,performance,cutoff,$('performanceRegime').value),t=s.total;
    const fmt=v=>v===null?'—':v.toFixed(4);
    set('performanceScope',(full?'전체 산출물 컷오프':'선택 판단 시점')+' · '+stamp(cutoff),'muted');
    set('performanceAccuracy',pct(t.accuracy));set('performanceCoverage',pct(t.coverage));
    set('performanceSamples',t.scored+' / '+t.hits);set('performanceBrier',fmt(t.brier));
    set('performanceCounts','전체 '+t.total+' · 성숙 '+t.matured+' · 미성숙/누락 '+t.pending+' · 성숙 유보 '+t.abstain+' · 확률 평가 '+t.probCount+' · 평가 표본 중 보합 '+t.flat,'muted');
    const historyGrade=$('historyGrade').value||'all',limit=Number($('historyLimit').value||20);
    const h=FiaPerformance.history(data,performance,cutoff,{grade:historyGrade,limit});
    set('outcomeHistoryScope',h.matched+'건 중 최근 '+h.records.length+'건 · '+stamp(cutoff),'muted');
    const historyBody=$('outcomeHistoryRows');historyBody.replaceChildren();
    const dir=v=>v===1?'상승':v===-1?'하락':v===0?'보합':'—';
    const gradeNames={high:'HIGH',medium:'MID',low:'LOW',unknown:'미확인'};
    const outcomeNames={hit:'적중',miss:'오답',pending:'미평가',abstain:'유보'};
    for(const r of h.records){
      const tr=document.createElement('tr');
      const values=[stamp(r.decision_at).replace(' KST',''),r.direction===null?'판단 유보':dir(r.direction),gradeNames[r.grade],pct(r.probability),dir(r.realized),outcomeNames[r.status]];
      values.forEach((v,i)=>{const td=document.createElement('td');td.textContent=v;if(i===5)td.className='outcome-'+r.status;tr.append(td);});
      historyBody.append(tr);
    }
    if(!h.records.length){const tr=document.createElement('tr'),td=document.createElement('td');td.textContent='조건에 맞는 기록 없음';td.setAttribute('colspan','6');tr.append(td);historyBody.append(tr);}
    const bench=$('performanceBenchmarks');bench.replaceChildren();
    for(const [name,v] of [['FIA',t.accuracy],['항상 상승',t.alwaysUp],['항상 하락',t.alwaysDown]]){
      const row=document.createElement('div');row.className='factor';
      const title=document.createElement('span');title.textContent=name;
      const track=document.createElement('div');track.className='track';
      if(v!==null){const fill=document.createElement('div');fill.className='fill';fill.style.width=(v*100)+'%';track.append(fill);}
      const val=document.createElement('span');val.className='value';val.textContent=pct(v);row.append(title,track,val);bench.append(row);
    }
    function table(id,group,names,sourceTable=false){
      const body=$(id);body.replaceChildren();
      for(const [k,v] of Object.entries(group)){
        const tr=document.createElement('tr');
        const cells=sourceTable?[names[k],v.probCount,pct(v.meanProbability),pct(v.probAccuracy),fmt(v.brier)]:[names[k],v.matured,v.scored,...(id==='performanceGradeRows'?[v.hits+' / '+(v.scored-v.hits)]:[]),pct(v.accuracy),pct(v.coverage)];
        for(const value of cells){const td=document.createElement('td');td.textContent=value;tr.append(td);}body.append(tr);
      }
    }
    const paired=FiaPerformance.pairedBenchmark(data,performance,cutoff);
    $('ndxBenchmarkPanel').hidden=!paired;
    const ndxBody=$('ndxGradeRows');ndxBody.replaceChildren();
    set('ndxBenchmarkStatus',paired?'연구용 · 공통 평가 표본 기준':'나스닥 대조군 미산출 · v2 성과 파일 필요','muted');
    if(paired){
      const b=paired.total,delta=v=>v===null?'—':(v>0?'+':'')+(100*v).toFixed(2)+'%p';
      set('ndxFiaAccuracy',pct(b.fiaAccuracy));set('ndxAccuracy',pct(b.ndxAccuracy));
      set('ndxDifference',delta(b.difference),b.difference>0?'up':b.difference<0?'down':'');
      set('ndxCoverage',b.paired+' / '+b.fiaScored+' ('+pct(b.pairedCoverage)+')');
      for(const [k,v] of Object.entries(paired.grade)){
        const tr=document.createElement('tr');
        for(const value of [gradeNames[k],v.paired+' / '+v.fiaScored,pct(v.fiaAccuracy),pct(v.ndxAccuracy),delta(v.difference),v.fiaOnly+' / '+v.ndxOnly]){
          const td=document.createElement('td');td.textContent=value;tr.append(td);
        }ndxBody.append(tr);
      }
    }
    table('performanceRegimeRows',s.regime,{bullish:'상승장',sideways:'횡보장',bearish:'하락장',unknown:'미확인'});
    table('performanceGradeRows',s.grade,{high:'상',medium:'중',low:'하',unknown:'미확인'});
    table('performanceSourceRows',s.sources,{legacy:'기존',augmented:'증강',unavailable:'미산출'},true);
  }
  $('performanceFile').addEventListener('change',async e=>{
    const current=++performanceLoadId,base=data;performance=null;renderPerformance();
    const file=e.target.files[0];
    if(!file){set('performanceStatus','성과 파일 미연동','muted');return;}
    try{
      if(!base)throw Error('리플레이 파일을 먼저 불러오세요.');
      if(file.size>50*1024*1024)throw Error('50MB 이하 JSON만 지원합니다.');
      const parsed=FiaPerformance.validate(JSON.parse(await file.text()),base);
      if(current!==performanceLoadId||base!==data)return;
      performance=parsed;set('performanceStatus','성과 라벨 '+parsed.row_count+'개 연결 완료 (출처 미검증)','muted');renderPerformance();
    }catch(err){if(current===performanceLoadId){performance=null;renderPerformance();set('performanceStatus','연결 실패: '+err.message,'muted');}}
  });
  $('evaluationCutoff').addEventListener('change',renderPerformance);
  $('historyGrade').addEventListener('change',renderPerformance);
  $('historyLimit').addEventListener('change',renderPerformance);
  $('performanceRegime').addEventListener('change',renderPerformance);
  let model=null,modelLoadId=0;
  function resetModel(){
    modelLoadId++;model=null;$('modelFile').value='';
    $('modelPanel').hidden=true;set('modelStatus','모형 진단 파일 미연동','muted');
  }
  function renderModel(){
    $('modelPanel').hidden=!model||!data;
    if(!model||!data)return;
    const r=model.rows[index];
    set('modelFiaUp',pct(r.fia_up));set('modelDvsUp',pct(r.dvs_up));set('modelCovUp',pct(r.covariance_up));
    set('modelRouting',pct(r.independent_fraction)+' / '+pct(r.buffer_fraction));
    const fb=$('modelFactorRows');fb.replaceChildren();
    for(const f of [...r.factors].sort((a,b)=>b.mean_weight-a.mean_weight)){
      const tr=document.createElement('tr');
      for(const v of [f.factor_id,pct(f.selection_probability),pct(f.weight_q05)+' — '+pct(f.weight_q95),pct(f.mean_weight)]){
        const td=document.createElement('td');td.textContent=v;tr.append(td);
      }
      fb.append(tr);
    }
    const cb=$('modelChangeRows');cb.replaceChildren();
    set('modelChangeStatus',r.change===null?'변화점 모형 결과 없음':'결합 집단 및 개별 팩터 진단','muted');
    if(r.change!==null){
      for(const [name,s] of [['결합: '+r.change.joint.factor_ids.join(', '),r.change.joint],...r.change.pairs.map(p=>[p.factor_ids[0],p])]){
        const tr=document.createElement('tr');
        for(const v of [name,pct(s.recent_reset),pct(s.older_reset),pct(s.no_recent_reset),pct(s.outlier_probability),pct(s.dropped_mass),s.updates,s.last_matured_at===null?'—':stamp(s.last_matured_at)]){
          const td=document.createElement('td');td.textContent=v;tr.append(td);
        }
        cb.append(tr);
      }
    }
  }
  $('modelFile').addEventListener('change',async e=>{
    const current=++modelLoadId,base=data;model=null;renderModel();
    const file=e.target.files[0];
    if(!file){set('modelStatus','모형 진단 파일 미연동','muted');return;}
    try{
      if(!base)throw Error('리플레이 파일을 먼저 불러오세요.');
      if(file.size>50*1024*1024)throw Error('50MB 이하 JSON만 지원합니다.');
      const parsed=FiaModelDiagnostics.validate(JSON.parse(await file.text()),base);
      if(current!==modelLoadId||base!==data)return;
      model=parsed;set('modelStatus','모형 진단 '+parsed.row_count+'개 연결 완료 (출처 미검증)','muted');renderModel();
    }catch(err){if(current===modelLoadId){model=null;renderModel();set('modelStatus','연결 실패: '+err.message,'muted');}}
  });
  let researchPackage=null;
  function resetIntegrity(){
    researchPackage=null;
    for(const id of ['diagnosticFile','performanceFile','modelFile'])$(id).disabled=false;
    $('integrityPackage').hidden=true;set('integrityMode','개별 파일 모드 · 해시 미검증','muted');
  }
  function renderIntegrity(){
    $('integrityPackage').hidden=!researchPackage||!data;
    if(!researchPackage||!data)return;
    const p=researchPackage,s=FiaResearchPackage.summarize(p,index),meta=p.source;
    set('integrityMode','통합 패키지 모드 · 내부 무결성 검사 통과','muted');
    set('integrityHashes',p.verifiedEntries+' / 6');
    set('integritySource',['모형 버전: '+meta.model_version,'입력 SHA-256 (제공자 진술): '+meta.input_sha256,'원본 manifest SHA-256 (제공자 진술): '+meta.integrated_manifest_sha256].join(' | '),'ids');
    set('integrityScope','선택 판단 시점까지 '+stamp(data.rows[index].decision_at),'muted');
    const tbody=$('integrityRows');tbody.replaceChildren();
    for(const [name,value] of [['판단 기록',s.count],['적중 확률 미산출',s.missingProbability],['판단 유보',s.abstained],['정식 레짐 미산출',s.missingRegistered],['연구용 레짐 미산출',s.missingResearch],['팩터 상관 미산출 / 전체',s.missingCorrelation+' / '+s.factorSlots],['FIA 상승 투표 미산출',s.missingModel],['성숙 결과',s.matured],['미성숙 또는 누락 결과',s.count-s.matured]]){
      const tr=document.createElement('tr');
      for(const v of [name,value]){const td=document.createElement('td');td.textContent=v;tr.append(td);}
      tbody.append(tr);
    }
  }
  function render(i) {
    if(!data)return;
    index=Math.max(0,Math.min(data.rows.length-1,Number(i)));
    const r=data.rows[index];
    $('date').value=String(index);$('slider').value=String(index);$('prev').disabled=index===0;$('next').disabled=index===data.rows.length-1;
    set('position',(index+1)+' / '+data.rows.length+' · '+stamp(r.decision_at));
    if(embedded)for(const id of ['factor','validation'])set(id+'-selection',data.target_id.toUpperCase()+' · '+stamp(r.decision_at)+' · '+(index+1)+' / '+data.rows.length,'muted');
    set('scope',data.target_id+' · 데이터 컷오프 '+stamp(data.as_of),'muted');
    const cls=v=>v==='bullish'?'up':v==='bearish'?'down':v==='sideways'?'flat':'';
    set('candidate',label(regime,r.research_regime_candidate),cls(r.research_regime_candidate));
    set('candidateStatus',label(status,r.research_regime_status),'muted');
    set('direction',r.direction===1?'상승':r.direction===-1?'하락':'판단 유보',r.direction===1?'up':r.direction===-1?'down':'');
    set('probability',pct(r.effective_probability));set('source',label(source,r.probability_source),'muted');
    set('grade',label(grade,r.absolute_grade));set('relative',relative(r)+' · 상대 백분위 '+pct(r.relative_percentile),'muted');
    renderSub('',r);
    set('regime',label(regime,r.regime),cls(r.regime));set('regimeStatus',label(status,r.regime_status),'muted');
    set('risk',label(risk,r.risk));set('predictability',label(grade,r.regime_predictability));
    set('forced',yes(r.regime_forced_low)+' / '+yes(r.regime_review));set('transition','전환 증거 확인: '+yes(r.regime_transition_evidence_confirmed)+' · 전환 대기: '+yes(r.regime_transition_pending),'muted');
    const factors=$('factors');factors.replaceChildren();
    Object.keys(r).filter(k=>k.startsWith('weight:')).sort((a,b)=>r[b]-r[a]||a.localeCompare(b)).forEach(k=>{
      const row=document.createElement('div');row.className='factor';const name=document.createElement('span');name.textContent=k.slice(7);
      const track=document.createElement('div');track.className='track';const fill=document.createElement('div');fill.className='fill';fill.style.width=Math.min(100,100*r[k])+'%';track.append(fill);
      const val=document.createElement('span');val.className='value';val.textContent=pct(r[k]);row.append(name,track,val);factors.append(row);
    });
    set('ids',['Prediction run: '+r.prediction_run_id,'Record: '+r.record_id,'Combined: '+r.combined_content_id,'Preview: '+r.preview_content_id,'CSV SHA-256 ('+(researchPackage?'검증':'미검증')+'): '+data.csv_sha256].join(' | '),'ids');
    chart();
    factorHistory();
    renderPerformance();
    renderModel();
    renderIntegrity();
  }
  const MAX_BYTES=50*1024*1024;
  async function prepare(input, requirePackage=false){
    const packed=input&&input.schema_version==='fia.research.package.v1';
    if(requirePackage&&!packed)throw Error('통합 연구 패키지 필요');
    const pack=packed?await FiaResearchPackage.unpack(input,{preview:validate,factors:FiaFactorDiagnostics.validate,performance:FiaPerformance.validate,model:FiaModelDiagnostics.validate}):null;
    return {pack,parsed:pack?pack.preview:validate(input)};
  }
  function install(prepared,origin){
    const previous=data?.rows[index],previousLatest=data&&index===data.rows.length-1;
    const {pack,parsed}=prepared;
    resetDiagnostics();resetPerformance();resetModel();resetIntegrity();
    data=parsed;dataOrigin=origin;
    if(pack){
      researchPackage=pack;diagnostics=pack.factors;performance=pack.performance;model=pack.model;
      for(const id of ['diagnosticFile','performanceFile','modelFile'])$(id).disabled=true;
      set('diagnosticStatus','통합 패키지에서 연결됨','muted');set('performanceStatus','통합 패키지에서 연결됨','muted');set('modelStatus','통합 패키지에서 연결됨','muted');
    }
    const select=$('date');select.replaceChildren();const fragment=document.createDocumentFragment();
    data.rows.forEach((r,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=stamp(r.decision_at);fragment.append(opt);});
    select.append(fragment);$('slider').max=String(data.rows.length-1);setDashboard(true);
    set('status',data.rows.length+'개 연구 레코드 로드 완료 '+(pack?'(패키지 해시 및 범위 확인, 출처 미인증)':'(형식 확인, 출처 미검증)'));
    const retained=origin==='server'&&!previousLatest&&previous?data.rows.findIndex(r=>r.record_id===previous.record_id):-1;
    render(retained>=0?retained:data.rows.length-1);
  }
  let sync=null, syncTimer=null, syncGeneration=0, pending=null;
  function syncStatus(message){
    if(!embedded)return;
    set('syncStatus',message,'muted');set('market-sync',message,'note');
  }
  function stopSync(){
    syncGeneration++;sync=null;pending?.abort();pending=null;
    if(syncTimer!==null){window.clearInterval(syncTimer);syncTimer=null;}
    if(embedded){$('syncToken').value='';$('syncStart').disabled=false;$('syncNow').disabled=true;$('syncStop').disabled=true;syncStatus(dataOrigin==='server'&&data?'자동 연동 중지 · 마지막 수신 자료':'자동 연동 꺼짐');}
  }
  async function readBounded(response){
    const declared=response.headers.get('Content-Length');
    if(declared!==null&&Number(declared)>MAX_BYTES)throw Error('50MB 초과');
    if(!response.body?.getReader)throw Error('스트리밍 응답 필요');
    const reader=response.body.getReader();let size=0;const decoder=new TextDecoder('utf-8',{fatal:true});let chunks=[];
    try{
      for(;;){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;
        if(size>MAX_BYTES){await reader.cancel();throw Error('50MB 초과');}chunks.push(decoder.decode(value,{stream:true}));}
      chunks.push(decoder.decode());return chunks.join('');
    }finally{reader.releaseLock();}
  }
  async function refreshSync(){
    if(!sync||pending)return;
    const config=sync,generation=syncGeneration,controller=new AbortController();
    pending=controller;const timeout=window.setTimeout(()=>controller.abort(),20000);
    $('syncNow').disabled=true;
    try{
      const response=await window.fetch(config.url+'/api/v1/research/latest',{method:'GET',headers:{Accept:'application/json',Authorization:'Bearer '+config.token},cache:'no-store',credentials:'omit',redirect:'error',signal:controller.signal});
      if(!response.ok)throw Error('HTTP '+response.status);
      const raw=await readBounded(response);
      if(generation!==syncGeneration)return;
      if(raw!==config.lastRaw){
        const prepared=await prepare(JSON.parse(raw),true);
        if(generation!==syncGeneration)return;
        if(prepared.parsed.target_id!=='kospi')throw Error('KOSPI 연구 대상 불일치');
        if(config.cutoff&&FiaContract.time(prepared.parsed.as_of)<=FiaContract.time(config.cutoff))throw Error('이전 또는 동일 컷오프 변경');
        loadId++;install(prepared,'server');config.lastRaw=raw;config.cutoff=prepared.parsed.as_of;
      }
      syncStatus('자동 연동 · 마지막 확인 '+stamp(new Date().toISOString())+' · 연구 자료');
    }catch(err){if(generation===syncGeneration)syncStatus('자동 연동 오류 · '+(err.name==='AbortError'?'응답 시간 초과':err.message)+' · '+(data?'기존 자료 유지':'수신 자료 없음'));}
    finally{window.clearTimeout(timeout);if(pending===controller){pending=null;if(sync)$('syncNow').disabled=false;}}
  }
  if(embedded){
    $('syncStart').addEventListener('click',async()=>{
      try{
        const url=new URL($('syncUrl').value.trim()),token=$('syncToken').value.trim();
        if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||token.length<32||!/^[\x21-\x7e]+$/.test(token))throw Error('HTTPS 기본 주소 및 접근 토큰 확인');
        stopSync();loadId++;sync={url:url.origin,token,lastRaw:null,cutoff:null};$('syncStart').disabled=true;$('syncStop').disabled=false;
        syncStatus('자동 연동 시작 · 서버 확인 중');syncTimer=window.setInterval(refreshSync,60000);await refreshSync();
      }catch(err){syncStatus('연동 설정 오류 · '+err.message);}
    });
    $('syncNow').addEventListener('click',refreshSync);
    $('syncStop').addEventListener('click',stopSync);
  }
  if(embedded){
    const field=id=>document.getElementById(id);
    const status=message=>{field('feedbackStatus').textContent=message;};
    function feedbackPayload(){
      const category=field('feedbackCategory').value,rating=Number(field('feedbackRating').value),message=field('feedbackMessage').value.trim();
      if(!['market','fia','factor','validation','derivatives','general'].includes(category)||!Number.isInteger(rating)||rating<1||rating>5||message.length>1000)throw Error('평가 대상과 만족도를 선택하십시오.');
      return {category,rating,message};
    }
    let sending=false;
    field('feedbackSend').addEventListener('click',async()=>{
      if(sending)return;
      let timeout,controller;
      try{
        const payload=feedbackPayload();
        if(!sync)throw Error('연구 서버 미연결 · JSON 내보내기 이용');
        const config=sync;
        sending=true;field('feedbackSend').disabled=true;
        controller=new AbortController();timeout=window.setTimeout(()=>controller.abort(),15000);
        const res=await window.fetch(config.url+'/api/v1/research/feedback',{method:'POST',headers:{Authorization:'Bearer '+config.token,'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),credentials:'omit',redirect:'error',cache:'no-store',signal:controller.signal});
        if(res.status!==201)throw Error('HTTP '+res.status);
        const receipt=await res.json();
        if(!receipt||typeof receipt.receipt_id!=='string'||!/^[a-f0-9]{32}$/.test(receipt.receipt_id))throw Error('접수 확인 불가');
        status('접수 완료 · '+receipt.receipt_id);
      }catch(err){status('접수 미확인 · '+(err.name==='AbortError'?'응답 시간 초과':err.message));}
      finally{if(timeout!==undefined)window.clearTimeout(timeout);sending=false;field('feedbackSend').disabled=false;}
    });
    field('feedbackDownload').addEventListener('click',()=>{
      try{
        const payload=feedbackPayload();
        const blob=new Blob([JSON.stringify({schema_version:'k200.ux.feedback.v1',...payload},null,2)],{type:'application/json'});
        const url=URL.createObjectURL(blob),a=document.createElement('a');
        a.href=url;a.download='k200-beta-feedback.json';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
        status('JSON 내보내기 · 서버 전송 없음');
      }catch(err){status(err.message);}
    });
  }
  $('file').addEventListener('change',async e=>{
    if(embedded)stopSync();
    const current=++loadId;data=null;dataOrigin='file';setDashboard(false);resetDiagnostics();resetPerformance();resetModel();resetIntegrity();
    const file=e.target.files[0];if(!file){set('status','파일을 선택하세요.');return;}
    try{
      if(file.size>MAX_BYTES)throw Error('50MB 이하의 JSON 파일만 지원합니다.');
      const prepared=await prepare(JSON.parse(await file.text()));
      if(current!==loadId)return;
      install(prepared,'file');
    }catch(err){if(current===loadId){data=null;setDashboard(false);resetDiagnostics();resetPerformance();resetModel();resetIntegrity();set('status','불러오기 실패: '+err.message);}}
  });
  $('factorPeriod').addEventListener('change',factorHistory);$('factorPick').addEventListener('change',factorHistory);
  $('date').addEventListener('change',e=>render(e.target.value));$('slider').addEventListener('input',e=>render(e.target.value));
  $('prev').addEventListener('click',()=>render(index-1));$('next').addEventListener('click',()=>render(index+1));
})();
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {webcrypto}=require('node:crypto');
if(!globalThis.crypto)globalThis.crypto=webcrypto;
const C=require('../fia-sector-contract.js'),F=require('../fia-contract.js');
const h='a'.repeat(64),day='2026-01-05',decision=day+'T08:00:00Z',md=day+'T00:00:00Z';
const scope={schema_version:'fia.sector.companion.v1',data_mode:'research',research_only:true,as_of:decision,prediction_run_id:h,market_sha256:h,context_market:'KOSPI',classification_system:'KRX',classification_level:'industry',provenance:'caller_attested',kind:'user'};
function row(id,rank,rs,flow,foreignRank,instRank,lag){
  return {schema_version:'fia.sector.output.v1',data_mode:'research',sector_id:id,horizon:1,anchor:'2026-01-02',end:day,decision_at:decision,classification_system:'KRX',classification_level:'industry',weighting:'free_float',composition_id:h,price_basis:'adjusted_close',formula_version:'fia-s-rs-v1',relative_strength:rs,relative_strength_rank:rank,foreign_net_buy_krw:flow,foreign_rank:foreignRank,institution_net_buy_krw:flow,institution_rank:instRank,positive_count_ratio:.5,positive_float_cap_ratio:.6,leader_laggard_gap:null,changes:lag?{'5':{sector_id:id,current:rs,previous:0,change:rs,rank,horizon:1,lag:5,weighting:'free_float',composition_changed:true}}:{}};
}
const fixture={...scope,regime_links:[{sector_decision_at:decision,context_market:'KOSPI',source:'preview',market_decision_at:md,available_at:md,source_id:h,market_record_id:h,methodology_id:'synthetic',regime:'bullish',status:'unapproved_candidate'}],rows:[row('tech',1,.04,'-100000000',2,2,true),row('industrial',2,-.02,'200000000',1,1,false)]};
async function pack(p){const utf8=JSON.stringify(p);return JSON.stringify({schema_version:'fia.sector.user.transport.v1',data_mode:'research',research_only:true,entry:{sha256:await C.digest(utf8),utf8}});}
(async()=>{
  const file=await pack(fixture);
  assert.deepEqual(await C.unpack(file),fixture);
  assert.equal(C.select(fixture,day,1,'foreign_rank')[0].sector_id,'industrial');
  assert.equal(C.select(fixture,day,1,'change',5)[1].sector_id,'industrial');
  for(const mutate of [p=>p.rows[0].outcome=.1,p=>p.rows[0].relative_strength_rank=2,p=>p.rows[0].changes['5'].change=.5,p=>p.regime_links[0].available_at='2026-01-06T00:00:00Z',p=>p.regime_links=[],p=>p.rows[0].foreign_net_buy_krw='NaN',p=>p.rows[0].weighting='total_cap']){
    const p=structuredClone(fixture);mutate(p);assert.throws(()=>C.validate(p));
  }
  const bad=JSON.parse(file);bad.entry.utf8+=' ';await assert.rejects(()=>C.unpack(JSON.stringify(bad)));
  const html=fs.readFileSync(path.join(__dirname,'../fia-sector.html'),'utf8');
  assert(html.includes("connect-src 'none'"));
  assert(fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').includes('href="./fia-sector.html"'));
  class Node {
    constructor(){this.children=[];this.handlers={};this.attrs={};this.value='';this.hidden=false;this.disabled=false;this.textContent='';this.className='';this.files=[];}
    append(...nodes){this.children.push(...nodes);}
    replaceChildren(...nodes){this.children=nodes;}
    setAttribute(k,v){this.attrs[k]=v;}
    addEventListener(k,f){this.handlers[k]=f;}
    async fire(k){await this.handlers[k]();}
    querySelector(){return null;}
  }
  const els=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>[x[1],new Node()]));
  els.sort.value='relative_strength_rank';els.lag.value='5';els.workspace.hidden=true;
  const doc={getElementById:k=>els[k],createElement:()=>new Node()};
  const ctx={document:doc,FiaSectorContract:C,FiaContract:F,Intl,Date,console};
  vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../fia-sector.js'),'utf8'),ctx);
  els.sectorFile.files=[{size:Buffer.byteLength(file),text:async()=>file}];
  await els.sectorFile.fire('change');
  assert.equal(els.workspace.hidden,false);assert.equal(els.leader.textContent,'tech');assert.equal(els.rows.children.length,2);
  assert(els.contextLabel.textContent.includes('연구용 미승인'));assert.equal(els.detailGap.textContent,'—');
  els.sort.value='foreign_rank';await els.sort.fire('change');
  assert.equal(els.rows.children[0].children[0].children[0].textContent,'2. industrial');
  await els.rows.children[0].children[0].children[0].fire('click');assert.equal(els.detailName.textContent,'industrial');
  assert(els.changes.children.every(x=>x.children[1].textContent==='—'));
  els.marketFile.files=[{size:3,arrayBuffer:async()=>new Uint8Array([1,2,3]).buffer}];
  await els.marketFile.fire('change');assert(els.marketStatus.textContent.includes('불일치'));
  els.sectorFile.files=[{size:3,text:async()=>'bad'}];await els.sectorFile.fire('change');assert.equal(els.workspace.hidden,true);assert(els.status.textContent.includes('실패')||els.status.textContent.includes('못했습니다'));
  console.log('Sector user contract and workspace interactions passed (synthetic DOM).');
})().catch(e=>{console.error(e);process.exitCode=1;});

const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
test('manual KIS check with no automatic fetch or key disclosure',async()=>{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const fields={};
  for(const id of ['kisResult','kisToken','kisCheck','kisGenerate','gateway']){
    assert.ok(html.includes('id="'+id+'"'));
    fields[id]={value:''};
  }
  let copied,clear,calls=0;
  const ctx={document:{getElementById:id=>fields[id]},crypto:require('node:crypto').webcrypto,AbortController,setTimeout,clearTimeout,
    navigator:{clipboard:{writeText:x=>{copied=x}}},window:{addEventListener:(k,f)=>{clear=f}},
    fetch:async(url,init)=>{
      calls++;
      assert.equal(url,'https://fia-kis.example.workers.dev/api/v1/dashboard');
      assert.equal(init.headers.Authorization,'Bearer '+copied);
      assert.equal(init.redirect,'error');
      if(calls>1)return Response.json({error:'auth',msg:'untrusted text'},{status:502});
      return Response.json({dataMode:'kis-snapshot',updated:new Date().toISOString(),
        quotes:{kospi:{source:'KIS',value:3210.01,pct:-1.2}}});
    }};
  vm.runInNewContext(fs.readFileSync(path.join(root,'kis-check.js'),'utf8'),ctx);
  await fields.kisGenerate.onclick();
  assert.match(copied,/^[a-f0-9]{64}$/);
  fields.gateway.value='https://fia-kis.example.workers.dev.evil.test';
  await fields.kisCheck.onclick();
  assert.equal(calls,0);
  fields.gateway.value='https://fia-kis.example.workers.dev/';
  await fields.kisCheck.onclick();
  assert.match(fields.kisResult.textContent,/3210.01.*-1.20%/);
  await fields.kisCheck.onclick();
  assert.match(fields.kisResult.textContent,/인증 요청 실패/);
  assert.ok(!fields.kisResult.textContent.includes('untrusted text'));
  ctx.fetch=async()=>Response.json({error:'auth',reason:'broker',http:403,code:'EGW00133',msg:'hidden'},{status:502});
  await fields.kisCheck.onclick();
  assert.equal(fields.kisResult.textContent,'한투 인증 거절 · HTTP 403 · EGW00133');
  clear(); assert.equal(fields.kisToken.value,'');
});

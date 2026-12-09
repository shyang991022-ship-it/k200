'use strict';
// Read-only summaries of exported FIA weights. No inference or correlation fit.
(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.FiaFactorHistory=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  const periods=[20,60,120];
  function summarize(rows,index,period){
    if(!Array.isArray(rows)||!Number.isInteger(index)||index<0||index>=rows.length||!periods.includes(period))throw Error('Invalid history selection');
    const current=rows[index], start=Math.max(0,index-period+1), window=rows.slice(start,index+1);
    const keys=Object.keys(current).filter(k=>k.startsWith('weight:')).sort();
    const weight=(r,k)=>typeof r[k]==='number'&&Number.isFinite(r[k])&&r[k]>=0&&r[k]<=1+1e-9?r[k]:null;
    const factors=keys.map(key=>{
      const now=weight(current,key), values=window.map(r=>weight(r,key));
      const prior=index>=period?weight(rows[index-period],key):null;
      const valid=values.filter(v=>v!==null);
      return {key,now,prior,delta:now===null||prior===null?null:now-prior,
        mean:window.length===period&&valid.length===period?valid.reduce((s,v)=>s+v,0)/period:null,
        values};
    }).sort((a,b)=>(b.now??-1)-(a.now??-1)||a.key.localeCompare(b.key));
    return {period,count:window.length,start,rows:window,factors};
  }
  return {summarize};
});

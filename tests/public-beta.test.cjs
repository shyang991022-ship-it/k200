'use strict';
const assert=require('node:assert/strict');
const {validate,accept}=require('../fia-public-beta.js');
const p={schema_version:'fia.public.beta.v1',data_mode:'historical_research',target_id:'kospi',horizon:1,
  as_of:'2020-01-01T00:00:00.000001+00:00',decision_at:'2020-01-01T00:00:00.000000+00:00',
  direction:1,probability:.7,absolute_grade:'medium',relative_grade:'high',base_regime:'sideways',
  sub_regime:null,persistence_grade:null,volatility_strength:null};
assert.equal(validate(p),p);
assert.deepEqual(accept(p,{...p}),p);
for(const patch of [{direction:0},{probability:2},{data_mode:'live'},{raw_quotes:[]},{target_id:'kospi200'},{decision_at:'2020-01-01T00:00:00.000002+00:00'},{base_regime:'__proto__'},{as_of:'2020-02-30T00:00:00.000000+00:00'}]){
  assert.throws(()=>validate({...p,...patch}));
}
assert.throws(()=>accept(p,{...p,probability:.8}));
assert.throws(()=>accept(p,{...p,as_of:'2020-01-01T00:00:00.000000+00:00'}));
const next=validate({...p,as_of:'2020-01-01T00:00:00.000002+00:00'});
assert.equal(accept(p,next),next);
console.log('public beta contract checks passed');

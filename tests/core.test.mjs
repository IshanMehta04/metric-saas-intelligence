import test from 'node:test';import assert from 'node:assert/strict';import {validate,bridge,cohorts} from '../core.mjs';
const data={months:['2026-01','2026-02','2026-03'],customers:[{id:'A',segment:'SMB',mrr:[100,120,0]},{id:'B',segment:'SMB',mrr:[0,50,40]},{id:'C',segment:'Enterprise',mrr:[200,0,200]}]};
test('classifies new, expansion, churn and reconciles',()=>{const [r]=bridge(data);assert.deepEqual([r.opening,r.closing,r.newMrr,r.expansion,r.churn,r.reconciles],[300,170,50,20,200,true])});
test('reactivation is distinct from new and contraction',()=>{const r=bridge(data)[1];assert.deepEqual([r.reactivation,r.newMrr,r.contraction,r.churn,r.closing,r.reconciles],[200,0,10,120,240,true])});
test('retention excludes new and reactivation',()=>{const r=bridge(data)[0];assert.equal(r.nrr,120/300);assert.equal(r.grr,100/300);assert.equal(r.logoChurn,.5)});
test('segment filter and zero denominator',()=>{assert.equal(bridge(data,'SMB')[0].closing,170);assert.equal(bridge(data,'unknown')[0].nrr,null)});
test('cohorts do not fill unobserved periods',()=>{const c=cohorts(data);assert.deepEqual(c[0].retention,[1,.5,.5]);assert.deepEqual(c[1].retention,[1,1,null])});
test('rejects malformed values and skipped months',()=>{assert.throws(()=>validate({...data,months:['2026-01','2026-03','2026-04']}));assert.throws(()=>validate({...data,customers:[{id:'x',segment:'SMB',mrr:[100,-1,0]}]}))});

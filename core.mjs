export function validate(data){
 if(!data||!Array.isArray(data.months)||data.months.length<2||!Array.isArray(data.customers)||!data.customers.length)throw Error('Provide at least two months and one customer');
 const months=data.months;let prev;
 for(const m of months){if(typeof m!=='string'||!/^\d{4}-(0[1-9]|1[0-2])$/.test(m))throw Error('Months must be YYYY-MM');const [y,n]=m.split('-').map(Number),index=y*12+n;if(prev!==undefined&&index!==prev+1)throw Error('Months must be contiguous and sorted');prev=index}
 const ids=new Set();
 for(const c of data.customers){if(!c||typeof c.id!=='string'||!c.id.trim()||ids.has(c.id)||typeof c.segment!=='string'||!c.segment.trim()||!Array.isArray(c.mrr)||c.mrr.length!==months.length||c.mrr.some(v=>!Number.isSafeInteger(v)||v<0||v>100000000))throw Error('Invalid customer or MRR: use unique IDs, segment and non-negative integer dollars for every month');ids.add(c.id)}
 return data;
}
export function bridge(data,segment=''){
 validate(data);const customers=data.customers.filter(c=>!segment||c.segment===segment);
 return data.months.slice(1).map((month,i)=>{let opening=0,closing=0,newMrr=0,reactivation=0,expansion=0,contraction=0,churn=0,openingLogos=0,lostLogos=0;
 for(const c of customers){let a=c.mrr[i],b=c.mrr[i+1];opening+=a;closing+=b;if(a>0)openingLogos++;if(!a&&b){if(c.mrr.slice(0,i).some(v=>v>0))reactivation+=b;else newMrr+=b}else if(a&&!b){churn+=a;lostLogos++}else if(b>a)expansion+=b-a;else if(b<a)contraction+=a-b}
 return {month,opening,closing,newMrr,reactivation,expansion,contraction,churn,net:closing-opening,nrr:opening?(opening+expansion-contraction-churn)/opening:null,grr:opening?(opening-contraction-churn)/opening:null,logoChurn:openingLogos?lostLogos/openingLogos:null,reconciles:opening+newMrr+reactivation+expansion-contraction-churn===closing}
 });
}
export function cohorts(data,segment=''){validate(data);const customers=data.customers.filter(c=>!segment||c.segment===segment);return data.months.map((month,i)=>{const group=customers.filter(c=>c.mrr.findIndex(v=>v>0)===i);return {month,size:group.length,retention:data.months.map((_,offset)=>!group.length||i+offset>=data.months.length?null:group.filter(c=>c.mrr[i+offset]>0).length/group.length)}}).filter(r=>r.size)}

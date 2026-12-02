const test=require('node:test');
const assert=require('node:assert/strict');
const D=require('../apps/shared/surveillance-demo.js');
test('surveillance aggregates preserve counts and expose a condition-specific synthetic increase',()=>{
 const rows=D.seed(); const a=D.aggregate(rows,'cholera');
 assert.equal(rows.length,160);assert.equal(a.weeks.length,5);
 assert.equal(a.total,rows.filter(r=>r.week===5&&r.disease==='cholera').reduce((n,r)=>n+r.count,0));
 assert.equal(a.flags,1);assert.equal(a.cells[0].current,12);
 const all=D.aggregate(rows);assert.equal(all.total,rows.filter(r=>r.week===5).reduce((n,r)=>n+r.count,0));
 assert.equal(D.aggregate([], 'cholera').flags,0);
 assert.ok(D.aggregate([]).cells.every(c=>c.ratio===null));
});
test('demo submission changes aggregates; review is bounded; snapshot retains synthetic provenance',()=>{
 const rows=D.seed();const before=D.aggregate(rows,'cholera','Demo zone B').total;
 const record=D.add(rows,{disease:'cholera',zone:'Demo zone B',count:7});
 assert.equal(D.aggregate(rows,'cholera','Demo zone B').total,before+7);
 assert.equal(D.review(rows,record.id).state,'under_review');
 assert.throws(()=>D.review(rows,record.id),/INVALID_DEMO_TRANSITION/);
 for(const input of [{disease:'unknown',zone:'Demo zone B',count:7},{disease:'cholera',zone:'Real clinic',count:7},{disease:'cholera',zone:'Demo zone B',count:1.5},{disease:'cholera',zone:'Demo zone B',count:100}])assert.throws(()=>D.add(rows,input),/INVALID_DEMO_SIGNAL/);
 const snapshot=JSON.parse(D.exportSnapshot(rows));assert.equal(snapshot.classification,'SYNTHETIC_DEMONSTRATION');assert.equal(snapshot.records.length,161);assert.match(snapshot.geography,/fictional/);
});
test('bounded public demo cannot expand indefinitely',()=>{
 const rows=D.seed();for(let i=0;i<100;i++)D.add(rows,{disease:'mpox',zone:'Demo zone A',count:1});
 assert.throws(()=>D.add(rows,{disease:'mpox',zone:'Demo zone A',count:1}),/DEMO_LIMIT/);
});

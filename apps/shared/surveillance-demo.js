'use strict';
(function (root) {
  const diseases = [
    {id:'cholera',name:'Cholera',group:'Waterborne',source:'https://ncdc.gov.ng/diseases/sitreps/?cat=7'},
    {id:'lassa',name:'Lassa fever',group:'Viral haemorrhagic fever',source:'https://ncdc.gov.ng/diseases/sitreps/?cat=5'},
    {id:'ebola',name:'Ebola disease',group:'Includes Bundibugyo virus context',source:'https://www.who.int/news-room/fact-sheets/detail/ebola-virus-disease'},
    {id:'diphtheria',name:'Diphtheria',group:'Vaccine-preventable',source:'https://ncdc.gov.ng/diseases/sitreps/?cat=18'},
    {id:'yellow-fever',name:'Yellow fever',group:'Vaccine-preventable',source:'https://ncdc.gov.ng/diseases/sitreps/?cat=10'},
    {id:'mpox',name:'Mpox',group:'Formerly monkeypox',source:'https://www.who.int/news-room/fact-sheets/detail/mpox'},
    {id:'vhf',name:'Other VHF',group:'Viral haemorrhagic fever watch',source:'https://africacdc.org/programme/surveillance-disease-intelligence/'},
    {id:'respiratory',name:'Other epidemic signals',group:'Respiratory / unexplained clusters',source:'https://ncdc.gov.ng/diseases/sitreps/'}
  ];
  const zones=['Demo zone A','Demo zone B','Demo zone C','Demo zone D'];
  function seed() { return diseases.flatMap((d,di)=>zones.flatMap((zone,zi)=>[1,2,3,4,5].map(week=>({
    id:'DEMO-'+di+'-'+zi+'-'+week,disease:d.id,zone,week,
    count:week===5 && zi===0 && di<2 ? 12+di*2 : 2+(di+zi+week)%3,
    state:'received'
  })))); }
  function aggregate(rows,disease='all',zone='all') {
    const subset=rows.filter(r=>(disease==='all'||r.disease===disease)&&(zone==='all'||r.zone===zone));
    const weeks=[1,2,3,4,5].map(week=>({week,count:subset.filter(r=>r.week===week).reduce((n,r)=>n+r.count,0)}));
    const cells=zones.filter(z=>zone==='all'||z===zone).map(z=>{
      const selected=subset.filter(r=>r.zone===z);
      const current=selected.filter(r=>r.week===5).reduce((n,r)=>n+r.count,0);
      const baseline=selected.filter(r=>r.week<5).reduce((n,r)=>n+r.count,0)/4;
      const flag=current>=5 && baseline>0 && current>=baseline*2;
      return {zone:z,current,baseline,ratio:baseline===0?null:current/baseline,flag};
    });
    return {weeks,cells,total:weeks[4].count,flags:cells.filter(c=>c.flag).length};
  }
  function add(rows,input) {
    if(!diseases.some(d=>d.id===input.disease)||!zones.includes(input.zone)||!Number.isInteger(input.count)||input.count<1||input.count>99)throw new Error('INVALID_DEMO_SIGNAL');
    if(rows.length>=260)throw new Error('DEMO_LIMIT');
    const record={id:'DEMO-NEW-'+(rows.length+1),disease:input.disease,zone:input.zone,count:input.count,week:5,state:'received'};
    rows.push(record);return record;
  }
  function review(rows,id) {
    const record=rows.find(r=>r.id===id);
    if(!record||record.state!=='received')throw new Error('INVALID_DEMO_TRANSITION');
    record.state='under_review';return record;
  }
  function exportSnapshot(rows) {
    // Fixed enums and bounded integers only; no user text can become a spreadsheet formula.
    return JSON.stringify({classification:'SYNTHETIC_DEMONSTRATION',geography:'fictional zones; not geographic coordinates',period:'demo weeks 1-5; not calendar dates',model:'transparent rule; not prediction',records:rows},null,2);
  }
  const api={diseases,zones,seed,aggregate,add,review,exportSnapshot};
  if(typeof module!=='undefined'&&module.exports)module.exports=api; else root.TrustRxDemo=api;
})(typeof window==='undefined'?globalThis:window);

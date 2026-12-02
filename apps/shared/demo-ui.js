'use strict';
(function(){
  const D=window.TrustRxDemo;
  const option=(value,text)=>'<option value="'+value+'">'+text+'</option>';
  const diseaseName=id=>D.diseases.find(d=>d.id===id)?.name||'All conditions';
  function analytics(container,rows){
    container.innerHTML='<div class="surveillance-filters"><div><label>Disease scenario<select data-filter="disease">'+option('all','All conditions')+D.diseases.map(d=>option(d.id,d.name)).join('')+'</select></label></div><div><label>Fictional zone<select data-filter="zone">'+option('all','All demo zones')+D.zones.map(z=>option(z,z)).join('')+'</select></label></div></div><div class="analytics-result" aria-live="polite"></div>';
    const map=document.createElement('section');map.className='africa-context';
    const B=window.TrustRxAfrica;
    if(B){
      map.innerHTML='<div><h3>African surveillance context</h3><p class="data-caption">Public country boundaries; no case counts or risk layer. Nigeria is the starting context.</p><label for="country-context">Explore country context</label><select id="country-context">'+B.features.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(f=>option(f.id,f.name)).join('')+'</select><p class="country-detail" role="status"></p><p class="data-caption">Made with <a href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth</a> (public domain). Illustrative boundaries; not an official map.</p></div><svg viewBox="0 0 560 560" role="img" aria-label="African country outlines; selected country highlighted. No disease or risk data.">'+B.features.map(f=>'<path data-country="'+f.id+'" d="'+f.path+'"></path>').join('')+'</svg>';
      container.append(map);
      const select=map.querySelector('select');select.value='NGA';
      const update=()=>{map.querySelectorAll('path').forEach(p=>p.classList.toggle('selected-country',p.dataset.country===select.value));map.querySelector('.country-detail').textContent=B.features.find(f=>f.id===select.value).name+' selected. No current disease or risk data are attached. Review official NCDC/Africa CDC sources for surveillance information.';};
      select.addEventListener('change',update);update();
    }
    function draw(){
      const disease=container.querySelector('[data-filter="disease"]').value;
      const zone=container.querySelector('[data-filter="zone"]').value;
      const a=D.aggregate(rows,disease,zone);
      container.querySelector('.analytics-result').innerHTML='<div class="analysis-summary"><strong>'+a.total+' synthetic observations in demo week 5</strong><span>'+a.flags+' zone(s) meet the demonstration review rule</span></div><div class="surveillance-grid"><section><h3>Zone heat matrix</h3><p class="data-caption">Fictional zones, not a geographic map. Numbers are observations, not disease incidence.</p><div class="zone-matrix">'+a.cells.map(c=>'<div class="zone-cell '+(c.flag?'zone-flag':'')+'"><span>'+c.zone+'</span><strong>'+c.current+'</strong><small>'+ (c.flag?'Review rule met':'Below rule threshold')+'</small></div>').join('')+'</div></section><section><h3>Five-period reporting trend</h3><table class="trend-table"><caption>Synthetic observations by demo week</caption><thead><tr><th scope="col">Week</th><th scope="col">Count</th></tr></thead><tbody>'+a.weeks.map(w=>'<tr><th scope="row">'+w.week+'</th><td><meter min="0" max="'+Math.max(...a.weeks.map(v=>v.count),1)+'" value="'+w.count+'">'+w.count+'</meter><span>'+w.count+'</span></td></tr>').join('')+'</tbody></table></section></div><details class="method-note"><summary>Inspect the rule and its limits</summary><p>Demo week 5 is flagged when its count is at least 5 and at least twice the mean of demo weeks 1–4, with a non-zero baseline. This arbitrary rule demonstrates a review workflow. It is not a validated alarm threshold, cluster test, forecast or confirmed outbreak.</p><p>No population denominator, actual geography, seasonality or reporting-completeness adjustment. Combining conditions can hide a disease-specific increase; use the condition filter.</p><p>Selected scenario: '+diseaseName(disease)+'. All observations are fabricated.</p></details>';
    }
    container.querySelectorAll('select').forEach(s=>s.addEventListener('change',draw));draw();
  }
  window.TrustRxAnalytics={mount:analytics};
  window.startTrustRxPlayground=function(){
    let rows=D.seed();
    const workspace=document.querySelector('#workspace');
    document.querySelector('#actor').textContent='Public playground';
    document.querySelector('#connection').textContent='Browser memory only';
    document.querySelector('.evaluation-banner').innerHTML='<strong>Synthetic playground</strong><span>Fictional data · No database · Changes disappear on refresh · No external action</span>';
    document.querySelector('#sign-out').hidden=true;
    const draw=()=>{
      const view=location.hash.slice(1)||'overview';
      document.querySelectorAll('[data-view]').forEach(a=>{if(a.dataset.view===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
      const title={overview:'From observation to a reviewable signal.',report:'Add a synthetic observation.',queue:'Inspect the review queue.',map:'Explore reporting patterns.',export:'Export this synthetic snapshot.'}[view]||'Choose a playground task.';
      workspace.innerHTML='<div class="workspace-heading"><div><span class="eyebrow">TrustRx / Public playground</span><h1>'+title+'</h1><p>Try the product with fabricated disease scenarios. A scenario is not a diagnosis.</p></div><button class="button secondary small" id="reset-demo">Reset demo</button></div><div class="playground-tools"><a href="#report">Submit example</a><a href="#queue">Review signals</a><a href="#map">Analyse patterns</a><a href="#export">Export snapshot</a><a href="/docs?file=EVALUATION_QUICKSTART.md">Connected local evaluation</a></div><div id="playground-content"></div>';
      document.querySelector('#reset-demo').addEventListener('click',()=>{rows=D.seed();draw();announce('Synthetic playground reset.');});
      const content=document.querySelector('#playground-content');
      if(view==='overview'||view==='map'){
        content.innerHTML='<section class="panel"><div class="panel-content"><div id="playground-analytics"></div></div></section><div class="notice">This heat matrix is not a geographic heatmap. Actual Nigeria/Africa boundaries, verified source feeds and model evaluation remain planned. <a href="/intelligence">Official surveillance sources</a> · <a href="/ai">Predictive analytics roadmap</a></div>';
        analytics(document.querySelector('#playground-analytics'),rows);
      }else if(view==='report'){
        content.innerHTML='<section class="panel"><div class="panel-content"><form id="demo-report"><div class="form-row"><div class="field"><label for="demo-disease">Suspected-condition scenario</label><select id="demo-disease" name="disease">'+D.diseases.map(d=>option(d.id,d.name)).join('')+'</select></div><div class="field"><label for="demo-zone">Fictional zone</label><select id="demo-zone" name="zone">'+D.zones.map(z=>option(z,z)).join('')+'</select></div></div><div class="field"><label for="demo-count">Synthetic observation count (1–99)</label><input id="demo-count" name="count" type="number" min="1" max="99" value="3" required></div><p>No real health information. In-memory examples have no durable acceptance, authentication or official status.</p><button class="button" type="submit">Add demo observation</button><div id="demo-receipt" role="status"></div></form></div></section>';
        document.querySelector('#demo-report').addEventListener('submit',event=>{
          event.preventDefault();const form=event.currentTarget;const output=document.querySelector('#demo-receipt');
          try{const record=D.add(rows,{disease:form.elements.disease.value,zone:form.elements.zone.value,count:Number(form.elements.count.value)});output.textContent='Added '+record.id+' to browser memory. Open Review signals or Analyse patterns. This is not a durable receipt.';announce('Demo observation added.');}catch(error){output.textContent=error.message==='DEMO_LIMIT'?'Demo limit reached. Reset to start again.':'Choose a valid scenario, zone and count between 1 and 99.';}
        });
      }else if(view==='queue'){
        const pending=rows.filter(r=>r.week===5).slice().reverse();
        content.innerHTML='<section class="panel"><div class="table-wrap"><table class="signal-table"><caption>Demo week 5 · '+pending.length+' synthetic signals</caption><thead><tr><th scope="col">Signal / zone</th><th scope="col">Scenario</th><th scope="col">Count</th><th scope="col">Review</th></tr></thead><tbody>'+pending.map(r=>'<tr><td>'+r.id+'<small>'+r.zone+'</small></td><td>'+diseaseName(r.disease)+'</td><td>'+r.count+'</td><td>'+(r.state==='received'?'<button data-demo-review="'+r.id+'">Start demo review</button>':'Under demo review')+'</td></tr>').join('')+'</tbody></table></div></section>';
        content.querySelectorAll('[data-demo-review]').forEach(button=>button.addEventListener('click',()=>{D.review(rows,button.dataset.demoReview);draw();announce('Demo review started. No verification or external action.');}));
      }else if(view==='export'){
        content.innerHTML='<section class="panel"><div class="panel-content"><h2>Download only the fabricated dataset.</h2><p>JSON includes the synthetic classification, fictional geography, demo periods and current in-memory review state. It is not an official line list or FHIR/SORMAS export.</p><button class="button" id="download-demo">Download synthetic JSON</button><p id="export-result" role="status"></p></div></section>';
        document.querySelector('#download-demo').addEventListener('click',()=>{
          const url=URL.createObjectURL(new Blob([D.exportSnapshot(rows)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='TrustRx-SYNTHETIC-demo.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);document.querySelector('#export-result').textContent='Synthetic snapshot prepared for download.';
        });
      }else content.innerHTML='<p>Use the console navigation to choose a supported task.</p>';
    };
    window.addEventListener('hashchange',draw);draw();
  };
})();

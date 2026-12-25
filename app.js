const icons = {
  overview:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="14" y="3" width="7" height="8" rx="2"/><rect x="3" y="14" width="8" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  repairs:'<path d="M14 6a5 5 0 0 0-6 6L3.5 17a2.5 2.5 0 0 0 3.5 3.5l5-5a5 5 0 0 0 6-6l-3 3-3-3z"/>',
  parts:'<path d="m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7.5 5l9 4"/>',
  check:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  home:'<path d="m3 11 9-8 9 8M6 9v11h12V9m-8 11v-7h4v7"/>',
  kitchen:'<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6zM2 11h20M8 7c-2-2 2-3 0-5m5 5c-2-2 2-3 0-5"/>',
  bathroom:'<path d="M12 3c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12zM8 15a4 4 0 0 0 4 4"/>',
  outdoors:'<path d="M4 20C4 8 12 4 21 3c0 10-5 17-15 16M4 21 16 9"/>',
  other:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8m-4-4v8"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[name]||icons.other)+'</svg>'}
const artwork = `<svg viewBox="0 0 440 265" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><pattern id="holes" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1.5" fill="#77928a" opacity=".7"/></pattern></defs>
<path d="M22 0h418v265H0z" fill="#2d5054"/>
<path d="M49 13h371v209H49z" fill="#385d5c" stroke="#78938a" stroke-width="2"/>
<path d="M53 17h363v201H53z" fill="url(#holes)"/>
<path d="M49 13h371v8H49zM49 214h371v8H49z" fill="#59746b"/>
<g stroke="#a8b9a6" stroke-width="2" stroke-linejoin="round">
<path d="M92 35v8m70-8v8m76-8v8m81-8v8m65-8v8"/>
<g transform="translate(80 41) rotate(-12 23 50)">
<path d="M17 15h14v79q0 7-7 7t-7-7z" fill="#e99761" stroke="#253e40"/>
<path d="M20 15V4h-8v-8h31v8H28v11z" fill="#c2caba" stroke="#253e40"/>
<path d="M19 33h10m-10 9h10m-10 9h10m-10 9h10" stroke="#a65d3e"/>
<circle cx="24" cy="90" r="3" fill="#365252" stroke="none"/></g>
<g transform="translate(146 38) rotate(10 20 57)">
<path d="M14 42 7 20 14 5l7 3-3 15 7 9 8-9-3-15 7-3 7 15-9 22-7 8v50q-6 10-13 0z" fill="#c3cbb8" stroke="#263f40"/>
<path d="M15 50h13v44q-6 9-13 0z" fill="#e99a63" stroke="#263f40"/><circle cx="21" cy="93" r="2" fill="#365252" stroke="none"/></g>
<g transform="translate(224 39) rotate(-8 15 55)">
<path d="M12 0h6l2 47h-9z" fill="#cbd0bc" stroke="#263f40"/>
<path d="M8 46q8-5 16 0l3 48q-10 10-21 0z" fill="#e49359" stroke="#263f40"/>
<path d="M12 57v29m7-29v29" stroke="#aa603e"/></g>
<g transform="translate(288 44) rotate(12 20 45)">
<path d="M10 1 3 18l13 20-10 46q-1 7 6 8l13-42 12 42q8 0 7-8L31 38 43 18 36 1l-6 3 2 16-9 9-9-9 3-16z" fill="#bec9b7" stroke="#263f40"/>
<path d="m11 53-7 32q1 9 9 8l10-38m10-2 12 32q1 8-7 8L26 55" fill="#e9955c" stroke="#263f40"/><circle cx="23" cy="39" r="4" fill="#678077"/></g>
<g transform="translate(369 44) rotate(-9 10 38)"><path d="M8 0h5l1 35H7z" fill="#c4ccba" stroke="#263f40"/><path d="M5 35h12l3 36q-8 8-18 0z" fill="#e99a63" stroke="#263f40"/></g>
</g>
<path d="M0 225h440v40H0z" fill="#b67b50"/><path d="M0 225h440v9H0z" fill="#e3a268"/><path d="M0 249h440m-380-8h60m98 14h91m56-15h43" stroke="#855c40" stroke-width="2" opacity=".7"/>
<g transform="translate(165 162)" stroke="#263e40" stroke-width="2.5" stroke-linejoin="round">
<path d="M32 16V7q0-6 7-6h38q7 0 7 6v9h-8V9H40v7z" fill="#d3c5a0"/>
<path d="m4 19 9-8h91l11 8v45H4z" fill="#db7849"/><path d="M4 22h111v15H4z" fill="#f29a59"/>
<path d="M4 40h111v24H4z" fill="#d87549"/><path d="M15 47h89" stroke="#a85537"/>
<rect x="22" y="30" width="12" height="13" rx="2" fill="#d8c9a6"/><rect x="85" y="30" width="12" height="13" rx="2" fill="#d8c9a6"/>
</g>
<g transform="translate(76 207) rotate(-9)" stroke="#263e40" stroke-width="2"><path d="M0 5h39v7H0z" fill="#d1c7a8"/><path d="M29 1h28q6 0 6 7t-6 7H29z" fill="#e79056"/></g>
<g fill="#c3c6a9" stroke="#314947" stroke-width="1.5"><path d="m310 216 18 3-1 5-18-3z"/><path d="m337 215 12-5 3 5-13 5z"/><circle cx="362" cy="219" r="4"/></g>
</svg>`;
const categories=['Home','Kitchen','Bathroom','Outdoors','Other'];
const statuses=['Planned','In progress','Check due','Complete'];
const today=()=>{let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
function offset(n){let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
function demo(){return {version:1,repairs:[
 {id:'a1',title:'Loose kitchen cabinet hinge',category:'Kitchen',status:'In progress',due:'',notes:'Upper cabinet door drops slightly. Check the mounting screws before replacing the hinge.',logs:[{date:offset(-1),text:'Tightened the top screw. Door still needs alignment.'}],created:offset(-3)},
 {id:'a2',title:'Bathroom tap drip',category:'Bathroom',status:'Check due',due:offset(2),notes:'Replaced the washer. Check again for drips after a few days.',logs:[{date:offset(-2),text:'Washer replaced and tap tested.'}],created:offset(-5)},
 {id:'a3',title:'Weatherstrip the front door',category:'Home',status:'Planned',due:'',notes:'Draft along the bottom edge. Measure the gap before buying a seal.',logs:[],created:offset(-6)}
],parts:[{id:'p1',name:'Assorted wood screws',qty:24,unit:'pieces',notes:'Workshop drawer'},{id:'p2',name:'Rubber tap washers',qty:4,unit:'pieces',notes:'Small plumbing kit'},{id:'p3',name:'Foam weatherstrip',qty:1,unit:'roll',notes:'Check width before use'}]}}
const key='patchbay-workshop-v1';
let state;
try{let raw=localStorage.getItem(key);state=raw?validate(JSON.parse(raw)):demo()}catch{state=demo()}
let view='overview',filter='All',query='',toastTimer;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function notify(message){let el=$('#toast');el.textContent=message;el.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.style.display='none',2600)}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{notify('Storage unavailable. Export a backup to keep your changes.')}}
function validate(s){
 if(!s||s.version!==1||!Array.isArray(s.repairs)||!Array.isArray(s.parts)||s.repairs.length>5000||s.parts.length>5000)throw Error('Invalid backup');
 const str=(v,max=2000)=>typeof v==='string'?v.slice(0,max):'';
 const date=v=>/^\d{4}-\d{2}-\d{2}$/.test(str(v,10))?str(v,10):'';
 return {version:1,repairs:s.repairs.map(r=>({id:uid(),title:str(r.title,100)||'Untitled repair',category:categories.includes(r.category)?r.category:'Other',status:statuses.includes(r.status)?r.status:'Planned',due:date(r.due),notes:str(r.notes),created:date(r.created)||today(),logs:Array.isArray(r.logs)?r.logs.slice(0,500).map(l=>({date:date(l.date)||today(),text:str(l.text)})):[]})),parts:s.parts.map(p=>({id:uid(),name:str(p.name,100)||'Unnamed part',qty:Math.max(0,Math.min(99999,Math.floor(Number(p.qty)||0))),unit:str(p.unit,30)||'pieces',notes:str(p.notes,500)}))};
}
function dateLabel(d){if(!d)return '';let v=new Date(d+'T12:00:00');return Number.isNaN(v.getTime())?d:v.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})}
function badge(s){return '<span class="badge '+(s==='Planned'?'planned':s==='Check due'?'check':'')+'">'+esc(s)+'</span>'}
function due(r){return r.status!=='Complete'&&r.due&&r.due<=today()}
function navigate(v){view=['overview','repairs','parts'].includes(v)?v:'overview';filter='All';query='';if(location.hash!=='#'+view)location.hash=view;render()}
function render(){
 const names={overview:'Overview',repairs:'Repairs',parts:'Parts shelf'};
 $('#navigation').innerHTML=Object.entries(names).map(([v,n])=>'<button class="nav-item '+(view===v?'active':'')+'" data-nav="'+v+'" '+(view===v?'aria-current="page"':'')+'>'+icon(v)+' '+n+'</button>').join('');
 $('#crumb-current').textContent=names[view];
 $('#new-repair').style.display=view==='parts'?'none':'';
 if(view==='overview')overview();else if(view==='repairs')repairsView();else partsView();
}
function row(r){return '<button class="repair-row" data-repair="'+esc(r.id)+'"><span class="repair-icon '+r.category.toLowerCase()+'">'+icon(r.category.toLowerCase())+'</span><span class="repair-info"><strong>'+esc(r.title)+'</strong><small>'+esc(r.category)+(r.due?' · Check '+dateLabel(r.due):' · '+(r.logs.length?'Updated '+dateLabel(r.logs[r.logs.length-1].date):'Added '+dateLabel(r.created)))+'</small></span>'+badge(r.status)+'<span class="arrow">›</span></button>'}
function overview(){
 let open=state.repairs.filter(r=>r.status!=='Complete'), checks=open.filter(r=>r.status==='Check due'||due(r)), complete=state.repairs.length-open.length;
 $('#content').innerHTML='<section class="hero"><div class="hero-copy"><div class="eyebrow">YOUR HOME WORKSHOP</div><h1>Small fixes,<br>sorted.</h1><p>Keep track of repairs, spare parts, and the little checks that keep your home humming.</p></div><div class="hero-art">'+artwork+'</div></section>'+
 '<div class="metrics">'+[['repairs',open.length,'Open repairs'],['check',checks.length,'Follow-up checks'],['parts',state.parts.length,'Parts on shelf']].map(([i,n,l])=>'<div class="metric"><span class="metric-icon">'+icon(i)+'</span><div><strong>'+n+'</strong><small>'+l+'</small></div></div>').join('')+'</div>'+
 '<section><div class="section-head"><div><div class="section-kicker">WORKBENCH</div><h2>Active repairs</h2><p>'+complete+' completed · Pick up where you left off.</p></div><button class="text-button" data-nav="repairs">View all repairs →</button></div><div class="repair-list">'+(open.length?open.slice(0,5).map(row).join(''):'<div class="empty">No open repairs. Add a repair to start your notebook.</div>')+'</div></section>'+
 '';
}
function repairsView(){
 $('#content').innerHTML='<div class="section-kicker">WORKBENCH</div><h1 class="page-title">Repair log</h1><p class="page-intro">Every fix, from first note to final check.</p><div class="toolbar"><input id="search" aria-label="Search repairs" placeholder="Search repairs…" value="'+esc(query)+'"><select id="filter" aria-label="Filter by status">'+['All',...statuses].map(s=>'<option '+(filter===s?'selected':'')+'>'+s+'</option>').join('')+'</select></div><div class="repair-list" id="repair-results"></div>';
 updateResults();$('#search').addEventListener('input',e=>{query=e.target.value;updateResults()});$('#filter').addEventListener('change',e=>{filter=e.target.value;updateResults()});
}
function updateResults(){let list=state.repairs.filter(r=>(filter==='All'||r.status===filter)&&[r.title,r.category,r.notes].join(' ').toLowerCase().includes(query.toLowerCase()));$('#repair-results').innerHTML=list.length?list.map(row).join(''):'<div class="empty">No repairs match. Try another search or add a repair.</div>'}
function partsView(){
 $('#content').innerHTML='<div class="section-kicker">INVENTORY</div><div class="section-head"><h1 class="page-title">Parts shelf</h1><button class="primary" data-action="new-part">＋ Add part</button></div><p class="page-intro">Track the supplies you already have before buying more.</p><div class="parts-grid">'+(state.parts.length?state.parts.map(p=>'<article class="part-card"><span class="metric-icon">'+icon('parts')+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.notes||'No location or notes yet.')+'</p><div class="part-controls"><div class="stepper"><button data-step="-1" data-id="'+esc(p.id)+'" aria-label="Decrease quantity">−</button><strong>'+p.qty+'</strong><button data-step="1" data-id="'+esc(p.id)+'" aria-label="Increase quantity">＋</button></div><span>'+esc(p.unit)+'</span></div><button class="text-button" data-part="'+esc(p.id)+'">Edit part →</button></article>').join(''):'<div class="empty">Your shelf is empty. Add a part to track it.</div>')+'</div>';
}
const dlg=$('#dialog'), body=$('#dialog-body');
function modal(title,html){body.innerHTML='<div class="modal"><div class="modal-head"><h2>'+esc(title)+'</h2><button class="close" data-action="close" aria-label="Close dialog">×</button></div>'+html+'</div>';if(!dlg.open)dlg.showModal()}
function close(){dlg.close()}
function opts(list,selected){return list.map(v=>'<option '+(v===selected?'selected':'')+'>'+esc(v)+'</option>').join('')}
function repairForm(id){
 let r=state.repairs.find(x=>x.id===id)||{title:'',category:'Home',status:'Planned',due:'',notes:''};
 modal(id?'Edit repair':'New repair','<form id="repair-form"><div class="form-grid"><label>Repair name<input name="title" required maxlength="100" placeholder="e.g. Squeaky bedroom door" value="'+esc(r.title)+'"></label><div class="two"><label>Area<select name="category">'+opts(categories,r.category)+'</select></label><label>Status<select name="status">'+opts(statuses,r.status)+'</select></label></div><label>Follow-up date (optional)<input type="date" name="due" value="'+esc(r.due)+'"></label><label>Notes<textarea name="notes" maxlength="2000" placeholder="What needs fixing?">'+esc(r.notes)+'</textarea></label></div><div class="modal-actions"><button type="button" class="quiet" data-action="close">Cancel</button><button class="primary">Save repair</button></div></form>');
 $('#repair-form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),title=f.get('title').trim();if(!title){notify('Enter a repair name.');return}
 Object.assign(r,{title,category:f.get('category'),status:f.get('status'),due:f.get('due'),notes:f.get('notes').trim()});
 if(!id){Object.assign(r,{id:uid(),created:today(),logs:[]});state.repairs.unshift(r)}save();close();render();notify('Repair saved.')};
}
function detail(id){
 let r=state.repairs.find(x=>x.id===id);if(!r)return;
 modal(r.title,'<div class="detail-meta">'+badge(r.status)+'<span>'+esc(r.category)+'</span>'+(r.due?'<span>Check '+dateLabel(r.due)+'</span>':'')+'</div><p class="detail-note">'+esc(r.notes||'No notes yet.')+'</p><h3>Progress notes</h3>'+
 (r.logs.length?r.logs.slice().reverse().map(l=>'<div class="log-entry"><small>'+dateLabel(l.date)+'</small>'+esc(l.text)+'</div>').join(''):'<p class="detail-note">No progress notes yet.</p>')+
 '<form id="log-form"><div class="form-grid"><label>Add a progress note<textarea name="note" required maxlength="2000" placeholder="What did you do or notice?"></textarea></label></div><div class="modal-actions"><button class="secondary">Add note</button></div></form>'+
 '<div class="modal-actions"><button class="danger" data-delete-repair="'+esc(id)+'">Delete</button><button class="secondary" data-edit-repair="'+esc(id)+'">Edit</button>'+(r.status!=='Complete'?'<button class="primary" data-complete="'+esc(id)+'">Mark complete</button>':'')+'</div>');
 $('#log-form').onsubmit=e=>{e.preventDefault();let note=new FormData(e.target).get('note').trim();if(!note)return;r.logs.push({date:today(),text:note});save();detail(id);notify('Progress note added.')};
}
function partForm(id){
 let p=state.parts.find(x=>x.id===id)||{name:'',qty:1,unit:'pieces',notes:''};
 modal(id?'Edit part':'Add part','<form id="part-form"><div class="form-grid"><label>Part name<input name="name" required maxlength="100" value="'+esc(p.name)+'" placeholder="e.g. M4 screws"></label><div class="two"><label>Quantity<input name="qty" type="number" min="0" max="99999" required value="'+p.qty+'"></label><label>Unit<input name="unit" required maxlength="30" value="'+esc(p.unit)+'"></label></div><label>Location or notes<textarea name="notes" maxlength="500" placeholder="Where is it stored?">'+esc(p.notes)+'</textarea></label></div><div class="modal-actions">'+(id?'<button type="button" class="danger" data-delete-part="'+esc(id)+'">Delete</button>':'')+'<button type="button" class="quiet" data-action="close">Cancel</button><button class="primary">Save part</button></div></form>');
 $('#part-form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),name=f.get('name').trim(),unit=f.get('unit').trim();if(!name||!unit){notify('Enter a name and unit.');return}Object.assign(p,{name,unit,qty:Number(f.get('qty')),notes:f.get('notes').trim()});if(!id){p.id=uid();state.parts.unshift(p)}save();close();render();notify('Part saved.')};
}
function confirmAction(title,message,fn){
 modal(title,'<p class="detail-note">'+esc(message)+'</p><div class="modal-actions"><button class="quiet" data-action="close">Cancel</button><button class="danger" id="confirm-action">Confirm</button></div>');
 $('#confirm-action').onclick=()=>{fn();save();close();render();notify('Workspace updated.')};
}
function exportData(){
 let blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='patchbay-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Backup exported.');
}
$('#backup').onclick=exportData;$('#restore').onclick=()=>$('#import-file').click();
$('#import-file').onchange=async e=>{let file=e.target.files[0];e.target.value='';if(!file)return;try{if(file.size>5000000)throw Error();let imported=validate(JSON.parse(await file.text()));confirmAction('Import backup','This replaces the current workspace with the selected backup.',()=>state=imported)}catch{notify('Could not read that backup. Select a valid Patchbay JSON file.')}};
$('#new-repair').onclick=()=>repairForm();
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.nav)navigate(d.nav);
 else if(d.repair)detail(d.repair);
 else if(d.editRepair)repairForm(d.editRepair);
 else if(d.complete){let r=state.repairs.find(x=>x.id===d.complete);if(r){r.status='Complete';save();close();render();notify('Repair completed.')}}
 else if(d.part)partForm(d.part);
 else if(d.step){let p=state.parts.find(x=>x.id===d.id);if(p){p.qty=Math.max(0,Math.min(99999,p.qty+Number(d.step)));save();partsView()}}
 else if(d.deleteRepair)confirmAction('Delete repair','Delete this repair and its progress notes?',()=>state.repairs=state.repairs.filter(r=>r.id!==d.deleteRepair));
 else if(d.deletePart)confirmAction('Delete part','Remove this part from the shelf?',()=>state.parts=state.parts.filter(p=>p.id!==d.deletePart));
 else if(d.action==='close')close();
 else if(d.action==='new-part')partForm();
 else if(d.action==='export')exportData();
 else if(d.action==='import')$('#import-file').click();
 else if(d.action==='clear')confirmAction('Clear workspace','This removes all repairs and parts from this browser. Export a backup first if you want to keep them.',()=>state={version:1,repairs:[],parts:[]});
});
function fromHash(){let v=location.hash.slice(1);view=['overview','repairs','parts'].includes(v)?v:'overview';filter='All';query='';render()}
window.addEventListener('hashchange',fromHash);
fromHash();

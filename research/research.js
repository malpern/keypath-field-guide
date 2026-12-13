const $=id=>document.getElementById(id);
const names=[...new Set(rows.map(r=>r.group))];
names.forEach((name,i)=>$('group').add(new Option(String.fromCharCode(65+i)+' · '+name,String.fromCharCode(65+i))))
$('list').innerHTML=rows.map(r=>`<article id="request-${r.num}"><div><small>${r.num} · ${r.c} · ${r.src}</small><h3>${r.title}</h3><a target="_blank" rel="noopener noreferrer" href="${r.url}">Read original ↗</a> ${r.access==='Indexed text'?'<span class="muted"> · Indexed text</span>':''}</div><p>${r.goal}</p><p><b>KeyPath</b> · ${r.lesson}</p></article>`).join('')
function filter(){
 const what=$('group').value
 const q=$('find').value.toLowerCase().trim()
 const site=$('sites').value
 let matches=0
 for(const r of rows){
   const sourceMatches=site==='all'||(site==='reddit')===r.src.startsWith('r/')
   const groupMatches=!what||what.includes(r.c)
   const searchMatches=[r.title,r.src,r.goal,r.lesson,r.group].join(' ').toLowerCase().includes(q)
   const show=sourceMatches&&groupMatches&&searchMatches
   $('request-'+r.num).hidden=!show
   if(show)matches++
 }
 $('found').textContent=matches?matches+' shown':'No matches. Try resetting the filters.'
}
let cut=2
function update(){
 const aud=$('audience').value
 const sample=rows.filter(r=>'ABCD'.includes(r.c)).filter(r=>aud==='all'||(aud==='reddit')===r.src.startsWith('r/'))
 const selected=r=>'ABCD'.indexOf(r.c)<cut
 const total=sample.filter(selected).length
 $('tally').textContent=total+' of '+sample.length+' fit this definition.'
 $('marks').innerHTML=sample.map(r=>`<span class="${selected(r)?'on':'off'}">${r.c}</span>`).join('')
 $('explain').textContent=['One ordinary key becomes one other key. A broken letter or an unused modifier can lead here.','Add swaps and layout changes. These can involve several keys and a specific keyboard, so the setup can take more than one edit.','Also count a single press that produces a symbol, shortcut or app launch. Such goals can fit one pair of keycaps even when a second physical key cannot express the output.'][cut-1]
 document.querySelectorAll('[data-cut]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.cut)===cut))
 $('counts').innerHTML=names.slice(0,4).map((name,i)=>`<a href="#group" data-group="${'ABCD'[i]}"><b>${sample.filter(r=>r.group===name).length}</b>${'ABCD'[i]} · ${name}</a>`).join('')
 document.querySelectorAll('[data-group]').forEach(b=>b.onclick=e=>{e.preventDefault();$('sites').value=aud;$('group').value=b.dataset.group;$('find').value='';filter();$('group').focus({preventScroll:true});$('group').scrollIntoView()})
}
$('audience').onchange=update
document.querySelectorAll('[data-cut]').forEach(b=>b.onclick=()=>{cut=Number(b.dataset.cut);update()})
$('find').oninput=$('group').onchange=$('sites').onchange=filter
$('reset').onclick=()=>{$('sites').value='all';$('group').value='';$('find').value='';filter()}
update();filter()
function showRequest(){
  document.querySelector('.linked')?.classList.remove('linked')
  if(!/^#request-\d+$/.test(location.hash))return
  $('reset').click()
  const entry=$(location.hash.slice(1))
  if(entry){
    entry.classList.add('linked')
    entry.scrollIntoView()
  }
}
window.addEventListener('hashchange',showRequest)
showRequest()

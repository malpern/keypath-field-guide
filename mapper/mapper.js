'use strict'
const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const examples = {
  calculator: ['F16', {Tap:'Open Calculator'}],
  broken: ['A', {Tap:'A', 'Double tap':'F'}],
  plain: ['Caps Lock', {Tap:'Escape'}],
  dual: ['F', {Tap:'F', Hold:'Control'}],
  rich: ['F', {Tap:'F', Hold:'Control', 'Double tap':'Open Mail'}]
}
const gestures = ['Tap','Hold','Double tap','Triple tap','Shift','Combo']
const families = {
  Keys:['A','F','F16','Escape','Tab','Return','Space','Caps Lock'],
  Shortcuts:['Copy ⌘C','Paste ⌘V','Undo ⌘Z'],
  'System actions':['Volume Up','Mute','Mission Control'],
  Apps:['Open Calculator','Open Mail','Open Safari'],
  Symbols:['Em dash —','Ellipsis …','Left brace {','Right brace }'],
  More:['Open Downloads','Open apple.com','Run script']
}
const held = {Modifiers:['Control','Shift','Command','Option'],Layers:['Navigation layer']}
let demo, source, values, selected, layout='active', historyStack=[]
function loadExample(id) {
  demo=id
  source=examples[id][0]
  values={...examples[id][1]}
  selected='Tap'
  historyStack=[]
  render()
}
const label = g => g==='Combo' ? source+' + J' : g
const shown = g => values[g] || 'Add…'
const cap = text => '<span class="cap" data-size="'+(text.length>9?'long':text.length>2?'word':'short')+'">'+text+'</span>'
function feedback() {
  const extra = gestures.filter(g=>values[g] && g!==selected)
  const empty = gestures.filter(g=>!values[g]).length
  if(layout==='full') return empty ? '<b>'+empty+' unused '+(empty===1?'row':'rows')+'.</b> Easy to discover every gesture. The empty fields compete with the assignments you need to read.' : 'Every slot is in use. The complete form and the assigned list now tell the same story.'
  if(layout==='pair') return extra.length ? '<b>'+extra.length+' more '+(extra.length===1?'assignment is':'assignments are')+' hidden.</b> Open '+label(selected)+' below the source. A dot tells you a behavior is set. Select it to learn what it does.' : '<b>The pair earns its space.</b> For one assignment you can see the entire mapping. Open Tap to find Hold.'
  if(demo==='calculator'&&values.Tap==='Open Calculator'&&!extra.length) return '<b>F16 opens Calculator.</b> This still fits one pair. Try Choose action and search for “brace” to give F16 a symbol instead.'
  if(demo==='broken'&&values.Tap==='A'&&values['Double tap']==='F'&&extra.length===1) return '<b>Tap A to type a. Double tap A to type f.</b> Try clearing Double tap. The ordinary A survives, and Undo restores F.'
  if(!extra.length) return '<b>One job, one pair.</b> A single remap needs no list. Try Add behavior → Hold → Control.'
  return '<b>One editor, '+(extra.length+1)+' visible assignments.</b> Select a row to edit it. The other '+(extra.length===1?'stays':'assignments stay')+' in view. Clear a secondary action and the list shrinks.'
}
function render(animate='') {
  all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.mode===layout))
  all('[data-demo]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.demo===demo))
  const pair=layout==='pair'
  const used=gestures.filter(g=>values[g])
  const rows=layout==='full' ? gestures : !pair && used.length>1 ? used : []
  const clear=g=>'<button class="clear" data-clear="'+g+'" aria-label="Clear '+label(g)+' only" title="Clear '+label(g)+' only">Clear</button>'
  $('#mapper').innerHTML=`
    <div class="scope">${pair?'':'<span>Applies to</span><b>Everywhere</b>'}</div>
    <div class="pair"><div>${cap(source)}${pair?`<button id="current">${label(selected)} ⌄</button>`:`<b>${label(selected)}</b>`}</div><span aria-hidden="true">→</span>
    <button id="action" aria-label="Choose action for ${label(selected)}, currently ${values[selected]}">${cap(values[selected])}<span>${pair?'Output':'Choose action'} ⌄</span></button></div>
    ${rows.length?`<div class="rows">${rows.map(g=>`<div class="row ${values[g]?'set':'empty'} ${g===animate?'added':''}">
    <button data-gesture="${g}" aria-label="${source}, ${label(g)}, ${shown(g)}" aria-pressed="${selected===g}"><span>${selected===g?'✓':''}</span><span>${label(g)}</span><strong>${shown(g)}</strong></button>
    ${values[g]&&g!=='Tap'?clear(g):''}</div>`).join('')}</div>`:''}
    ${layout==='active'&&used.length<gestures.length?'<button id="add">＋ Add behavior</button>':''}
    ${pair&&selected!=='Tap'?clear(selected):''}`
  $('#reading').innerHTML=feedback()
  $('#undo').disabled=!historyStack.length
  $('#current')?.addEventListener('click',triggers)
  $('#add')?.addEventListener('click',triggers)
  $('#action').onclick=()=>actions(selected)
  all('[data-gesture]').forEach(b=>b.onclick=()=>edit(b.dataset.gesture))
  all('[data-clear]').forEach(b=>b.onclick=()=>{
    const g=b.dataset.clear
    remember()
    delete values[g]
    if(g===selected)selected='Tap'
    finish('Cleared '+label(g)+' only. Tap is still '+values.Tap+'.')
  })
}
function remember(){historyStack.push({selected,values:{...values}})}
function finish(message,added=''){
  render(added)
  $('#live').textContent=message
  focusSelected()
}
function focusSelected(){($('[data-gesture][aria-pressed=true]')||$('#action')).focus({preventScroll:true})}
$('#undo').onclick=()=>{
  if(!historyStack.length)return
  const previous=historyStack.pop()
  selected=previous.selected
  values=previous.values
  finish('Undone. Editing '+label(selected)+', '+shown(selected))
}
$('#reset').onclick=()=>loadExample(demo)
all('[data-mode]').forEach(b=>b.onclick=()=>{layout=b.dataset.mode;render()})
all('[data-demo]').forEach(b=>b.onclick=()=>loadExample(b.dataset.demo))
const choose=$('#choose')
choose.setAttribute('aria-labelledby','chooseTitle')
$('#dismiss').onclick=()=>choose.close()
function showChoices(title,markup){
  $('#chooseTitle').textContent=title
  $('#options').innerHTML=markup
  if(!choose.open)choose.showModal()
  $('#options').scrollTop=0
  $('#options input, #options button')?.focus()
}
function edit(g){
  if(!values[g])return actions(g)
  choose.close()
  selected=g
  finish('Editing '+label(g)+', '+shown(g))
}
function triggers(){
  const pair=layout==='pair'
  const candidates=gestures.filter(g=>pair||!values[g])
  showChoices(pair?'Behavior':'Add behavior',candidates.map(g=>{
    const mark=g===selected?'✓':values[g]&&(g!=='Tap'||values.Tap!==source)?'<i aria-label="configured"></i>':''
    return `<button data-trigger="${g}">${g==='Combo'?'Combo · '+label(g):g} <b>${mark}</b></button>`
  }).join('')+(pair?'<p class="sub">Where · Everywhere</p>':'')+'<p class="sub">Sample gestures · Combo uses J in this sketch.</p>')
  all('[data-trigger]').forEach(b=>b.onclick=()=>edit(b.dataset.trigger))
}
function actions(g){
  const catalog=g==='Hold'?held:families
  showChoices(label(g)+' · Choose action','<input type="search" aria-label="Search actions" placeholder="Search actions"><div id="cats"></div><div id="results"></div>')
  const search=$('#options input')
  function results(group){
    const query=search.value.trim().toLowerCase()
    const names=Object.keys(catalog)
    $('#cats').innerHTML=query?'':names.map(name=>`<button aria-pressed="${group===name}">${name}</button>`).join('')
    all('#cats button').forEach(b=>b.onclick=()=>{results(b.textContent);$('#cats [aria-pressed=true]').focus()})
    const choices=query?names.flatMap(name=>catalog[name].filter(v=>(v+' '+name).toLowerCase().includes(query))):catalog[group]
    $('#results').innerHTML=choices.map(v=>`<button data-value="${v}">${v} <b>${values[g]===v?'✓':''}</b></button>`).join('')||'<p class="sub">No match in these example actions.</p>'
    all('[data-value]').forEach(b=>b.onclick=()=>{
      const v=b.dataset.value
      const added=!values[g]
      if(values[g]!==v)remember()
      values[g]=v
      selected=g
      choose.close()
      finish(label(g)+' now maps to '+v,added?g:'')
    })
  }
  const start=Object.keys(catalog).find(k=>catalog[k].includes(values[g]))||Object.keys(catalog)[0]
  results(start)
  search.oninput=()=>results(start)
  search.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()}
}
document.addEventListener('keydown',e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  const targets=choose.open?all('[data-value],[data-trigger]'):all('[data-gesture]')
  const index=targets.indexOf(document.activeElement)
  if(!targets.length || (index<0 && !document.activeElement.matches('#options input')))return
  e.preventDefault()
  targets[(index+(e.key==='ArrowUp'?-1:1)+targets.length)%targets.length].focus()
})
for(const [id,mode,example] of [['inspect','pair','dual'],['trySimple','active','plain']]){
  $('#'+id).onclick=e=>{
    e.preventDefault()
    layout=mode
    loadExample(example)
    $('.study').scrollIntoView({block:'center'})
    if(id==='inspect')$('#current').click()
    else focusSelected()
  }
}
const requestedExample=new URLSearchParams(location.search).get('example')
loadExample(Object.hasOwn(examples,requestedExample)?requestedExample:'dual')

// Keep the screenshots and the claims about them together, even after filtering.
groups.forEach((name,i)=>$('#filter').add(new Option(name,i)))
$('#entries').innerHTML=studies.map(([id,name,group,proof,first,back,detail,decision,pic,caption,url])=>{
  const plate=typeof pic==='object'?pic:null
  const file=plate?'../images/'+plate.name:'../frames/'+pic+'.webp'
  return `<details data-group="${group}" data-proof="${proof}">
    <summary><span><b>${name}</b><small>${proof}</small></span><span>${first}</span><span>${back}</span></summary>
    <div class="detail"><figure><button class="picture" data-img="${file}" data-label="${name} · ${caption}"><img loading="lazy" src="${file}" alt="${name} · ${caption}"></button>
    <figcaption>${caption} <a href="${plate?plate.src:'../#compare'}">${plate?'Image source':'Capture sequence'} ↗</a></figcaption></figure>
    <div><span class="tag">${groups[group]}</span><p>${detail}</p><p><b>For KeyPath</b> · ${decision}</p><a href="${url}">Product reference ↗</a></div></div>
    </details>`
}).join('')
const visible=()=>all('#entries details:not([hidden])')
function expandLabel(){
  $('#expand').textContent=visible().every(d=>d.open)?'Collapse all':'Expand all'
}
function filter(){
  all('#entries details').forEach(d=>{
    const group=$('#filter').value, proof=$('#proof').value
    d.hidden=(group!=='all'&&group!==d.dataset.group)||(proof!=='all'&&proof!==d.dataset.proof)
  })
  $('#count').textContent=visible().length+' of 20'
  $('#expand').disabled=!visible().length
  expandLabel()
}
$('#filter').onchange=$('#proof').onchange=filter
$('#expand').onclick=()=>{
  const open=visible().some(d=>!d.open)
  visible().forEach(d=>d.open=open)
  expandLabel()
}
all('details').forEach(d=>d.ontoggle=expandLabel)
filter()
const viewer=$('#viewer')
viewer.setAttribute('aria-label','Enlarged screenshot')
all('[data-img]').forEach(b=>b.onclick=()=>{
  const img=$('#viewer img')
  img.src=b.dataset.img
  img.alt=$('#viewer p').textContent=b.dataset.label
  viewer.classList.remove('zoom')
  viewer.showModal()
  viewer.scrollTo(0,0)
})
$('#viewer img').onclick=()=>viewer.classList.toggle('zoom')
for(const dialog of [viewer,choose])dialog.onclick=e=>{
  if(e.target===dialog){
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
}

// Preview the effect of a single assignment versus a reciprocal change.
// One local commit represents the whole edit, including both sides of a swap.
const editButtons=all('[data-edit]')
const applyPreview=$('#applyPreview')
const undoPreview=$('#undoPreview')
function previewEdit(kind,applied=false){
  const swap=kind==='swap'
  const original=kind==='original'
  for(const button of editButtons){
    button.setAttribute('aria-pressed',button.dataset.edit===kind)
    button.disabled=applied
  }
  $('.miniBoard').dataset.kind=kind
  $('#winOut').textContent=swap?'⌥ Option':'⌘ Command'
  $('#altOut').textContent=original?'⌥ Option':'⌘ Command'
  $('.directions span').textContent=original?'Alt → Option (original)':'Alt → Command'
  $('#reverse').textContent=swap?'Win → Option':'Win → Command (unchanged)'
  $('.swapDesk .toolbar span:last-child').textContent=applied?'Applied':original?'Original':'Draft'
  applyPreview.textContent=swap?'Apply swap':original?'Preview replacement':'Apply replacement'
  applyPreview.disabled=applied
  undoPreview.disabled=!applied
  $('#swapStatus').textContent=original?'Undone · Win sends Command and Alt sends Option. The MacBook is unchanged.':
    (applied?'Applied in this example':'Preview')+' · '+(swap?'Both keyboards now have Option to the left of Command.':'Both keys send Command. Option is missing from this pair.')
  applyPreview.onclick=()=>{
    if(original){previewEdit('replace');return}
    previewEdit(kind,true)
    undoPreview.focus({preventScroll:true})
  }
}
for(const button of editButtons)button.onclick=()=>previewEdit(button.dataset.edit)
undoPreview.onclick=()=>{
  previewEdit('original')
  editButtons[0].focus({preventScroll:true})
}
previewEdit('replace')

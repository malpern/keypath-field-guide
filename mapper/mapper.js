'use strict'
const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const examples = {
  plain: ['Caps Lock',{Tap:'Escape'},'Turn Caps Lock into Escape.'],
  dual: ['F',{Tap:'F',Hold:'Control'},'Type f. Hold F for Control.'],
  rich: ['F',{Tap:'F',Hold:'Control','Double tap':'Open Mail'},'Give F a third job. Double tap for Mail.'],
  broken: ['A',{Tap:'A','Double tap':'F'},'Type f with a double tap of A.'],
  calculator: ['F16',{Tap:'Open Calculator'},'Open Calculator with F16.']
}
const gestures=['Tap','Hold','Double tap','Triple tap','Shift','Combo']
const families={
  Keys:['Escape','Tab','Return','Space','Caps Lock','F16',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
  Shortcuts:['Copy ⌘C','Paste ⌘V','Undo ⌘Z'],
  'System actions':['Volume Up','Mute','Mission Control'],
  Apps:['Open Calculator','Open Mail','Open Safari'],
  Symbols:['Em dash —','Ellipsis …','Left brace {','Right brace }'],
  More:['Open Downloads','Open apple.com','Run script']
}
const held={Modifiers:['Control','Shift','Command','Option'],Layers:['Navigation layer']}
const symbol={'Caps Lock':'⇪',Escape:'esc',Control:'⌃',Shift:'⇧',Command:'⌘',Option:'⌥','Navigation layer':'Nav','Em dash —':'—','Left brace {':'{','Right brace }':'}','Ellipsis …':'…'}
const choose=$('#choose')
const board=$('#board')
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let demo, source, values, selected, drafts, historyStack, scope, recording, build
let layout='active'
const entry=(key=source,area=scope)=>drafts.get(area+'/'+key) || {}
const effective=key=>({Tap:key,...entry(key,'Everywhere'),...entry(key)})
const inherited=g=>scope!=='Everywhere'&&!Object.hasOwn(entry(),g)
const label=g=>g==='Combo'?source+' + '+(values.partner||'J'):g
const compact=value=>symbol[value]||value.replace(/^Open /,'')
function keyface(value){
  const display=compact(value)
  const name=['Control','Shift','Command','Option','Caps Lock'].includes(value)?value:''
  return `<span class="face" data-size="${display.length>5?'long':display.length>2?'word':'letter'}">
    ${value==='Caps Lock'?'<img src="../frames/caps-lock.png" alt="">':safe(display)}
    ${name?'<span>'+name+'</span>':''}</span>`
}

// Hit areas in native snapshot coordinates. Use the actual keyboard artwork for every key.
const keys=[]
function keyboardRow(y,x,items,step=77){
  for(const item of items){
    const [name,width=67,pitch=step]=Array.isArray(item)?item:[item]
    keys.push({name,x,y,width,height:67})
    x+=pitch
  }
}
keyboardRow(25,15,[['Escape',103,112],...Array.from({length:12},(_,i)=>'F'+(i+1)),'Touch ID'])
keyboardRow(103,15,['Backtick',...'1234567890-=', ['Delete',103]])
keyboardRow(182,15,[['Tab',103,113],...'QWERTYUIOP[]','Backslash'])
keyboardRow(261,15,[['Caps Lock',125,134],...'ASDFGHJKL','Semicolon','Quote',['Return',122]])
keyboardRow(339,15,[['Left Shift',164,174],...'ZXCVBNM,./',['Right Shift',168]])
keyboardRow(417,15,['Globe','Left Control','Left Option',['Left Command',92,101],['Space',383,393],['Right Command',92,102],'Right Option'])
for(const [name,x,y] of [['Left',920,456],['Down',987,456],['Up',987,417],['Right',1055,456]])keys.push({name,x,y,width:60,height:29})
for(const {name,x,y,width,height} of keys){
  if(name==='Touch ID')continue
  const b=document.createElement('button')
  b.dataset.key=name
  b.style.cssText=`left:${100*x/1135}%;top:${100*y/491}%;width:${100*width/1135}%;height:${100*height/491}%`
  b.onclick=()=>recording?.kind==='output'?assign(recording.gesture,name,recording.partner):selectKey(name)
  board.append(b)
}
function updateBoard(){
  for(const b of all('#board button')){
    const name=b.dataset.key,rule=effective(name)
    const used=gestures.filter(g=>rule[g])
    const summary=used.map(g=>g+' → '+rule[g]).join(', ')
    b.setAttribute('aria-pressed',name===source)
    b.setAttribute('aria-label',name+', '+summary)
    b.title=name+' · '+summary
    const count=used.length-1-Number(Boolean(rule.Hold))
    const marks=[rule.Hold?compact(rule.Hold):'',count?'+'+count:''].filter(Boolean)
    b.innerHTML=(rule.Tap!==name?'<span>'+safe(compact(rule.Tap))+'</span>':'')+
      (marks.length?'<i>'+marks.join(' ')+'</i>':'')
  }
}
function loadExample(id,empty=false){
  demo=id
  build=empty
  source=examples[id][0]
  scope='Everywhere'
  drafts=new Map()
  if(!empty)drafts.set(scope+'/'+source,{...examples[id][1]})
  selected=!empty&&examples[id][1].Hold?'Hold':'Tap'
  historyStack=[]
  $('#comparison').value=layout='active'
  render()
}
function selectKey(name){
  source=name
  selected='Tap'
  render()
  $('#live').textContent='Editing '+source
}
function guidance(){
  const [key,target,goal]=examples[demo]
  let hint
  if(source!==key)hint='Select another key to inspect it. Each key keeps its own assignments until you reset or switch examples.'
  else if(scope!=='Everywhere')hint='Changes here affect Safari only. Return to Everywhere to check the original.'
  else if(values.Tap!==target.Tap)hint=target.Tap==='Escape'?'Choose action → Escape. No behavior menu is needed.':'Choose action → search for “Calculator” and select Open Calculator.'
  else if(target.Hold&&values.Hold!==target.Hold)hint=values.Hold?'Select Hold, then choose Control.':'Add behavior → Hold → Control. Your tap stays in place.'
  else if(target['Double tap']&&target['Double tap']!==values['Double tap'])hint=(values['Double tap']?'Select Double tap and choose ':'Add behavior → Double tap → ')+target['Double tap']+'.'
  else if(demo==='plain')hint='Try a tap, then select the output key to record a different shortcut.'
  else if(demo==='dual')hint='Try Tap, then Hold + P. Clear Hold and check that F still types. Undo brings Control back.'
  else if(demo==='calculator')hint='Choose action and search for “brace” to switch from an app to a symbol.'
  else hint='Try each action, then clear Double tap. Check which assignments remain.'
  $('#goal').textContent=source!==key?'Editing '+source:goal
  $('#instruction').textContent=hint
  $('#begin').textContent=build?'Show finished example':'Start from scratch'
}
function feedback(used){
  if(layout==='full')return 'All options · Empty slots make the possibilities visible, but they compete with the actions already assigned.'
  if(layout==='pair')return 'One at a time · Open the menu below the source key. A dot indicates an assignment. You have to select it to read the value.'
  if(scope!=='Everywhere')return 'A Safari override changes just that action in Safari. Inherited assignments still come from Everywhere.'
  if(used.length===1)return 'The first edit fits in one pair. Click the left key to record an input, the right to record an output, or use Choose action to browse. Even an app launch takes just this much room.'
  return 'The pair edits one assignment. The list shows '+(used.length===2?'both actions':'all '+used.length+' actions')+'. Select any line to edit it, or clear an extra behavior without disturbing the tap.'
}
function render(added=''){
  recording=null
  values=effective(source)
  if(!values[selected])selected='Tap'
  const used=gestures.filter(g=>values[g])
  const pair=layout==='pair'
  const rows=layout==='full'?gestures:!pair&&used.length>1?used:[]
  const clear=g=>`<button class="clear" data-clear="${g}" aria-label="Clear ${label(g)} only" title="Clear ${label(g)} only">Clear</button>`
  const canClear=g=>!inherited(g)&&(g!=='Tap'||values.Tap!==source||scope!=='Everywhere')
  const override=scope==='Everywhere'&&Object.keys(entry(source,'Safari')).length
  const current=values[selected]
  $('#mapper').innerHTML=`
    <div class="scope"><label for="area">Applies to</label>
    <select id="area"><option>Everywhere</option><option>Safari</option></select></div>
    <div class="kpPair">
      <button id="sourceKey" aria-label="Record input key, currently ${safe(source)}">${keyface(source)}</button>
      <span aria-hidden="true">→</span>
      <button id="record" aria-label="Record output for ${label(selected)}, currently ${safe(current)}">${keyface(current)}</button>
      ${pair?`<button id="current">${label(selected)} ⌄</button>`:`<span>${label(selected)}</span>`}
      ${canClear(selected)?`<button id="restore" title="Reset ${label(selected)}" aria-label="Reset ${label(selected)}">↺</button>`:'<span></span>'}
      <button id="action" aria-label="Choose action for ${label(selected)}, currently ${safe(current)}">Choose action ⌄</button>
    </div>
    ${override?'<button id="overrides">Also customized in Safari ›</button>':''}
    ${inherited(selected)&&!rows.length?'<div class="inherited">Inherited from Everywhere</div>':''}
    ${rows.length?`<div class="rows" role="group" aria-label="${used.length} assignments">${rows.map(g=>`<div class="row ${values[g]?'set':'empty'} ${g===added?'added':''}">
      <button data-gesture="${g}" aria-label="${safe(source)}, ${label(g)}, ${safe(values[g]||'Add')}" aria-pressed="${selected===g}"><span>${selected===g?'✓':''}</span><span>${label(g)}</span><strong>${safe(values[g]||'Add…')}${inherited(g)&&values[g]?'<i>Inherited</i>':''}</strong></button>
      ${values[g]&&g!=='Tap'&&canClear(g)?clear(g):''}</div>`).join('')}</div>`:''}
    ${layout==='active'&&used.length<gestures.length?'<button id="add">＋ Add behavior</button>':''}
    ${pair&&selected!=='Tap'&&canClear(selected)?clear(selected):''}
    ${values.Hold&&!pair?`<button id="timing" aria-expanded="false">› Timing</button><label id="delay" hidden>Hold after <input type="range" min="150" max="550" step="25" value="${values.delay||250}"><output>${values.delay||250} ms</output></label>`:''}`
  $('#area').value=scope
  $('#area').onchange=e=>switchScope(e.target.value)
  if(override)$('#overrides').onclick=()=>switchScope('Safari')
  $('#sourceKey').onclick=()=>listen('input')
  if(selected==='Hold')$('#record').setAttribute('aria-label','Choose a modifier or layer. Current hold is '+current)
  $('#record').onclick=e=>{
    if(selected!=='Hold')return listen('output')
    openPicker(e.currentTarget)
    actions('Hold')
  }
  $('#action').onclick=e=>{openPicker(e.currentTarget);actions(selected)}
  for(const b of all('#action,#add,#current,#record[aria-label^="Choose"]')){
    b.setAttribute('aria-haspopup','dialog')
    b.setAttribute('aria-controls','choose')
    b.setAttribute('aria-expanded','false')
  }
  if(canClear(selected))$('#restore').onclick=()=>resetGesture(selected)
  $('#current')?.addEventListener('click',triggers)
  $('#add')?.addEventListener('click',triggers)
  all('[data-gesture]').forEach(b=>b.onclick=()=>edit(b.dataset.gesture))
  all('[data-clear]').forEach(b=>b.onclick=()=>resetGesture(b.dataset.clear))
  all('[data-demo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.demo===demo))
  $('#undo').disabled=!historyStack.length
  $('#reading').textContent=feedback(used)
  if($('#timing')){
    $('#timing').onclick=e=>{
      const open=$('#delay').hidden
      $('#delay').hidden=!open
      e.target.setAttribute('aria-expanded',open)
      e.target.textContent=(open?'⌄':'›')+' Timing'
    }
    const slider=$('#delay input')
    slider.oninput=()=>$('#delay output').textContent=slider.value+' ms'
    slider.onchange=()=>{
      remember()
      values.delay=Number(slider.value)
      drafts.set(scope+'/'+source,{...entry(),delay:values.delay})
      $('#undo').disabled=false
      $('#preview').textContent='Hold threshold · '+values.delay+' ms'
    }
  }
  guidance()
  updateBoard()
  const sample=$('#rehearsal')
  sample.hidden=!(source==='F'&&values.Tap==='F'&&values.Hold==='Control')
  sample.querySelector('span').textContent=''
  sample.className=''
  $('#presses').innerHTML=used.map(g=>`<button data-test="${g}">${label(g)}</button>`).join('')+
    (values.Hold==='Control'?'<button data-test="chord">Hold + P</button>':'')
  $('#preview').textContent='Choose a gesture to preview it.'
  all('[data-test]').forEach(b=>b.onclick=()=>preview(b.dataset.test))
}
function preview(g){
  const chord=g==='chord'
  const sample=$('#rehearsal')
  if(!sample.hidden){
    if(g==='Tap')sample.querySelector('span').textContent='f'
    sample.classList.toggle('up',chord)
  }
  const result=chord?'⌃P · Move up a line':values[g]
  $('#preview').textContent=chord?source+' + P → '+result:label(g)+' '+(g==='Combo'?'':source)+' → '+result
  const key=all('#board button').find(b=>b.dataset.key===source)
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    const target=key||$('#sourceKey')
    const duration=g==='Hold'||chord?values.delay||250:155
    target.animate([{backgroundColor:'#007affbb'},{backgroundColor:'#007affbb',offset:.72},{backgroundColor:'transparent'}],{duration,iterations:g==='Double tap'?2:g==='Triple tap'?3:1})
  }
}
function switchScope(next){scope=next;render();$('#area').focus({preventScroll:true})}
function remember(){historyStack.push({drafts:new Map(drafts),source,scope,selected})}
function finish(message,added=''){
  render(added)
  $('#live').textContent=$('#preview').textContent=message
  const focus=$('[data-gesture][aria-pressed=true]')||$('#action')
  focus.focus({preventScroll:true})
  if(focus.closest('.rows'))focus.closest('.rows').scrollTop=Math.max(0,focus.parentElement.offsetTop-48)
}
function resetGesture(g){
  remember()
  const next={...entry()}
  delete next[g]
  if(g==='Hold')delete next.delay
  if(g==='Combo')delete next.partner
  drafts.set(scope+'/'+source,next)
  selected='Tap'
  finish('Reset '+label(g)+' only. Tap → '+effective(source).Tap)
}
function assign(g,value,partner){
  remember()
  const added=!values[g]
  const next={...entry(),[g]:value}
  if(partner)next.partner=partner
  drafts.set(scope+'/'+source,next)
  selected=g
  choose.close()
  finish(label(g)+' → '+value,added?g:'')
}
$('#undo').onclick=()=>{
  if(!historyStack.length)return
  ;({drafts,source,scope,selected}=historyStack.pop())
  finish('Undone · '+source+' · '+scope)
}
$('#reset').onclick=()=>loadExample(demo)
$('#begin').onclick=()=>loadExample(demo,!build)
$('#comparison').onchange=e=>{layout=e.target.value;render();$('#examples').scrollIntoView({block:'start'})}
all('[data-demo]').forEach(b=>b.onclick=()=>loadExample(b.dataset.demo))

// Only listen while a keycap is explicitly armed. The browser never sends an action to macOS.
function listen(kind,gesture=selected,partner){
  if(recording?.kind===kind){render();return}
  if(recording)render()
  recording={kind,gesture,partner}
  const button=$(kind==='input'?'#sourceKey':'#record')
  button.focus({preventScroll:true})
  button.innerHTML='<span class="face listening">Press a key…</span>'
  $('#preview').textContent='Press a key or select one on the keyboard. Escape cancels.'
}
document.addEventListener('keydown',e=>{
  if(!recording)return
  if(e.key==='Tab'||e.key==='Escape'){
    if(e.key==='Escape')e.preventDefault()
    const target=recording?.kind==='input'?'#sourceKey':'#record'
    render()
    $(target).focus({preventScroll:true})
    return
  }
  if(['Shift','Control','Alt','Meta','Dead','Unidentified'].includes(e.key)||e.repeat)return
  e.preventDefault()
  const name=({' ':'Space',Enter:'Return',Backspace:'Delete'})[e.key]||(e.key.length===1?e.key.toUpperCase():e.key)
  if(recording?.kind==='input')selectKey(name)
  else assign(recording.gesture,(e.ctrlKey?'⌃':'')+(e.altKey?'⌥':'')+(e.shiftKey?'⇧':'')+(e.metaKey?'⌘':'')+name,recording.partner)
})
document.addEventListener('pointerdown',e=>{
  if(recording&&!e.target.closest('#board button,#sourceKey,#record')){
    recording=null
    $('#sourceKey').innerHTML=keyface(source)
    $('#record').innerHTML=keyface(values[selected])
    $('#preview').textContent='Recording stopped.'
  }
})
window.addEventListener('blur',()=>{if(recording)render()})
// A single popover keeps the original key in view as the choices narrow.
const pickerBack=$('#pickerBack')
const pickerSearch=$('#pickerSearch')
const options=$('#options')
let anchor,backPage
function placePicker(){
  if(!choose.open)return
  const bounds=$('.inspector').getBoundingClientRect()
  const r=anchor.getBoundingClientRect()
  const side=bounds.left>choose.offsetWidth+32 && innerWidth>820
  choose.classList.toggle('side',side)
  if(!side){choose.removeAttribute('style');return}
  const target=r.top+r.height/2
  // Keep the search field under the pointer when results narrow.
  const room=Math.min(480,innerHeight-18)
  const height=pickerSearch.hidden?choose.offsetHeight:room
  const top=Math.max(8,Math.min(target-height/2,innerHeight-height-10))
  choose.style.left=bounds.left-choose.offsetWidth-12+'px'
  choose.style.top=top+'px'
  choose.style.setProperty('--pointer',Math.max(18,Math.min(choose.offsetHeight-18,target-top))+'px')
}
function openPicker(button){
  anchor=button
  anchor.setAttribute('aria-expanded','true')
  anchor.focus({preventScroll:true})
}
choose.onclose=()=>anchor?.setAttribute('aria-expanded','false')
$('#dismiss').onclick=()=>choose.close()
window.addEventListener('resize',placePicker)
window.addEventListener('scroll',placePicker,{passive:true})
function showChoices(title,markup,back=null,search=false){
  backPage=back
  pickerBack.hidden=!back
  pickerBack.onclick=back
  $('#chooseTitle').textContent=title
  pickerSearch.hidden=!search
  pickerSearch.value=''
  options.innerHTML=markup
  options.style.minHeight=''
  options.scrollTop=0
  if(!choose.open)choose.showModal()
  placePicker()
  const target=search&&matchMedia('(pointer:fine)').matches?pickerSearch:options.querySelector('button')
  target?.focus({preventScroll:true})
}
const arrow='<span class="disclose" aria-hidden="true">›</span>'
const topic=text=>'<div class="topic">'+text+'</div>'
const branch=(key,title,note='')=>`<button data-page="${key}"><span>${title}${note?'<span class="detailText">'+note+'</span>':''}</span>${arrow}</button>`
const descriptions={
  'Hold':'While the key is down',
  'Double tap':'Press twice in a row',
  'Triple tap':'Press three times in a row',
  Shift:'Press with Shift',
  Combo:'Press with another key'
}
function triggers(event){
  openPicker(event.currentTarget)
  const pair=layout==='pair'
  function page(more=false){
    const available=gestures.filter(g=>pair||!values[g])
    const first=available.filter(g=>['Hold','Double tap'].includes(g))
    const rest=available.filter(g=>!first.includes(g))
    const nested=more&&first.length>0
    const list=pair?available:nested||!first.length?rest:first
    const lines=list.map(g=>{
      const mark=g===selected?'✓':values[g]?'<i aria-label="configured"></i>':''
      return `<button data-trigger="${g}"><span>${g}${pair?'':'<span class="detailText">'+descriptions[g]+'</span>'}</span>${pair?'<b>'+mark+'</b>':arrow}</button>`
    }).join('')
    const extra=!pair&&!more&&first.length&&rest.length?'<hr>'+branch('more','More behaviors',rest.join(' · ')):''
    showChoices((pair?'Behavior':nested?'More behaviors':'Add behavior')+' · '+source,lines+extra,nested?()=>page():null)
    const moreButton=$('[data-page="more"]')
    if(moreButton)moreButton.onclick=()=>page(true)
    all('[data-trigger]').forEach(b=>b.onclick=()=>edit(b.dataset.trigger,()=>page(more)))
  }
  page()
}
function edit(g,back){
  if(values[g]){
    choose.close()
    selected=g
    finish('Editing '+label(g)+' → '+values[g])
    return
  }
  if(!back)openPicker($('[data-gesture="'+g+'"]'))
  if(g!=='Combo')return actions(g,back)
  function partners(){
    const keys=['J','K','L','Space'].filter(k=>k!==source)
    showChoices('Combine '+source+' with…',keys.map(k=>`<button data-partner="${k}">${k} ${arrow}</button>`).join(''),back)
    all('[data-partner]').forEach(b=>b.onclick=()=>actions(g,partners,b.dataset.partner))
  }
  partners()
}
function actions(g,back=null,partner){
  const isHold=g==='Hold'
  const catalog=isHold?held:families
  const title=(partner?source+' + '+partner:label(g)+' '+source)
  const current=values[g]
  const groups=Object.keys(catalog)
  const output=(v,group='')=>`<button data-value="${safe(v)}"><span>${safe(v)}${group?'<span class="detailText">'+group+'</span>':''}</span><b>${current===v?'✓':symbol[v]||''}</b></button>`
  const showList=group=>catalog[group].map(v=>output(v)).join('')
  function browse(page='home'){
    let content,name,previous
    if(page==='home'){
      name=title+' · Choose action'
      previous=back
      if(isHold){
        content=topic('Modifiers')+showList('Modifiers')+'<hr>'+branch('Layers','Switch layer')
      }else{
        const common=['Escape','Tab','Return']
        if(current&&current!==source&&!common.includes(current))common.unshift(current)
        content=common.map(v=>output(v)).join('')+branch('Keys','All keys')+'<hr>'+
          '<button data-record>Record a shortcut…</button>'+branch('browse','Browse actions','Apps, symbols, system actions and more')
      }
    }else if(page==='browse'){
      name='Browse actions'
      previous=()=>browse()
      content=['Apps','Symbols','Shortcuts','System actions','More'].map(k=>branch(k,k,k==='More'?'Folders, URLs and scripts':'')).join('')
    }else{
      name=page==='Keys'?'All keys':page
      previous=()=>browse(page==='Keys'||isHold?'home':'browse')
      content=showList(page)
    }
    showChoices(name,content,previous,true)
    pickerSearch.placeholder=isHold?'Find a modifier or layer':'Search all keys and actions'
    function connect(){
      all('[data-value]').forEach(b=>b.onclick=()=>assign(g,b.dataset.value,partner))
      all('[data-page]').forEach(b=>b.onclick=()=>browse(b.dataset.page))
      const record=$('[data-record]')
      if(record)record.onclick=()=>{choose.close();listen('output',g,partner)}
    }
    connect()
    const visibleHeight=options.offsetHeight
    pickerSearch.oninput=()=>{
      const q=pickerSearch.value.trim().toLowerCase()
      options.style.minHeight=q?Math.min(visibleHeight,innerHeight*.46)+'px':''
      const hits=groups.flatMap(k=>catalog[k].map(v=>({k,v}))).filter(({k,v})=>(v+' '+k+' '+(symbol[v]||'')).toLowerCase().includes(q))
      const rank=v=>v.toLowerCase()===q?0:v.toLowerCase().startsWith(q)?1:2
      hits.sort((a,b)=>rank(a.v)-rank(b.v))
      options.innerHTML=q?hits.map(({k,v})=>output(v,k)).join('')||'<p class="sub">No matching example. Try another search.</p>':content
      options.scrollTop=0
      connect()
      placePicker()
    }
  }
  browse()
}
choose.addEventListener('cancel',e=>{
  if(!pickerSearch.hidden&&pickerSearch.value){
    e.preventDefault()
    pickerSearch.value=''
    pickerSearch.oninput()
    pickerSearch.focus()
  }
})
document.addEventListener('keydown',e=>{
  if(choose.open){
    if(e.target===pickerSearch&&e.key==='Enter'){
      e.preventDefault()
      const first=options.querySelector('button')
      if(pickerSearch.value.trim())first?.click()
      else first?.focus()
      return
    }
    if(e.key==='ArrowLeft'&&backPage&&(e.target!==pickerSearch||!pickerSearch.value)){
      e.preventDefault()
      backPage()
      return
    }
    if(e.key==='ArrowRight'&&e.target.closest('#options button')?.querySelector('.disclose')){
      e.preventDefault()
      e.target.closest('button').click()
      return
    }
  }
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  const targets=choose.open?all('#options button'):all('[data-gesture]')
  const index=targets.indexOf(document.activeElement)
  if(!targets.length||(index<0&&document.activeElement!==pickerSearch))return
  e.preventDefault()
  if(index<0){targets[e.key==='ArrowUp'?targets.length-1:0].focus();return}
  if(index===0&&e.key==='ArrowUp'&&choose.open&&!pickerSearch.hidden){pickerSearch.focus();return}
  targets[(index+(e.key==='ArrowUp'?-1:1)+targets.length)%targets.length].focus()
})
const params=new URLSearchParams(location.search)
const requestedExample=params.get('example')
const menus={
  keys:['plain','#action'],
  behavior:['dual','#add'],
  hold:['dual','#add','[data-trigger="Hold"]'],
  apps:['calculator','#action','[data-page="browse"]','[data-page="Apps"]']
}
function tryMenu(id){
  const [example,...steps]=menus[id]
  loadExample(example,true)
  const inspector=$('.inspector')
  if(innerWidth>820&&innerHeight>=750)$('#examples').scrollIntoView({block:'start'})
  else inspector.scrollIntoView({block:'center'})
  for(const selector of steps)$(selector).click()
  placePicker()
}
loadExample(Object.hasOwn(examples,requestedExample)?requestedExample:'plain')
all('[data-menu]').forEach(b=>b.onclick=()=>tryMenu(b.dataset.menu))
if(Object.hasOwn(menus,params.get('menu'))){
  window.addEventListener('load',()=>requestAnimationFrame(()=>tryMenu(params.get('menu'))))
}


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

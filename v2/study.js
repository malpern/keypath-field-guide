const $ = selector => document.querySelector(selector)
const $$ = selector => Array.from(document.querySelectorAll(selector))
const ids = ['o','w','u','f']
let firstPlay=true
let pair=['o','w'], task='setup', step=1, zoom=true, timer
const byId = new Map(Object.values(books).flatMap(book=>book.rows.map(row=>[row[0],{book,row}])))
const frame = id => byId.get(id).row
const pathFor = id => 'frames/'+id+'.webp'
const still = (id,caption) => {
  const [key,desc,x,y,w,h,width] = frame(id)
  const size=zoom?(id==='u3'&&step===3?491:width):840, viewH=size/2
  const left=Math.min(840-size,Math.max(0,(id==='u3'&&step===3?370:x)-size/2))
  const top=Math.min(560-viewH,Math.max(0,y-viewH/2))
  return `<button class="shot ${zoom?'crop':'wide'}" data-id="${id}" aria-label="Enlarge ${byId.get(id).book.name}. ${caption||desc}">
  <span class="film" style="width:${84000/size}%;left:${-left*100/size}%;top:${-top*100/viewH}%">
    <img src="${pathFor(key)}" alt="${caption||desc}" width="1440" height="960">
    <span class="focus" style="width:${w/8.4}%;height:${h/5.6}%;left:${(x-w/2)/8.4}%;top:${(y-h/2)/5.6}%"></span>
  </span><span class="expand">⤢</span></button>`
}
// Normalize the two roles so a parameter swap can be seen across layouts.
function roles(article,id){
 const moved=id==='f'||id==='w'
 let tap='F', hold='—'
 if(task==='setup'){
   if(step===1&&moved){tap='Empty';hold='F'}
   if(step===2){hold=moved?'F':id==='u'?'Ctrl':'—'}
   if(step>2)hold='Ctrl'
 }else{
   if(!step||step===1&&id==='w')hold='Ctrl'
   if(step===1&&id==='f')tap='Ctrl'
 }
 const strip=article.querySelector('.roles')
 strip.querySelector('.tapValue').textContent=tap
 strip.querySelector('.holdValue').textContent=hold
 strip.dataset.state=tap==='Empty'?'moved':tap==='Ctrl'?'changed':'kept'
 strip.querySelector('.status').textContent=tap==='Empty'?'F moved':tap==='Ctrl'?'Check tap':hold==='F'?'Two Fs':task==='restore'&&id==='w'&&step===1?'Confirm':step===0&&task==='setup'?'Starting key':hold==='Ctrl'?'Both set':'Tap intact'
}
function makePair(){
 $('.pair').innerHTML=pair.map((id,i)=>`<article><div class="selectline"><select aria-label="Editor ${i+1}">${ids.map(o=>`<option value="${o}" ${o===id?'selected':''}>${books[o].name}</option>`).join('')}</select><small></small></div><div class="scene"></div><div class="roles"><span>Tap <b class="tapValue"></b></span><span>Hold <b class="holdValue"></b></span><strong class="status"></strong></div><p class="explain"></p></article>`).join('')
 $$('.pair select').forEach((select,i)=>select.onchange=()=>{
  stop();if(pair[1-i]===select.value)pair[1-i]=pair[i]
  pair[i]=select.value;render()
 })
}
function render(){
 const t=tasks[task]
 $('#brief').textContent=t.brief
 $$('#task button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(task==='restore'))))
 if($('#steps').childElementCount!==t.names.length){
 $('#steps').innerHTML=t.names.map((n,i)=>`<button aria-label="Step ${i+1} · ${n}"><b>${i+1}</b> <span>${n}</span></button>`).join('')
 $$('#steps button').forEach((b,i)=>b.onclick=()=>go(i))
 }
 $$('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',String(step===i)))
 $('#prev').disabled=!step
 $('#next').disabled=step===t.names.length-1
 $$('.pair article').forEach((a,i)=>{
   const id=pair[i], book=books[id], name=book[task][step], caption=extraText[task+'-'+id+'-'+step]||frame(name)[1]
   a.querySelector('select').value=id
   a.querySelector('small').textContent=book.model
   a.querySelector('.scene').innerHTML=still(name,caption)
   a.querySelector('.explain').textContent=caption
   roles(a,id)
 })
 $('#take').innerHTML='<b>'+t.names[step]+'</b><span>'+t.lessons[step]+'</span>'
 $('#zoom').textContent=zoom?'Show full screens':'Focus on the edit'
}
function stop(){clearInterval(timer); timer=null; $('#play').textContent=step===tasks[task].names.length-1?'↻ Replay':'▶ Play'}
function go(i){firstPlay=false;step=Math.min(tasks[task].names.length-1,Math.max(0,i));stop(); render()}
$('#prev').onclick=()=>go(step-1)
$('#next').onclick=()=>go(step+1)
$('#zoom').onclick=()=>{zoom=!zoom;stop();render()}
$$('#task button').forEach((b,i)=>b.onclick=()=>{task=i?'restore':'setup';go(0)})
$('#play').onclick=()=>{
 if(timer)return stop()
 if(firstPlay||step===tasks[task].names.length-1)go(0)
 if(matchMedia('(max-width: 700px)').matches)$('#viewer').scrollIntoView({block:'start'})
 $('#play').textContent='Ⅱ Pause'
 timer=setInterval(()=>{step++;render();if(step===tasks[task].names.length-1)stop()},4800)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
makePair();render()
$('#matrix').innerHTML='<div class="row heading"><span>Editor</span><span>First decision</span><span>Original letter</span><span>Return to plain F</span></div>'+ids.map(id=>{
 const book=books[id]
 return `<div class="row"><strong>${book.name}</strong>${book.matrix.map((v,i)=>`<button class="cell" data-editor="${id}" data-step="${i}" title="Compare this moment"><small>${['Start','Tap','Restore'][i]}</small>${v} <span>↗</span></button>`).join('')}<p>${book.insight}</p></div>`
}).join('')
$$('.cell').forEach(el=>el.onclick=()=>{
 const {editor:id,step:s}=el.dataset
 task=s==='2'?'restore':'setup'
 pair=[id,({o:'w',w:'o',f:'u',u:'f'})[id]]
 go(s==='0'?0:1)
 $('#compare').scrollIntoView();$('.pair select').focus({preventScroll:true})
})
function exhibit(where,items){
 const box=$(where)
 box.innerHTML='<div class="switch">'+items.map(([label])=>'<button>'+label+'</button>').join('')+'</div><div class="show"></div>'
 const buttons=Array.from(box.querySelectorAll('button'))
 function choose(i){
  const [label,id,caption]=items[i]
  buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
  const prev=zoom;zoom=true
  box.querySelector('.show').innerHTML=still(id)+'<p>'+caption+'</p>'
  zoom=prev
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i));choose(0)
}
exhibit('#counter',[['Existing hold','z4','ZMK · Changing Command to Control left F in the tap field.'],['Plain letter','f3','ZMK · Changing Key Press to Mod/Tap moved F to Hold.'],['Reverse','f11','ZMK · Switching back kept Control. I had to reselect F.']])
exhibit('#preset',[['Custom','w7','Wootility · A new custom binding starts with a blank Tap field.'],['Preset','wp1','Wootility · A preset keeps Caps on tap and adds Fn 2 on hold.']])
exhibit('#teach',[['After choosing','o4','Oryx · Home-row advice appears once the assignment makes it relevant.'],['While trying','w13','Wootility · The tester records a released F beside the binding.']])
$('#sourceList').innerHTML=ids.map(id=>{const b=books[id];return `<div><a href="${b.url}">${b.name} ↗</a><button class="under" data-id="${b.rows[0][0]}">${b.rows.length} frames →</button></div>`}).join('')
$('#extra').innerHTML=['b2','m1'].map(id=>'<div>'+still(id)+'<a href="'+byId.get(id).book.url+'">'+byId.get(id).book.name+' ↗</a></div>').join('')
const dlg=$('#light')
let book, pos
function resetScale(){
 $('#full').classList.remove('large')
 $('#actual').textContent='Zoom in'
}
function showFrame(delta=0){
 pos+=delta;resetScale()
 const [id,description]=book.rows[pos]
 $('#lightTitle').textContent=book.name+' · '+(pos+1)+' / '+book.rows.length
 $('#full img').src=pathFor(id);$('#full img').alt=description
 $('#caption').textContent=description
 $('#backFrame').disabled=!pos
 $('#nextFrame').disabled=pos===book.rows.length-1
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-id]');if(!btn)return
 const id=btn.dataset.id;stop();book=byId.get(id).book;pos=book.rows.indexOf(frame(id));showFrame();dlg.showModal()
})
$('#backFrame').onclick=()=>{if(pos)showFrame(-1)}
$('#nextFrame').onclick=()=>{if(pos+1<book.rows.length)showFrame(1)}
$('#close').onclick=()=>dlg.close()
dlg.onkeydown=e=>{if(e.key==='ArrowLeft')$('#backFrame').click();if(e.key==='ArrowRight')$('#nextFrame').click()}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
$('#actual').onclick=()=>{
 if($('#full').classList.toggle('large')){
 $('#actual').textContent='Fit'
 const el=$('#full'), [,,x,y]=book.rows[pos]
 el.scrollLeft=x/840*el.scrollWidth-el.clientWidth/2;el.scrollTop=y/560*el.scrollHeight-el.clientHeight/2
 }else resetScale()
}
$('#full img').onclick=()=>$('#actual').click()


// The two playable examples share a simple illustrative threshold.
const delay=350
function bindPress(el,down,up,cancel){
 el.onpointerdown=e=>{
   if(e.button!==0)return
   el.setPointerCapture(e.pointerId);down()
 }
 el.onpointerup=up
 el.onpointercancel=cancel
 el.oncontextmenu=e=>e.preventDefault()
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)down()}}
 el.onkeyup=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();up()}}
 el.onclick=e=>{if(e.detail===0){down();up()}}
 el.onblur=cancel
}
const art=$('.plate')
let artTimer,artEnd,started=false,long=false
function artStop(){
 clearTimeout(artTimer);clearTimeout(artEnd);started=false;art.className='plate'
 $('#instruct').textContent='Try a tap or a long press on the key.'
}
bindPress($('#press'),()=>{
 artStop();started=true;long=false;art.classList.add('down')
 artTimer=setTimeout(()=>{long=true;art.classList.add('holding');$('#instruct').textContent='Hold · Control is down. Release to let go.'},delay)
},()=>{
 if(!started)return
 clearTimeout(artTimer);started=false;art.classList.remove('down')
 if(!long)art.classList.add('tapping')
 $('#instruct').textContent=long?'Released · Control is up. No letter typed.':'Tap · You typed f.'
 artEnd=setTimeout(artStop,2250)
},artStop)
const dirs={I:'↑',J:'←',K:'↓',L:'→'}, names={I:'Up',J:'Left',K:'Down',L:'Right'}
const initial={tap:'f',hold:''}
let rule={...initial},saved={...initial},historyStack=[],active=false,held=false,output='',holdTimer,exampleTimer
$('#board').innerHTML=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map(row=>'<div>'+Array.from(row,k=>`<button type="button" data-key="${k}" aria-label="${k}">${k}</button>`).join('')+'</div>').join('')
const mainKey=$('[data-key="F"]')
const say=s=>$('#result').textContent=s
function legends(on=false){
 $$('[data-key]').forEach(b=>{
 const k=b.dataset.key,arrow=on&&rule.hold==='Arrows'&&dirs[k]
 if(k!=='F')b.textContent=arrow||k
 b.classList.toggle('lit',!!arrow)
 b.setAttribute('aria-label',arrow?names[k]+' arrow':k)
 })
}
function cancelPress(){
 clearTimeout(holdTimer);clearTimeout(exampleTimer)
 active=false;held=false;mainKey.classList.remove('pressed');$('#meter').className='';legends()
}
function sync(){
 cancelPress()
 $('#tap').value=rule.tap;$('#hold').value=rule.hold
 const name=rule.hold||'Plain key',dirty=rule.tap!==saved.tap||rule.hold!==saved.hold
 mainKey.innerHTML='F<small>'+({Control:'⌃',Command:'⌘',Arrows:'↔'}[name]||'')+'</small>'
 $('#summary').textContent='Tap F for '+rule.tap+'. '+(rule.hold?'Hold F for '+(name==='Arrows'?'arrow keys':name)+'.':'Add a hold to give F a second job.')
 $('#remove').disabled=!rule.hold;$('#undo').disabled=!historyStack.length;$('#save').disabled=!dirty
 $('#dirty').textContent=dirty?'Unsaved draft':'Saved in demo'
 $('#chordTest').disabled=!rule.hold;$('#chordTest').textContent=name==='Arrows'?'Hold F + J':'Hold F + C'
 say(rule.hold?'Try a tap, then hold F and press '+(name==='Arrows'?'J.':'C.'):'Tap F or choose a hold action.')
}
function modify(change){historyStack.push({...rule});rule={...rule,...change};sync()}
$('#tap').onchange=e=>modify({tap:e.target.value})
$('#hold').onchange=e=>{modify({hold:e.target.value});mainKey.focus({preventScroll:true})}
$('#remove').onclick=()=>{modify({hold:''});say('Hold removed. Tap still sends '+rule.tap+'.')}
$('#undo').onclick=()=>{if(historyStack.length){rule=historyStack.pop();sync();say('Undid last edit. '+$('#summary').textContent)}}
$('#save').onclick=()=>{saved={...rule};sync();say('Saved for this demo until reload.')}
$('#reset').onclick=()=>{rule={...initial};saved={...initial};historyStack=[];sync()}
function begin(){
 if(active)return
 cancelPress();active=true;output=''
 mainKey.classList.add('pressed')
 if(!rule.hold){say('F → '+rule.tap);return}
 $('#meter').className='pending';say('F is down…')
 holdTimer=setTimeout(activate,delay)
}
function activate(){
 held=true;$('#meter').className='activated';legends(true)
 say(rule.hold==='Arrows'?'Arrows on · Try I, J, K or L.':rule.hold+' is down · Press another key.')
}
function end(){
 if(!active)return
 const message=held?output||rule.hold+' released · No letter typed.':'F → '+rule.tap
 cancelPress();say(message)
}
function strike(k){
 if(active&&!held&&rule.hold){clearTimeout(holdTimer);activate()}
 if(!held){say(k+' → '+k.toLowerCase());return}
 output=rule.hold==='Arrows'?(dirs[k]?k+' → '+dirs[k]+' '+names[k]+' arrow':k+' → '+k.toLowerCase()):(rule.hold==='Command'?'⌘':'⌃')+k+(rule.hold==='Command'&&k==='C'?' · Copy':'')
 say(output)
}
bindPress(mainKey,begin,end,()=>{if(active){cancelPress();say('Press canceled.')}})
$$('[data-key]:not([data-key=F])').forEach(b=>{
 b.onpointerdown=e=>{if(active){e.preventDefault();strike(b.dataset.key);b.dataset.hit='yes'}else delete b.dataset.hit}
 b.onclick=e=>{if(!b.dataset.hit||!e.detail)strike(b.dataset.key);delete b.dataset.hit}
})
const mac=$('.mac')
document.addEventListener('keydown',e=>{
 if(dlg.open||e.altKey||e.ctrlKey||e.metaKey||!/^Key[A-Z]$/.test(e.code)||e.target.matches('input, textarea')||e.target.matches('select')&&!active)return
 const r=mac.getBoundingClientRect()
 if(!active&&(r.top>innerHeight*.6||r.bottom<innerHeight*.4))return
 if(!e.repeat){if(e.code==='KeyF')begin();else if(active)strike(e.code.slice(-1))}
})
document.addEventListener('keyup',e=>{if(e.code==='KeyF')end()})
function demo(action){
 cancelPress();begin()
 if(action==='tap'){exampleTimer=setTimeout(end,110);return}
 exampleTimer=setTimeout(()=>{
 if(action==='pair')strike(rule.hold==='Arrows'?'J':'C')
 exampleTimer=setTimeout(end,1050)
 },delay+170)
}
$('#tapTest').onclick=()=>demo('tap')
$('#holdTest').onclick=()=>demo('hold')
$('#chordTest').onclick=()=>demo('pair')
window.addEventListener('blur',()=>{if(active){cancelPress();say('Press canceled.')}artStop()})
sync()

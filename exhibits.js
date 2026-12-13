"use strict";
// Each frame points to a region of the original screenshot, in percent.
const walkthroughs={
first:[
'Point at a key or record it?', 'Choose the input','Choose the output',
['via',0,[27,35,21,13,'The source is a position on the board. Caps Lock sits beside A.'],[16,62,32,20,'The second board is a palette. Pick the replacement here and look back up to check the result.']],
['power',0,[.5,36,18,15,'The first Select button records a press. The row here starts with A.'],[32,36,36,15,'The replacement B stays beside A. The next row shows the reverse mapping.']],
'VIA helps you find a position. PowerToys helps you read a change. In KeyPath, recording a key should light up its position and leave a readable rule behind.'],
gestures:[
'How much should one key reveal?', 'Read the tap','Add a hold',
['oryx',0,[21,9,21,11,'“When tapped” names C. The popover still points to the letter on the board.'],[21,20,56,15,'“Held” is a link in a sentence. The option takes up very little space, but you have to notice it.']],
['baz',0,[39,25,25,6,'The first row pairs Tap with Space. You can already see four more gestures below.'],[39,31,25,27,'Hold has its own row alongside the other gestures. The full list makes the possibilities obvious and each choice equally prominent.']],
'Borrow the sentence from Oryx and the visible next step from Bazecor. One explicit “Add hold” control is enough for the common case.'],
reuse:[
'What makes a good starting point?', 'Find the trigger','See the possibilities',
['moergo',0,[36,61,10,27,'The thumb key is part of a real board. Its position matters when borrowing a layout.'],[0,1,6,41,'The numbered layers let someone explore different jobs for the same keys. Their names alone give few clues about the result.']],
['logi',0,[32,28,35,12,'“Add trigger” leaves room for the user to choose how to start a Smart Action.'],[32,47,35,33,'“Add action” lists familiar outcomes like opening an application or sending a keystroke. The physical arrangement disappears.']],
'Describe the task in words, then put the trigger and affected positions on the reader’s keyboard. A useful pack needs both.'],
scope:[
'Where does the shortcut apply?', 'Find the context','Read the effect',
['uhk',0,[0,55,16,25,'The keymap list sits on the left. The selected map covers the entire board.'],[42,15,32,9,'The strip across the top changes the layer you see. The keys below show its assignments.']],
['android',1,[9,61,61,5,'The constraint lives inside the rule. This shortcut needs Messenger to be open.'],[9,50,82,11,'The device, trigger and action sit together above the condition. One card describes the whole shortcut.']],
'Use the board to see a whole layer. Use a short sentence to describe one exception, especially when it applies to a single app.'],
timing:[
'What does a number feel like?', 'Pick the behavior','Choose the setting',
['woot',0,[40,26,13,12,'Wootility marks the keys that share a Dynamic Keystroke assignment. The selection ties the change to a physical area.'],[61,62,36,16,'A running preset describes an outcome in a game. You can start from an intention before tuning the switch.']],
['vial',0,[19,8,51,32,'The first two slots show the tap and hold actions. The codes make sense to an experienced author.'],[19,72,58,11,'The tapping term is precise. Imagining what 200 ms feels like is a separate task.']],
'The Wooting board measures travel. This Vial field sets time. A Mac can make timing tangible by letting the user try the gesture right beside the setting.'],
safety:[
'When is a change real?', 'Locate the layout','Find Save',
['zmk',0,[0,25,22,34,'Base, Nav, Num and Sym are available on this connected board. Studio edits the live layout.'],[79,6,20,9,'The save icon persists the layout on the board. Its saved state can override a later firmware keymap.']],
['nick',0,[0,0,20,8,'The project name identifies a source keymap. The rendered board is a view of that file.'],[21,0,14,8,'Saving here changes the source. The keyboard still needs new firmware before the edit changes what you type.']],
'A familiar Save button can mean different things. KeyPath should let people try a draft and make it clear when their Mac starts using it.']
};
function guidedPair(t){
 const [title,one,two,l,r,lesson]=walkthroughs[t.id];
 const panel=([id,i])=>`<figure class="guided"><h3>${name(id)}</h3>
 <button class="frame" aria-label="Enlarge original ${name(id)} screenshot" data-shot="${id}:${i}">
 <span class="plane" style="--ratio:${plates[id][i].w/plates[id][i].h}">${image(id,i,cap(id,i),false)}<i></i></span><span class="expand">${zoom}</span></button>
 <figcaption><span>${cap(id,i)}</span> ${link(plates[id][i].src,'Image source')}</figcaption></figure>`;
 return `<section class="walk" aria-label="Guided comparison"><div class="walktop"><h2>${title}</h2><div class="steps" role="group" aria-label="Compare details">${['Overview',one,two].map((v,i)=>`<button data-step="${i}" aria-pressed="${i===0}">${i?i+' · ':''}${v}</button>`).join('')}</div></div>
 <div class="pair" aria-live="polite">${panel(l)}${panel(r)}</div><p class="lesson"><strong>For KeyPath</strong> ${lesson}</p></section>`
}
function setupWalk(t){
 const w=walkthroughs[t.id];
 $$('.steps button').forEach(btn=>btn.onclick=()=>{
 const step=+btn.dataset.step;
 $$('.steps button').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
 $$('.guided').forEach((el,n)=>{
 const [id,i,...notes]=w[3+n],plane=el.querySelector('.plane'),rect=plane.querySelector('i');
 const [x,y,dx,dy,copy]=step?notes[step-1]:[0,0,100,100,cap(id,i)];
 const fit=Math.min(1,plates[id][i].w/plates[id][i].h/1.65);
 const k=step?Math.min(3.5,74/(dx*fit),65/(dy*Math.min(1,1.65/(plates[id][i].w/plates[id][i].h)))):1;
 plane.parentElement.dataset.focus=[(x+dx/2)/100,(y+dy/2)/100].join(',');
 plane.style.transform=`scale(${k}) translate(${50-x-dx/2}%,${50-y-dy/2}%)`;
 rect.style.cssText=`left:${x}%;top:${y}%;width:${dx}%;height:${dy}%;opacity:${step?1:0};border-width:${2/k}px`;
 el.querySelector('figcaption span').textContent=copy;
 })
 })
}
// The atlas codes one example per tool under each question. Other workflows can overlap.
const lenses=[
['Where you start','People arrive with different things in mind. A position suits a physical change. A rule suits a precise exception. A named task gives a newcomer an idea worth trying.',[
['A key on a board','Change the spot under your finger.','via keychron oryx baz uhk vial moergo nick zmk qmk chrys woot','via','Look for Caps Lock beside A.'],
['An input and a result','Record a shortcut or define a trigger.','power input btt android rew','power','Read A → B across one row.'],
['A ready-made choice','Find a rule, preset or routine to adapt.','logi steel kara','logi','Start from an action you recognize.']],
'The useful exception is Logitech. Someone who wants to arrange windows can recognize that task before they have a shortcut in mind. Give KeyPath a task-based Gallery alongside direct editing.','first'],
['How you add power','A shortcut can grow in at least three directions. Each calls for a different preview.',[
['Change the gesture','Keep the key and vary how you press it.','oryx baz vial woot btt','oryx','Tap C to type. Hold it for a second job.'],
['Change the context','Use an app, device, layer or profile.','uhk via keychron moergo zmk qmk chrys power input rew steel','uhk','Switch layers and watch the keys change.'],
['Combine actions or rules','Use a named behavior, macro or sequence.','nick logi kara android','android','Read the trigger and actions as one unit.']],
'Bazecor makes five gestures available at once. For KeyPath the common next step deserves the space. Let a new hold grow out of the tap a person already knows.','gestures'],
['What changes together','A new gesture changes one key. A whole layout can change dozens. Look at how much of your keyboard each example asks you to think about at once.',[
['An individual behavior','A shortcut, action, macro or gesture.','oryx baz vial btt kara logi android via power','vial','A slot can be assigned again.'],
['A layer or layout','A spatial arrangement of keys.','uhk moergo qmk zmk nick chrys keychron','moergo','Copy a navigation layer.'],
['A preset or profile','A group of changes for a task or device.','woot steel rew input','steel','Switch settings together.']],
'MoErgo is a particularly useful model. A navigation layer is small enough to borrow and large enough to do something useful. Show its activation key together with the arrows it unlocks.','reuse']
];
const drawings=[
'<path d="M3 6h120v60H3z" rx="4"/>'+Array.from({length:3},(_,j)=>Array.from({length:6},(_,i)=>`<rect x="${9+i*19}" y="${12+j*17}" width="13" height="12" rx="2" fill="${i===2&&j===1?'#fc8946':'#faf8f1'}"/>`).join('')).join(''),
'<rect x="5" y="17" width="36" height="36" rx="5" fill="#faf8f1"/><rect x="85" y="17" width="36" height="36" rx="5" fill="#ff9453"/><path d="M50 35h25m-7-7 7 7-7 7"/><text x="23" y="41">A</text><text x="103" y="41">B</text>',
'<rect x="32" y="7" width="71" height="44" rx="4" fill="#faf8f1"/><rect x="23" y="15" width="71" height="45" rx="4" fill="#faf8f1"/><rect x="31" y="25" width="14" height="14" rx="2" fill="#ff9453"/><path d="M34 32l3 3 6-7m10 2h30m-30 6h22m-44 12h52"/>',
'<rect x="10" y="18" width="36" height="36" rx="5" fill="#faf8f1"/><text x="28" y="42">F</text><path d="M46 36h15V16h25m-25 20v20h25"/><circle cx="94" cy="16" r="8" fill="#faf8f1"/><circle cx="94" cy="56" r="8" fill="#ff9453"/>',
'<path d="M14 44l49-18 49 18-49 20Z" fill="#faf8f1"/><path d="M14 26l49-18 49 18-49 20Z" fill="#ff9453"/><path d="m36 26 27-10 27 10-27 10zM49 21l27 10m0-10L49 31"/>',
'<path d="M15 36H110"/><circle cx="20" cy="36" r="13" fill="#faf8f1"/><circle cx="63" cy="36" r="13" fill="#faf8f1"/><circle cx="106" cy="36" r="13" fill="#ff9453"/><path d="m100 36 4 4 8-9"/>'
];
function atlas(i){
 const [q,desc,groups,call,id]=lenses[i];
 return intro('Pattern atlas','Twenty tools, three ways to look at them. Choose a question to regroup the same products. Open any name to see the interface and the reasoning behind it.')+
 `<nav class="lensbar" aria-label="Atlas questions">${lenses.map(([title],n)=>`<a href="#atlas/${n}" ${n===i?'aria-current="page"':''}>${title}</a>`).join('')}</nav>
 <p class="lensdesc">${desc}</p>
 <div class="followBar"><label>Follow a tool<select id="follow"><option value="">All tools</option>${[...tools].sort((a,b)=>a.name.localeCompare(b.name)).map(o=>`<option value="${o.id}">${o.name}</option>`).join('')}</select></label><output id="trail" aria-live="polite"></output></div>
 <div class="atlas">${groups.map(([title,sub,ids,example,caption],j)=>{
 const idsList=ids.split(' ');
 return `<section><div class="emblem"><svg viewBox="0 0 126 72" aria-hidden="true">${drawings[[[0,1,2],[3,4,5],[3,4,2]][i][j]]}</svg><span class="mono">${idsList.length} / 20</span></div><h2>${title}</h2><p>${sub}</p><div class="toolNames">${idsList.map(v=>`<a href="#tool/${v}">${name(v)}</a>`).join('')}</div><a class="example" href="#tool/${example}">${image(example,example==='android'?1:0)}<strong>${name(example)} ${arrow}</strong>${caption}</a></section>`}).join('')}</div>
 <div class="lesson"><strong>For KeyPath</strong>${call} ${navlink('theme/'+id,'Study the pattern')}</div>
 <p class="footnote">Each tool appears once per question. These are editorial groupings of selected workflows. A tool can support several approaches. ${navlink('sources','Method and sources')}</p>
 ${next('priorities','Try the KeyPath concepts')}`
}

const conceptTitles={first:'Move Escape closer',gestures:'Add a hold to Caps Lock',reuse:'Keep Space for your launcher',safety:'Try a change and undo it'};
const keycap=(v,kind='')=>`<span class="kc ${kind}">${v}</span>`;
function concept(id){
 const content={
 first:`<p>Pick a key on the left edge of the keyboard, then choose what it sends. The rule and key change together.</p>
 <div class="edge" id="board">${['Tab','Caps Lock','Shift'].map((v,n)=>`<div><button class="kc" data-source="${v}" aria-pressed="${n===1}">${v}</button>${['QWE','ASD','ZXC'][n].split('').map(k=>keycap(k)).join('')}</div>`).join('')}</div>
 <div class="controlRow"><label>Send<select id="dest"><option>Escape</option><option>Delete</option><option>Return</option></select></label><button class="primary" id="apply">Remap</button><button class="smallBtn" id="undo" disabled>Undo</button></div>
 <output class="response" aria-live="polite" id="remapResult"></output>`,
 gestures:`<p>Keep Escape on tap. Add a hold, then try each gesture below.</p>
 <div class="capEdit"><div class="kc wide" id="dual">esc <b></b></div><div><strong>Caps Lock</strong><span>Tap for Escape</span>
 <button class="inlineAdd" id="addHold">+ Add hold</button><label hidden id="pickHold">Hold for<select id="holdChoice"><option>Control</option><option>Shift</option><option>Hyper</option></select></label></div></div>
 <div class="controlRow"><button class="smallBtn" id="tapCap">Try tap</button><button class="smallBtn" id="holdCap" disabled>Try hold</button><button class="quiet" id="removeHold" hidden>Remove hold</button></div>
 <output class="response" aria-live="polite" id="capResult">Tap sends Escape.</output>`,
 reuse:`<p>Hold a key to reach the arrows. Space already opens your launcher. Pick a way to keep both.</p>
 <div class="pathKeys"><div class="routeNode">${keycap('Space','wide')}<small>Launcher</small></div><div class="connector"></div><div class="routeNode" id="trigger">${keycap('Space','wide')}<small>Hold to reach</small></div><div class="connector"></div><div class="routeNode"><div class="arrows">← ↓ ↑ →</div><small>Arrows</small></div></div>
 <label>Use for arrows<select id="bind"><option value="Space">Space · already in use</option><option value="Skip">Skip this binding</option><option value="F">Hold F instead</option><option value="D">Hold D instead</option></select></label>
 <output id="packResult" class="response" aria-live="polite"></output>
 <div id="testArrows" hidden><div class="pad" aria-hidden="true"><div id="cursor"></div></div><output id="directionResult" aria-live="polite"></output>
 <div class="controlRow"><button id="testLeader" class="smallBtn"></button>${[...('JIKL')].map((key,i)=>`<button class="smallBtn" data-dir="${key}" data-glyph="${'←↑↓→'[i]}"></button>`).join('')}</div></div><button class="smallBtn" id="install">Try this setup</button>`,
 safety:`<p>Change Caps Lock from Escape to Control. Save while remapping is paused, then resume to see which action reaches the Mac.</p>
 <div class="pathKeys" id="stages">${['Draft','Saved','In use'].map((label,i)=>`<div class="routeNode">${keycap(i?'esc':'ctrl','wide')}<small>${label}</small></div>`).join('<div class="connector"></div>')}</div>
 <div class="controlRow"><button class="smallBtn" id="saveDraft">Save</button><button class="smallBtn" id="resume" disabled>Resume</button><button class="quiet" id="undoSave" disabled>Undo</button></div>
 <output class="response" aria-live="polite" id="status"></output>`
 };
 return `<section class="lab mini" data-mini="${id}"><div class="miniHeader">KeyPath concept <span>Simulation</span></div><h3>${conceptTitles[id]}</h3>${content[id]}</section>`
}
function setupConcept(id){
 if(id==='first'){
  let selected='Caps Lock',active={},edits=[];
  function refresh(message){
   $$('[data-source]').forEach(b=>{const k=b.dataset.source;b.textContent=active[k]||k;b.setAttribute('aria-pressed',String(selected===k));b.setAttribute('aria-label',k+' sends '+b.textContent);b.classList.toggle('mapped',!!active[k])});
   $('#undo').disabled=!edits.length;$('#apply').disabled=active[selected]===$('#dest').value;
   $('#remapResult').textContent=message||selected+' currently sends '+(active[selected]||selected)+'.';
  }
  $$('[data-source]').forEach(b=>b.onclick=()=>{selected=b.dataset.source;refresh()});
  $('#dest').onchange=()=>refresh('Preview · '+selected+' → '+$('#dest').value);
  $('#apply').onclick=()=>{edits.push([selected,active[selected]]);active[selected]=$('#dest').value;refresh('Mapped · '+selected+' → '+active[selected])};
  $('#undo').onclick=()=>{const [k,v]=edits.pop();active[k]=v;selected=k;refresh('Restored · '+k+' → '+(v||k))};refresh()
 }
 if(id==='gestures'){
  function choice(added){
    const v=added?$('#holdChoice').value:'';
    $('#dual b').textContent=({Control:'⌃',Shift:'⇧',Hyper:'✦'})[v]||'';
    $('#pickHold').hidden=$('#removeHold').hidden=$('#holdCap').disabled=!added;
    $('#addHold').hidden=added;
    $('#capResult').textContent=added?'Tap for Escape. Hold for '+v+'.':'Tap still sends Escape. The extra hold action is gone.';
  }
  $('#addHold').onclick=()=>{choice(true);$('#holdChoice').focus()};
  $('#removeHold').onclick=()=>{choice(false);$('#addHold').focus()};
  $('#holdChoice').onchange=()=>choice(true);
  function tryCap(hold){
    const text=hold?$('#holdChoice').value:'Escape';
    $('#capResult').textContent=hold?'Hold · '+text+' stays active until release.':'Tap · Escape dismisses a dialog.';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#dual').animate([{transform:'none'},{transform:'translateY(4px)',background:'#ff9964',offset:.14},{transform:'translateY(4px)',background:'#ff9964',offset:.84},{transform:'none'}],{duration:hold?850:230});
  }
  $('#tapCap').onclick=()=>tryCap(false);$('#holdCap').onclick=()=>tryCap(true)
 }
 if(id==='reuse'){
  let installed=false;
  function refresh(){
   const v=$('#bind').value,conflict=v==='Space',empty=v==='Skip',bad=empty||conflict;
   $('#trigger .kc').textContent=empty?'—':v;
   $('#trigger').className='routeNode '+(bad?'blocked':'ready');
   $('.pathKeys').className='pathKeys '+(bad?'blocked':'ready');
   $('#packResult').textContent=conflict?'Two actions need Space. Choose another key for the arrows.':empty?'Space is safe, but you have no way to reach the arrows.':installed?'Added · Space still opens your launcher. Try moving the orange dot with your new shortcuts.':'Keep Space for your launcher. Tap '+v+' to type and hold it for arrows.';
   $('#install').disabled=bad;$('#bind').disabled=installed;
   $('#install').textContent=installed?'Remove arrows':'Try this setup';
  }
  $('#bind').onchange=refresh;
  $('#install').onclick=()=>{installed=!installed;refresh();$('#testArrows').hidden=!installed;if(installed)setupArrowTest();else $('#packResult').textContent='Removed · Space still opens your launcher. Your letters work as before.'};refresh()
 }
 if(id==='safety'){
  function state(n){
   const data=[['ctrl','esc','esc'],['ctrl','ctrl','Caps'],['ctrl','ctrl','ctrl'],['esc','esc','esc']][n];
   $$('#stages .kc').forEach((k,i)=>{k.textContent=data[i];k.classList.toggle('mapped',data[i]==='ctrl')});
   $('#status').textContent=['Editing · Escape is still active. Save to simulate a paused session.','Saved and paused · Your Mac gets the original Caps Lock.','Running · Caps Lock sends Control. Undo brings Escape back.','Restored · Escape is active again.'][n];
   $('#saveDraft').disabled=n===1||n===2;$('#saveDraft').textContent=n===3?'Start over':'Save';$('#resume').disabled=n!==1;$('#undoSave').disabled=n!==2;
   $('#saveDraft').onclick=()=>state(n===3?0:1)
  }
  $('#resume').onclick=()=>state(2);$('#undoSave').onclick=()=>state(3);state(0)
 }
}
function timeComparison(){
 return `<section class="lab timeline"><h3>Same press, different result</h3><p>Both examples hold F for 150 ms. In the second, I joins after 90 ms. Compare two possible rules.</p>
 <div class="demoBar"><button data-mode="time" aria-pressed="true">Wait 200 ms</button><button data-mode="other" aria-pressed="false">Other hand activates</button></div>
 <div class="ruler"><span>0</span><span>100</span><span>200</span><span>300 ms</span></div>
 ${['F alone','F then I'].map((v,n)=>`<div class="lanes"><b>${v}</b><div class="track"><span>F</span>${n?'<span>I</span>':''}</div></div>`).join('')}
 <output id="sequenceResult" aria-live="polite" class="response"></output><button id="replay" class="smallBtn">Replay slowly</button>
 <small>Illustrative rules, shown at one sixth speed. The slider above controls the separate practice button.</small></section>`
}
function setupTimeline(){
 let other=false;
 function draw(){
  $('.timeline').classList.toggle('other',other);
  $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.mode==='other')===other)));
  $('#sequenceResult').textContent=other?'F alone types “f”. With I, the opposite hand activates Command at 90 ms. The result is ⌘I.':'Both presses end before 200 ms. You get “f” alone and “fi” together.';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$$('.track').forEach(el=>{el.getAnimations().forEach(a=>a.cancel());el.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:1800})});
 }
 $$('[data-mode]').forEach(b=>b.onclick=()=>{other=b.dataset.mode==='other';draw()});
 $('#replay').onclick=draw;draw()
}

let followedTool='';
function trackAtlas(previous){
 const picker=$('#follow');
 function update(){
   const current=$('.lensbar [aria-current]');
   const i=Number(current.hash.split('/')[1]);
   const group=lenses[i][2].find(g=>g[2].split(' ').includes(followedTool));
   $$('.toolNames a').forEach(a=>a.classList.toggle('tracked',a.hash==='#tool/'+followedTool));
   $('#trail').textContent=group?name(followedTool)+' · '+group[0]:'Pick a tool to follow as you switch questions.';
 }
 picker.value=followedTool;
 picker.onchange=()=>{followedTool=picker.value;update()};
 update();
 const item=$('.tracked');
 if(previous&&item&&matchMedia('(min-width:831px) and (prefers-reduced-motion: no-preference)').matches){
   const dest=item.getBoundingClientRect();
   item.animate([{transform:`translate(${previous.left-dest.left}px,${previous.top-dest.top}px)`},{transform:'none'}],{duration:550,easing:'cubic-bezier(.22,.65,.22,1)'});
 }
}
function setupArrowTest(){
 const preview=$('#testArrows'),trigger=$('#bind').value;
 let held=false,x=2,y=1;
 const directions={I:[0,-1],J:[-1,0],K:[0,1],L:[1,0]};
 function paint(){
  $('#testLeader').textContent=(held?'Release ':'Hold ')+trigger;
  $('#testLeader').setAttribute('aria-pressed',String(held));
  $$('#testArrows [data-dir]').forEach(b=>{
    b.disabled=!held;
    b.textContent=b.dataset.dir+(held?' '+b.dataset.glyph:'');
  });
  $('#cursor').style.transform=`translate(${x*100}%,${y*100}%)`;
  $('#directionResult').textContent=held?'Row '+(y+1)+' of 3, column '+(x+1)+' of 5. Try an arrow.':'Choose Hold '+trigger+' to turn the letters into arrows.';
 }
 $('#testLeader').onclick=()=>{held=!held;paint()};
 $$('#testArrows [data-dir]').forEach(b=>b.onclick=()=>{
   const [dx,dy]=directions[b.dataset.dir];
   const oldX=x, oldY=y;
   x=Math.min(4,Math.max(0,x+dx));y=Math.min(2,Math.max(0,y+dy));paint();
   if(x===oldX&&y===oldY)$('#directionResult').textContent='At the edge. Try another direction.';
 });
 preview.hidden=false;paint();
}

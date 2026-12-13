"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const by=id=>tools.find(t=>t.id===id),th=id=>themes.find(t=>t.id===id),num=i=>String(i+1).padStart(2,'0');
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const icon=(d,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7">${d}</svg>`;
const arrow=icon('<path d="M3 12h17m-7-7 7 7-7 7"/>'),back=icon('<path d="M21 12H4m7-7-7 7 7 7"/>'),external=icon('<path d="M5 19 19 5M6 5h13v13"/>',16),zoom=icon('<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>'),xicon=icon('<path d="m5 5 14 14M5 19 19 5"/>');
const lens=icon('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>');
$('#search').innerHTML=lens+'<kbd>/</kbd>';
const link=(u,label)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${label} ${external}</a>`;
const kp='https://github.com/malpern-labs/KeyPath/blob/v1.5.1/';
const captions=['The existing Typing Feel control and opposite-hand settings.','A documented rule group maps H, J, K and L in Safari.','An existing Caps Lock pack detail shows its configurable behavior.','KeyPath’s overlay with the rules inspector visible.'];
const cap=(id,i)=>id==='keypath'?captions[i]:by(id).captions[i];
const name=id=>by(id)?.name||'KeyPath';
function image(id,i=0,alt='',lazy=true){let p=plates[id][i];return `<img src="images/${p.name}" width="${p.w}" height="${p.h}" alt="${esc(alt)}" ${lazy?'loading="lazy"':''}>`}
function shot(id,i=0){const p=plates[id][i];return `<figure><button class="shot" data-shot="${id}:${i}" aria-label="Enlarge ${name(id)} image ${i+1}">${image(id,i,cap(id,i),false)}<span>${zoom}</span></button><figcaption><strong>${name(id)}.</strong> ${cap(id,i)} ${link(p.src,'Image source')}</figcaption></figure>`}
const navlink=(href,text,cls='textlink')=>`<a class="${cls}" href="#${href}">${text} ${arrow}</a>`;
const crumb=(route,title)=>`<a class="crumb" href="#${route}">${back} ${title}</a>`;
const themeTile=t=>`<a href="#theme/${t.id}" class="tile tone${t.i}"><div class="sample">${image(t.cover,t.frame)}<span>${name(t.cover)}</span></div><div class="titlerow"><h3>${t.title}</h3>${arrow}</div><p>${t.deck}</p></a>`;
function promise(detail=false){
const letters='RTYUIOFGHJKL;'.split('');
return `<section class="manifest promise${detail?' focused':''}">
<div><h2>Keys that do more.</h2>
<p class="pitch">Put the things you do most on the keys you reach for first.</p>
<p>With KeyPath, you can move Escape next to A, bring the arrow keys under your fingers or open your favorite Mac apps with shortcuts you choose. Choose a ready-made setup or pick a key on screen and tell it what to do. No code required.</p>
${detail?link(kp+'guides/remapping.md','Home Row Arrows guide'):navlink('priorities','Read the KeyPath priorities')}</div>
<div id="arrowPreview">
<h3>Move the cursor without reaching</h3>
<p>Tap F to type “f”. Hold it and your right hand is already on the arrow keys.</p>
<div class="keyRows" aria-hidden="true">${letters.map(c=>`<div data-letter="${c}"><span>${c}</span><b></b></div>`).join('')}</div>
<div class="previewOptions"><button id="holdF" class="primary" aria-pressed="false">Hold F</button>
<label>Arrow layout<select id="arrowStyle"><option value="standard">Inverted T</option><option value="vim">Vim style</option></select></label></div>
<output id="arrowResult" aria-live="polite">Choose Hold F to see the letters change.</output>
<small>Home Row Arrows pack · Simplified preview of four keys.</small>
</div></section>`}
function setupPreview(){
const toggle=$('#holdF'),style=$('#arrowStyle'),result=$('#arrowResult');
function update(held){
const vim=style.value==='vim',map=vim?{H:'←',J:'↓',K:'↑',L:'→'}:{I:'↑',J:'←',K:'↓',L:'→'};
toggle.setAttribute('aria-pressed',String(held));
toggle.textContent=held?'Release F':'Hold F';
for(const key of $$('.keyRows [data-letter]')){
const c=key.dataset.letter;
key.classList.toggle('pressing',held&&c==='F');
key.classList.toggle('changed',held&&!!map[c]);
if(map[c])key.querySelector('b').textContent=map[c];
}
result.textContent=held?(vim?'H moves left, J down, K up and L right.':'I moves up, J left, K down and L right.'):'F and the other letters type normally again.';
}
toggle.onclick=()=>update(toggle.getAttribute('aria-pressed')!=='true');
style.onchange=()=>update(true);
}
function home(){return `<section class="cover"><div>
<h1>The keyboard<br><em>field guide</em><span>.</span></h1>
<p>What can 20 keyboard tools teach KeyPath about making advanced Mac shortcuts as easy to set up as a single key?</p>
<div class="actions">${navlink('atlas','Explore patterns','primary')}${navlink('tools','Browse all 20 tools')}</div></div>
<div class="diagram"><img src="switch.svg" alt="An exploded technical drawing of the F key, its housing, spring and base"><span>Keycap</span><span>Housing</span><span>Spring</span><span>Base</span></div>
</section>
${promise()}
<section class="rail"><h2>Design themes</h2>${navlink('themes','View all six')}</section>
<div class="tiles">${themes.slice(0,3).map(themeTile).join('')}</div>
<div class="end">${navlink('priorities','What to build in KeyPath','primary')}</div>
<section class="rail"><h2>Inside the tool index</h2>${navlink('compare/via/power','Compare two tools')}</section>
${rows(['oryx','woot','baz','vial','via'].map(by))}<div class="end">${navlink('tools','All 20 profiles','primary')}</div>`}
function intro(title,desc){return `<div class="intro"><h1>${title}</h1><p>${desc}</p></div>`}
function themeIndex(){return intro('Design themes','Start with one change, give a key a second job, then borrow a whole set of shortcuts. Each chapter compares the choices other tools make and proposes a test for KeyPath.')+`<div class="tiles">${themes.map(themeTile).join('')}</div>${next('priorities','Where to invest in KeyPath')}`}
const next=(dest,t)=>`<div class="next">${navlink(dest,t)}</div>`;
function rows(items){return `<div class="rows">${items.map(t=>`<a href="#tool/${t.id}"><span class="mono">${num(t.index)}</span><div class="thumb">${image(t.id)}</div><div><strong>${t.name}</strong><small>${t.platform}</small></div><span>${t.title}</span>${arrow}</a>`).join('')}</div>`}
function lab(){return `<section class="lab"><h2>Try a timed hold</h2><p>This demonstration uses one simple rule. Release before the threshold to type F. Hold past it for Command. Real home-row rules can also respond to another key.</p>
<div class="experiment"><button id="keytest" aria-label="Press and release to test the F key">F</button><div><div class="trace"><i></i><b></b></div><output aria-live="polite" id="outcome">Press and hold the F button, then release.</output></div></div>
<label for="threshold">Hold threshold <span id="millis">200 ms</span></label><input id="threshold" type="range" min="100" max="500" value="200" step="25">
<small>Illustrative prototype. Only the button measures duration. No typing is recorded or sent.</small></section>`}
function themePage(t){let [, , , [a],[b]]=walkthroughs[t.id],rest=t.ids.filter(id=>id!==a&&id!==b);return crumb('themes','All themes')+intro(t.title,t.lead)+`
${guidedPair(t)}
<div class="read"><article><h2>How the tools approach it</h2><p>${t.contrast}</p><h2>The outlier</h2><p>${t.outlier}</p>
${t.id==='timing'?lab()+timeComparison():t.id==='scope'?contextDemo():concept(t.id)}
<h2>What belongs in KeyPath</h2><p>${t.call}</p><div class="test"><strong>A test worth running</strong><p>${t.test}</p></div></article>
<aside><h3>In this chapter</h3>${t.ids.map(id=>navlink('tool/'+id, name(id))).join('')}${navlink('atlas','Pattern atlas')}${navlink('compare/'+a+'/'+b,'Compare the pair','secondary')}</aside></div>
<section class="rail"><h2>Another approach</h2></section><div class="pair">${rest.map(id=>shot(id,id==='android'?1:0)).join('')}</div>
${next(t.i===5?'priorities':'theme/'+themes[t.i+1].id,t.i===5?'KeyPath priorities':themes[t.i+1].title)}`}
function toolPage(t){let other=th(t.theme).ids.find(id=>id!==t.id),following=tools[(t.index+1)%tools.length];
return crumb('tools','Tool index')+`<section class="profile"><div><h1>${t.name}</h1><p class="standfirst">${t.title}</p><div class="spec"><span>${t.platform}</span><span>${t.format}</span><span>${t.license==='Open'?'Open source':t.license==='Closed'?'Closed source':t.license}</span></div><p>${t.what}</p><div class="actions">${link(t.url,'Product')}${link(t.docs,'Reference')}</div></div>${shot(t.id)}</section>
<div class="read"><article><h2>What the interface teaches</h2><p>${t.insight}</p><h2>Borrow for KeyPath</h2><p>${t.take}</p><h2>Where to stop</h2><p>${t.limit}</p></article><aside><h3>Related reading</h3>${navlink('theme/'+t.theme,th(t.theme).title)}${navlink('atlas','Pattern atlas')}${navlink('priorities','KeyPath priorities')}${navlink('compare/'+t.id+'/'+other,'Compare with '+name(other),'secondary')}</aside></div>
${plates[t.id].length>1?`<div class="detail">${shot(t.id,1)}</div>`:''}
${next('tool/'+following.id,'Next profile · '+following.name)}`}
function priorities(){return intro('KeyPath priorities','Can someone who just changed their first key set up a whole set of shortcuts with the same confidence? That’s the question I’d use to decide what to build.')+
`<div class="jump" role="group" aria-label="Jump to a KeyPath example"><button data-jump="arrows">Arrows</button><button data-jump="reuse">Packs</button><button data-jump="gestures">Tap &amp; hold</button><button data-jump="scope">App rules</button></div>
${promise(true)}
<section class="rail"><h2>Where to invest</h2></section>
<p class="standfirst rationale">The biggest opportunity is the step from “I like that shortcut” to “I can make my own.” Give people a working example, let them change one part, and keep the rest familiar. Detailed timing and rule explanations can wait until someone needs them.</p>
${plans.map(([tag,title,why,n,now,build,test,id])=>`<section class="plan" data-anchor="${id}"><div><strong class="priority">${tag}</strong><h2>${title}</h2><p class="standfirst">${why}</p>
<div class="compareView" aria-label="View example" role="group"><button aria-pressed="false">KeyPath 1.5.1</button><button aria-pressed="true">Try the concept</button></div>
<div data-version hidden>${shot('keypath',n)}</div><div data-version>${id==='scope'?contextDemo():concept(id)}</div></div><article><h3>Already in KeyPath</h3><p>${now}</p><h3>Proposed change</h3><p>${build}</p><h3>Decision test</h3><p>${test}</p>${navlink('theme/'+id,th(id).title)}</article></section>`).join('')}
<div class="read"><article><h2>What stays out</h2><p><strong>Firmware management.</strong> A QMK layout is useful as a map of the physical board. Building firmware, tuning analog travel and managing RGB have better homes in the vendor tools.</p><p><strong>A general automation builder.</strong> Make a shortcut easy to invoke and inspect. Let dedicated automation apps own branching, scheduling and workflow execution.</p><p><strong>A permanent typing history.</strong> An explicit practice press should be enough. Never imply visibility into Secure Input, the login screen or keystrokes the keyboard firmware consumed.</p></article><aside>${navlink('theme/timing','Explore timing controls')}${navlink('sources','Evidence & sources')}</aside></div>`}

const groups={'All tools':()=>true,'Mac & PC apps':t=>['power','kara','btt','input','rew'].includes(t.id),'QMK':t=>t.platform.includes('QMK'),'ZMK':t=>t.platform.includes('ZMK'),'Vendor tools':t=>['oryx','woot','baz','moergo','uhk','keychron','logi','chrys','steel'].includes(t.id),'Open source':t=>t.license==='Open','Android':t=>t.id==='android'};
let group='All tools',term='';
function indexPage(){return intro('Tool index','Twenty graphical remappers and configurators, ordered by their value as design references for KeyPath. Select a profile for the interface, trade-offs and product lesson.')+
`<div class="bar"><label>${lens}<input type="search" id="filter" aria-label="Filter tools" placeholder="Find a tool or platform" value="${esc(term)}"></label>${navlink('compare/oryx/baz','Compare tools','secondary')}</div>
<div class="filters">${Object.keys(groups).map(g=>`<button aria-pressed="${g===group}">${g}</button>`).join('')}</div><div id="matches"></div>`}
function filter(){const found=tools.filter(t=>groups[group](t)&&[t.name,t.platform,t.format,t.title,t.license].join(' ').toLowerCase().includes(term.trim().toLowerCase()));
$('#matches').innerHTML=`<span class="count" aria-live="polite">${found.length} of 20 tools</span>`+(found.length?rows(found):'<p>No match in this group. <button id="reset">Clear filters</button></p>');
if($('#reset'))$('#reset').onclick=()=>{term='';group='All tools';render(false)}}
function compare(a,b){
const select=(t,idx)=>`<label>Tool ${idx}<select aria-label="Tool ${idx}">${tools.map(o=>`<option ${o===t?'selected':''} value="${o.id}">${o.name}</option>`).join('')}</select></label>`;
const pair=themes.find(t=>t.ids.includes(a.id)&&t.ids.includes(b.id));
return crumb('tools','Tool index')+intro('Compare tools','Choose two editors to examine the same questions side by side. Select either image to enlarge it.')+`
<div class="selects">${select(a,1)}<button id="swap" aria-label="Swap tools">${icon('<path d="M3 8h17l-4-4M21 16H4l4 4"/>')}</button>${select(b,2)}</div>
<div class="pair compare">${[a,b].map(o=>shot(o.id)).join('')}</div>
${[['Interaction','what'],['Design trade-off','insight'],['Borrow for KeyPath','take'],['Where to stop','limit']].map(([label,key])=>`<section class="across"><h2>${label}</h2><div class="pair">${[a,b].map(t=>`<p><strong>${t.name}</strong>${t[key]}</p>`).join('')}</div></section>`).join('')}
<div class="pair">${[a,b].map(t=>navlink('tool/'+t.id,t.name+' profile')).join('')}</div>
${pair?next('theme/'+pair.id,'Read together · '+pair.title):next('themes','Explore the six themes')}`}
function sources(){return intro('Sources & method','An editorial study of twenty graphical keyboard tools, prepared 13 December 2026.')+`
<div class="read"><article><h2>How to read this guide</h2><p>The sample includes general-purpose apps and hardware-specific editors. The ordering reflects how much each interface can teach KeyPath about discovery, feedback, advanced behavior and recovery. It measures neither adoption nor performance.</p>
<p>Observations come from public documentation, project repositories and published demonstrations. This is a desk review. The examples are illustrative and the proposed tests have not been run. A hardware feature may depend on the board and firmware version.</p><p>Screenshots illustrate individual interactions and can show older versions. Wootility uses a still from a vendor demonstration. Images belong to their respective publishers. Each figure links to the publication that supplied it.</p>
<h2>What counts as existing</h2><p>KeyPath 1.5.1 is the baseline. The Home Row Arrows example illustrates an existing pack. The interactive previews, proposed editor changes and study criteria are design ideas. KeyPath’s public guides describe its current behavior and limits.</p>
<p>Source labels describe the editor. “Vendor” means the editor’s license was unconfirmed. “Public source” records visible code without assuming a license. ${link('https://github.com/UltimateHackingKeyboard/agent/blob/master/LICENSE','Agent’s license')} limits use to UHK hardware. ${link('https://blog.zsa.io/keymapp/','ZSA explains')} the separation between its closed editor and open firmware.</p></article>
<aside><h3>KeyPath references</h3>${link('https://keypath-app.com/','KeyPath homepage')}${[['Brand guide','docs/design/keypath-brand.md'],['Writing for users','docs/process/help-content-philosophy.md'],['Home Row Arrows','guides/remapping.md'],['Keyboard overlay','guides/layers.md'],['Use cases','guides/use-cases.md'],['Release notes','CHANGELOG.md'],['Tap and hold','guides/tap-hold.md'],['Home row mods','guides/home-row-mods.md'],['Gallery','guides/packs.md'],['Conflicts','guides/conflict-resolution.md'],['Restore rules','guides/restore-rules.md'],['QMK layouts','guides/qmk-import.md']].map(([s,u])=>link(kp+u,s)).join('')}</aside></div>
<div class="rail"><h2>Image credits & references</h2></div>${tools.map(t=>`<div class="credit"><a href="#tool/${t.id}">${t.name}</a>${link(t.docs,'Reference')}${[...new Set(plates[t.id].map(p=>p.src))].map((u,n)=>link(u,'Images'+(n?' 2':''))).join('')}</div>`).join('')}`}
let cancel=()=>{};
function practice(){const btn=$('#keytest'),slider=$('#threshold'),box=$('.trace'),out=$('#outcome');
let start=null,timer;
const update=ms=>{box.style.setProperty('--elapsed',Math.min(100,ms/650*100)+'%')};
function clear(){cancelAnimationFrame(timer);start=null;btn.classList.remove('down');box.classList.remove('passed');update(0);out.textContent='Press and hold the F button, then release.'}
slider.oninput=()=>{clear();box.style.setProperty('--threshold',slider.value/650*100+'%');$('#millis').textContent=slider.value+' ms'};slider.oninput();
function frame(){if(start===null)return;const ms=performance.now()-start;update(ms);if(ms>=+slider.value){out.textContent='Hold reached · Command';box.classList.add('passed')}if(ms<650)timer=requestAnimationFrame(frame)}
function press(){if(start!==null)return;clear();start=performance.now();btn.classList.add('down');out.textContent='Measuring…';frame()}
function release(){if(start===null)return;let ms=Math.round(performance.now()-start);clear();update(ms);box.classList.toggle('passed',ms>=+slider.value);out.textContent=ms+' ms · '+(ms>=+slider.value?'Hold for Command':'Tap for F')}
btn.onpointerdown=e=>{if(e.button===0){btn.setPointerCapture(e.pointerId);press()}};btn.onpointerup=release;btn.onpointercancel=clear;
btn.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();press()}};btn.onkeyup=e=>{if(['Enter',' '].includes(e.key))release()};btn.onblur=()=>{if(start!==null)clear()};cancel=clear}
const viewer=$('#viewer'),finder=$('#finder');
function view(id,i){let all=plates[id],p=all[i];viewer.innerHTML=`<div class="viewtop"><strong>${name(id)} · ${i+1} / ${all.length}</strong><button id="enlarge">Zoom in</button><button aria-label="Close image" id="close">${xicon}</button></div>
<div class="viewport">${image(id,i,cap(id,i),false)}</div><div class="inside">${all.length>1?'<button id="prev" aria-label="Previous image">'+back+'</button>':''}<p>${cap(id,i)} ${link(p.src,'Image source')}</p>${all.length>1?'<button id="next" aria-label="Next image">'+arrow+'</button>':''}</div>`;
if(!viewer.open)viewer.showModal();$('#close').onclick=()=>viewer.close();$('#close').focus();
const vp=$('.viewport'),photo=vp.querySelector('img');
$('#enlarge').onclick=photo.onclick=e=>{
 const bounds=photo.getBoundingClientRect();
 const focus=$('.frame[data-shot="'+id+':'+i+'"]')?.dataset.focus;
 const [x,y]=e.currentTarget===photo?[(e.clientX-bounds.left)/bounds.width,(e.clientY-bounds.top)/bounds.height]:focus?focus.split(',').map(Number):[.5,.5];
 const large=vp.classList.toggle('large');
 $('#enlarge').textContent=large?'Fit image':'Zoom in';
 vp.scrollLeft=large?x*photo.clientWidth-vp.clientWidth/2:0;
 vp.scrollTop=large?y*photo.clientHeight-vp.clientHeight/2:0;
};
if(all.length>1){$('#next').onclick=()=>view(id,(i+1)%all.length);$('#prev').onclick=()=>view(id,(i+all.length-1)%all.length)}
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')$('#prev')?.click();if(e.key==='ArrowRight')$('#next')?.click()}}
function results(){let q=$('#query').value.trim().toLowerCase();
let all=[['atlas','Pattern atlas','20 tools',lenses.flat(5).join(' ')],['priorities','KeyPath priorities','Decisions',plans.flat().join(' ')],...themes.map(t=>['theme/'+t.id,t.title,'Theme',Object.values(t).join(' ')]),...tools.map(t=>['tool/'+t.id,t.name,t.platform,Object.values(t).join(' ')])];
all=all.filter(a=>a.join(' ').toLowerCase().includes(q)).sort((a,b)=>Number(b[1].toLowerCase().includes(q))-Number(a[1].toLowerCase().includes(q)));
$('#results').innerHTML=all.map(([path,title,tag])=>`<a href="#${path}">${title}<small>${tag}</small></a>`).join('')||'<p>No results. Try “layer”, “Mac” or “timing”.</p>';$('#results').scrollTop=0}
$('#query').oninput=results;$('#query').onkeydown=e=>{if(e.key==='Enter')$('#results a')?.click();if(e.key==='ArrowDown'){e.preventDefault();$('#results a')?.focus()}};
$('#search').onclick=()=>{finder.showModal();$('#query').value='';results();$('#query').focus()};$('#closeSearch').onclick=()=>finder.close();
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus();$('#main').scrollIntoView()};
document.addEventListener('keydown',e=>{if(!viewer.open&&!finder.open&&e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&& !e.target.matches('input,select,textarea')){e.preventDefault();$('#search').click()}});
document.addEventListener('click',e=>{let a=e.target.closest('[data-shot]');if(a){let [id,i]=a.dataset.shot.split(':');view(id,+i)}
let link=e.target.closest('a');if(link&&finder.open)finder.close();
if(link&&link.closest('.lensbar')&&link.hash===location.hash){e.preventDefault();return}
if(link&&link.hash===location.hash&&link.origin===location.origin&&link.pathname===location.pathname){window.scrollTo(0,0)}
if(e.target.matches('dialog')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
const positions=new Map();let last='';
function render(reset=true){
cancel();cancel=()=>{};viewer.close();finder.close();
let hash=location.hash.slice(1)||'home';if(hash==='main'){history.replaceState(null,'','#'+(last||'home'));$('#main').focus();return}
if(reset&&last)positions.set(last,scrollY);if(last&&!last.startsWith('tool/'))positions.delete('tools');if(last&&!last.startsWith('theme/'))positions.delete('themes');
let [route,id,id2]=hash.split('/'),html,section=route;const atlasChange=section==='atlas'&&last.startsWith('atlas'),oldY=scrollY;
const previous=atlasChange?$('.tracked')?.getBoundingClientRect():null;
if(route==='atlas')html=atlas(['1','2'].includes(id)?Number(id):0);
else if(route==='theme'&&th(id)){section='themes';html=themePage(th(id))}
else if(route==='tool'&&by(id)){section='tools';html=toolPage(by(id))}
else if(hash==='compare') {section='tools';html=compare(by('oryx'),by('baz'));id='oryx';id2='baz'}
else if(route==='compare'&&by(id)&&by(id2)&&id!==id2){section='tools';html=compare(by(id),by(id2))}
else if(route==='priorities')html=priorities();
else if(route==='sources')html=sources();
else if(route==='themes')html=themeIndex();
else if(route==='tools')html=indexPage();
else {section='home';html=home()}
last=hash;$('#main').innerHTML=html;
document.title=(section==='home'?'The keyboard field guide':$('h1').textContent)+' · KeyPath';
$$('header nav a').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
if($('#matches')){filter();$('#filter').oninput=e=>{term=e.target.value;filter()};$$('.filters button').forEach(b=>b.onclick=()=>{group=b.textContent;$$('.filters button').forEach(a=>a.setAttribute('aria-pressed',a===b));filter()})}
if($('#swap')){const swap=()=>location.hash='compare/'+id2+'/'+id;$('#swap').onclick=swap;$$('select').forEach((s,n)=>s.onchange=()=>{let [a,b]=$$('select').map(s=>s.value);if(a===b)swap();else location.hash='compare/'+a+'/'+b})}
if($('.walk'))setupWalk(th(id));
$$('.compareView').forEach(bar=>bar.querySelectorAll('button').forEach((btn,n)=>btn.onclick=()=>{
bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
bar.parentElement.querySelectorAll('[data-version]').forEach((item,j)=>item.hidden=n!==j);
}));
$$('[data-mini]').forEach(el=>setupConcept(el.dataset.mini));
if($('#replay'))setupTimeline();
if($('#arrowPreview'))setupPreview();
$$('[data-jump]').forEach(b=>b.onclick=()=>{
 const target=b.dataset.jump==='arrows'?$('#arrowPreview'):$('[data-anchor="'+b.dataset.jump+'"]');
 target.tabIndex=-1;
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
});
if($('#keytest'))practice();if($('#context')){$('#context').onchange=$('#layer').onchange=contextUpdate;contextUpdate()}
if($('#follow'))trackAtlas(previous);
if(atlasChange){$('.lensbar [aria-current]').focus({preventScroll:true});window.scrollTo(0,oldY)}else if(reset){$('#main').focus({preventScroll:true});window.scrollTo(0,['tools','themes'].includes(route)?positions.get(hash)||0:0)}}
history.scrollRestoration='manual';window.addEventListener('hashchange',()=>render());render();


function contextDemo(){return `<section class="lab mini"><div class="miniHeader">KeyPath concept <span>Simulation</span></div><h3>Give J a shortcut in Safari</h3><p>Keep J for typing everywhere else. Here, holding Space turns on Navigation. Preview J in each app and layer before saving.</p>
<div class="options"><label>App<select id="context"><option>Safari</option><option>Notes</option></select></label><label>Layer<select id="layer"><option>Navigation</option><option>Base</option></select></label></div>
<div class="matchPath" aria-hidden="true"></div><div class="sampleRule"><b>J</b><div aria-live="polite" id="why"></div></div>
<small>This example uses a fictional configuration. It cannot inspect your Mac.</small></section>`}
function contextUpdate(){
const matchApp=$('#context').value==='Safari',matchLayer=$('#layer').value==='Navigation',both=matchApp&&matchLayer;
$('.matchPath').innerHTML=`<span class="${matchApp?'':'off'}">${matchApp?'✓ Safari':'× Notes'}</span> + <span class="${matchLayer?'':'off'}">${matchLayer?'✓ Navigation':'× Base'}</span> → ${both?'↓':'j'}`;
$('#why').innerHTML='<strong>'+(both?'Down Arrow':'Types j')+'</strong><p>'+(both?'Hold Space and press J to move down in Safari.':(!matchApp&&!matchLayer?'The shortcut needs Safari and the Navigation layer.':!matchApp?'Navigation is active, but the arrows only apply in Safari.':'Safari matches. Hold Space to enter Navigation.'))+'</p>'}

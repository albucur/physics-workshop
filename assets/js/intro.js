/* Hub intro: 40 s, 8 shots, skippable (INTRO-AND-SAVE.md 1.3). Owner decisions 2026-12-11: plays on a fresh load or a refresh only (owner fix, v11): NOT when you come back to the hub from inside the game,
   SKIP always visible, sound ON by default with a remembered mute (pw.ui.v1.muted); iPad blocks audio until a tap,
   so audio starts on the first tap. Avram's line "So I just aim where it isn't yet" is left out.
   Test switches: ?intro=off skips it, ?intro=on forces it. */
(function(){
 const UIK='pw.ui.v1';
 function ui(){try{return JSON.parse(localStorage.getItem(UIK))||{}}catch(e){return {}}}
 function setui(p){try{localStorage.setItem(UIK,JSON.stringify(Object.assign(ui(),p)))}catch(e){}}
 const ov=document.getElementById('intro');if(!ov)return;
 const q=new URLSearchParams(location.search).get('intro');
 /* Play on a fresh load (typed URL, bookmark, home-screen icon, link from another site) or a reload.
    Skip on in-game navigation (same-origin referrer, incl. the Back links) and on history back/forward. */
 function shouldPlay(){
  if(q==='on')return true;
  if(ui().teaserSeen)return false; /* v26: seen or skipped once: straight to the Workshop; replay with the hub's WATCH INTRO */
  let type='navigate';try{const e=performance.getEntriesByType('navigation')[0];if(e&&e.type)type=e.type}catch(x){}
  if(type==='reload')return true;
  if(type==='back_forward'||type==='prerender')return false;
  let same=false;try{same=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(x){}
  return !same}
 if(q==='off'||window.PW_ADMIN||!shouldPlay()){ov.remove();window.PW_INTRO_DONE='not-played';return}
 const A='assets/art/intro/', AU='assets/audio/intro/';
 const SHOTS=[
  {t0:0,t1:9.4,img:A+'lab.jpg',title:true},
  {t0:9.4,t1:14.4,panels:['assets/art/ch1/p4.jpg','assets/art/ch1/p15.jpg','assets/art/ch1/p21.jpg','assets/art/ch1/p31.jpg'],tag:['I | SENSOR SUITE','Chapter I · the ancients'],pills:['ACOUSTIC SENSORS: ONLINE','SERVO ARMS: ONLINE','BALLAST SYSTEM: ONLINE','OPTICS HUD: ONLINE']},
  {t0:14.4,t1:19.4,hub:true,tag:['EIGHT SYSTEMS. 26 GIANTS.','']},
  {t0:19.4,t1:23.6,img:A+'galileo.jpg',tag:['II | TARGETING & TRAJECTORY','Galileo Galilei · 1564–1642']},
  {t0:23.6,t1:28.2,img:A+'newton.jpg',tag:['III | THRUST & FLIGHT','Isaac Newton · 1643–1727']},
  {t0:28.2,t1:33.4,img:A+'einstein.jpg',tag:['VI | CLOCKS & NAVIGATION','Albert Einstein · 1879–1955']},
  {t0:33.4,t1:37,img:A+'suit.jpg'},
  {t0:37,t1:40,img:A+'lab.jpg'}];
 const LINES=[
  {t:1.2,end:3,spk:'n',text:'A physics workshop in eight chapters'},
  {t:3.2,end:8.8,spk:'v',text:'Your suit has no ears, no aim, no engine. It’s a very expensive mannequin.',clip:'v1'},
  {t:8.9,end:10.8,spk:'a',text:'It’s a minimalist design choice.',clip:'a1'},
  {t:14.6,end:18.8,spk:'v',text:'One of eight. Statistically, you’re the weakest component of this lab.',clip:'v2'},
  {t:19.6,end:22.3,spk:'v',text:'That’s called prediction. Try it sometime.',clip:'v3'},
  {t:23.8,end:25.3,spk:'a',text:'Wait. The Moon is falling?',clip:'a3'},
  {t:25.5,end:27.9,spk:'v',text:'Constantly. It just keeps missing.',clip:'v4'},
  {t:28.4,end:29.7,spk:'a',text:'Time is… stretchy?',clip:'a4'},
  {t:29.9,end:34.2,spk:'v',text:'Annoyingly, yes. A patent clerk worked it out in 1905.',clip:'v5'},
  {t:34.4,end:36.4,spk:'v',text:'Fine. Let’s build the rest.',clip:'v6'},
  {t:34.4,end:40,spk:'close',text:'Enter the workshop.',cls:'#fff'},
  {t:35.6,end:40,spk:'close',text:'Build the Suit.',cls:'#ffb84a'},
  {t:36.6,end:40,spk:'close',text:'The physics is just the fabric.',cls:'#3be3ff'}];
 const DUR=40;
 const $=s=>ov.querySelector(s), stage=$('.stage'), bg=$('.bg'), caps=$('.caps'), tag=$('.tag'), pills=$('.pills'), title=$('.title');
 const btnSound=$('#isound'), btnSkip=$('#iskip'), btnEnter=$('#ienter');
 // preload everything during shot 1
 SHOTS.forEach(s=>{(s.panels||[s.img]).forEach(u=>{if(u){const i=new Image();i.src=u}})});
 let muted=!!ui().muted, unlocked=false, ac=null, music=null; const clips={};
 function soundLabel(){btnSound.textContent=muted?'♪ SOUND OFF':'♪ SOUND ON';btnSound.setAttribute('aria-pressed',String(!muted))}
 soundLabel();
 function unlock(){ if(unlocked)return; unlocked=true;
  try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
  music=new Audio(AU+'music.mp3');music.preload='auto';music.volume=.45;
  LINES.forEach(l=>{if(l.clip){const a=new Audio(AU+l.clip+'.mp3');a.preload='auto';clips[l.clip]=a}});
  if(!muted)startMusic();
 }
 function startMusic(){if(!music)return;try{music.currentTime=Math.min(now(),39);music.play().catch(()=>{})}catch(e){}}
 function chime(f){if(muted||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.18,ac.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.9);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+1)}catch(e){}}
 btnSound.addEventListener('click',e=>{e.stopPropagation();unlock();muted=!muted;setui({muted});soundLabel();
  if(muted){if(music)music.pause();Object.values(clips).forEach(a=>a.pause())}else{if(ac&&ac.resume)ac.resume();startMusic()}});
 // first tap anywhere unlocks audio (iPad needs a gesture); sound plays unless muted
 ov.addEventListener('pointerdown',()=>{if(!gated)unlock()},{once:false});
 let start=performance.now(), pausedAt=0, done=false, gated=true, shotIx=-1, lineOn=new Set(), pillN=0;
 function now(){return gated?0:pausedAt?pausedAt:(performance.now()-start)/1000}
 document.addEventListener('visibilitychange',()=>{if(gated)return;if(document.hidden){pausedAt=now();if(music)music.pause()}else if(pausedAt){start=performance.now()-pausedAt*1000;pausedAt=0;if(!muted&&unlocked)startMusic()}});
 const imgs=[];
 function showShot(i){const s=SHOTS[i];ov.classList.toggle('hubshot',!!s.hub);
  title.style.opacity=s.title||i===7?1:0;
  if(s.tag){tag.innerHTML='<b>'+s.tag[0]+'</b>'+(s.tag[1]?'<i>'+s.tag[1]+'</i>':'');tag.classList.add('on')}else tag.classList.remove('on');
  pills.innerHTML='';pillN=0;
  if(s.img)setImg(s.img);
  if(s.hub){document.querySelectorAll('.slot').forEach((el,k)=>{el.style.animationDelay=(k*.35)+'s';el.classList.remove('sweep');void el.offsetWidth;el.classList.add('sweep')});chime(1568)}
 }
 function setImg(u){const im=document.createElement('img');im.className='shot kb';im.src=u;im.alt='';stage.appendChild(im);bg.style.backgroundImage='url('+u+')';
  requestAnimationFrame(()=>im.classList.add('on'));imgs.push(im);while(imgs.length>2){const o=imgs.shift();setTimeout(()=>o.remove(),500)}}
 function tick(){if(done)return;const t=now();
  let i=SHOTS.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)i=SHOTS.length-1;
  if(i!==shotIx){shotIx=i;showShot(i)}
  const s=SHOTS[i];
  if(s.panels){const k=Math.min(3,Math.floor((t-s.t0)/1.25));if(k>=pillN){setImg(s.panels[k]);const p=document.createElement('div');p.className='pill';p.textContent=s.pills[k];pills.appendChild(p);pillN=k+1;chime(1047)}}
  LINES.forEach((l,k)=>{const on=t>=l.t&&t<l.end;
   if(on&&!lineOn.has(k)){lineOn.add(k);const d=document.createElement('div');d.dataset.k=k;
    if(l.spk==='close'){d.className='cap close';d.style.color=l.cls;chime(k===12?1568:k===11?1319:1047)}
    else{d.className='cap '+l.spk;d.innerHTML=(l.spk==='n'?'':'<b>'+(l.spk==='v'?'VERA':'AVRAM')+'</b>')+l.text}
    caps.insertBefore(d,btnEnter);
    if(l.clip&&!muted&&unlocked&&clips[l.clip]&&t-l.t<.6){try{clips[l.clip].currentTime=0;clips[l.clip].play().catch(()=>{})}catch(e){}}}
   if(!on&&lineOn.has(k)){lineOn.delete(k);const d=caps.querySelector('[data-k="'+k+'"]');if(d)d.remove()}});
  btnEnter.style.display=t>=37.2?'inline-block':'none';
  if(t>=DUR){finish('end');return}
  requestAnimationFrame(tick)}
 function finish(why){if(done)return;done=true;setui({introSeen:true,introVer:1,teaserSeen:true,teaserVer:1});
  if(music)music.pause();Object.values(clips).forEach(a=>a.pause());
  ov.classList.add('out');setTimeout(()=>{ov.remove();const h=document.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}},320);
  window.PW_INTRO_DONE=why}
 btnSkip.addEventListener('click',e=>{e.stopPropagation();finish('skip')});
 btnEnter.addEventListener('click',e=>{e.stopPropagation();finish('enter')});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!window.PW_TEASER_OPEN)finish('skip')});
 /* bfcache restore (Back into the hub while the intro was still on screen): no intro */
 window.addEventListener('pageshow',e=>{if(e.persisted){done=true;if(music)music.pause();Object.values(clips).forEach(a=>a.pause());ov.remove();window.PW_INTRO_DONE='bfcache'}});
 /* v22 static gate: the intro opens still, with two buttons. ENGAGE uses this tap (a real user gesture) to unlock Web Audio and
    start the music with sound ON; JUMP goes straight to the Workshop. SKIP works as before once the intro plays. */
 function engage(){if(!gated||done)return;gated=false;muted=false;setui({muted:false});soundLabel();unlock();
  if(ac&&ac.resume)ac.resume();start=performance.now();startMusic();ov.classList.remove('gated');
  const g=$('#igate');if(g)g.remove();showShot(0);shotIx=0;requestAnimationFrame(tick)}
 const bE=$('#iengage'),bJ=$('#ijump');
 /* v26: the gate's primary button plays the 3-minute teaser (this tap is the gesture that lets it start with sound).
    If the video cannot load (offline first visit), fall back to the coded 40 s intro below. */
 function teaser(){const T=window.PW_TEASER;if(!T){engage();return}
  T.open({autoplay:true,fallback:true,onclose:why=>{if(why==='error')engage();else finish(why==='end'?'teaser':'teaser-'+why)}})}
 if(bE)bE.addEventListener('click',e=>{e.stopPropagation();teaser()});
 if(bJ)bJ.addEventListener('click',e=>{e.stopPropagation();finish('jump')});
 window.PW_INTRO={finish,engage,gated:()=>gated,now:()=>now(),jump(t){start=performance.now()-t*1000}};
 if(!$('#igate')){gated=false;requestAnimationFrame(tick)}
})();

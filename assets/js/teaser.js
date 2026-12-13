/* Teaser theater (v26): the 3-minute Build the Suit teaser, opened from the intro gate (ENGAGE → autoplays, the tap is the user gesture)
   or from the hub's "WATCH INTRO" button (opens armed on the poster with a big PLAY INTRO beside SKIP TO WORKSHOP).
   Video: assets/video/build-the-suit-teaser.mp4 (v31: 1280x720, H.264 Main + AAC, faststart, ~7.4 MB; was 1080p / 20.6 MB). It is NOT precached and the service worker never
   intercepts it (iPad Safari needs real Range responses); offline the gate falls back to the coded 40 s intro.
   Seen state: pw.ui.v1.teaserSeen (set on first play, skip, close or end). Test switches: ?intro=on forces the gate again. */
(function(){
 const SRC='assets/video/build-the-suit-teaser.mp4', POSTER='assets/video/teaser-poster.jpg', UIK='pw.ui.v1';
 function ui(){try{return JSON.parse(localStorage.getItem(UIK))||{}}catch(e){return {}}}
 function setui(p){try{localStorage.setItem(UIK,JSON.stringify(Object.assign(ui(),p)))}catch(e){}}
 function seen(){setui({teaserSeen:true,teaserVer:1})}
 let el=null, vid=null, opts=null, closing=false, prevOverflow='', lastFocus=null, keyfn=null;
 document.addEventListener('visibilitychange',()=>{if(el&&vid&&document.hidden&&!vid.paused)vid.pause()});
 const $=s=>el.querySelector(s);
 function fmt(t){t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
 function build(){
  el=document.createElement('div');el.id='teaser';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Build the Suit teaser');
  el.innerHTML='<div class="tframe"><video id="tvid" playsinline webkit-playsinline preload="metadata" poster="'+POSTER+'"></video>'+
   '<div class="tover" id="tover"><div class="tcta"><button class="tb pri" id="tplay" type="button">▶ PLAY INTRO <small>3 min · full sound</small></button>'+
   '<button class="tb" id="tskip" type="button">SKIP TO WORKSHOP ›</button></div></div>'+
   '<div class="tmsg" id="tmsg" role="status" hidden></div></div>'+
   '<div class="tbar"><button class="tb sm" id="tpp" type="button" aria-label="Play or pause">▶</button><span class="tt" id="tcur">0:00</span>'+
   '<input id="tseek" type="range" min="0" max="1000" value="0" step="1" aria-label="Seek"><span class="tt" id="tdur">2:58</span>'+
   '<button class="tb sm" id="tmute" type="button" aria-label="Mute" aria-pressed="false">♪</button>'+
   '<button class="tb sm" id="tfs" type="button" aria-label="Full screen">⛶</button>'+
   '<button class="tb" id="tskip2" type="button">SKIP TO WORKSHOP ›</button></div>';
  document.body.appendChild(el);vid=el.querySelector('#tvid');
  const root=el,v=vid,$=x=>root.querySelector(x);
  const play=$('#tplay'),pp=$('#tpp'),seek=$('#tseek'),msg=$('#tmsg');
  function sync(){const p=v.paused&&!v.ended;$('#tover').style.display=p?'flex':'none';pp.textContent=p?'▶':'❚❚';
   play.firstChild.nodeValue=(v.currentTime>0.5?'▶ RESUME ':'▶ PLAY INTRO ')}
  function toggle(){if(v.paused){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>sync())}else v.pause()}
  play.addEventListener('click',toggle);pp.addEventListener('click',toggle);
  v.addEventListener('click',toggle);
  $('#tskip').addEventListener('click',()=>close('skip'));$('#tskip2').addEventListener('click',()=>close('skip'));
  $('#tmute').addEventListener('click',()=>{v.muted=!v.muted;$('#tmute').setAttribute('aria-pressed',String(v.muted));$('#tmute').textContent=v.muted?'✕':'♪'});
  $('#tfs').addEventListener('click',()=>{try{if(v.webkitEnterFullscreen&&!el.requestFullscreen)v.webkitEnterFullscreen();else if(document.fullscreenElement)document.exitFullscreen();else (el.requestFullscreen||v.webkitEnterFullscreen).call(el.requestFullscreen?el:v)}catch(e){}});
  seek.addEventListener('input',()=>{if(v.duration)v.currentTime=seek.value/1000*v.duration});
  v.addEventListener('loadedmetadata',()=>{$('#tdur').textContent=fmt(v.duration);msg.hidden=true});
  v.addEventListener('timeupdate',()=>{$('#tcur').textContent=fmt(v.currentTime);if(v.duration&&document.activeElement!==seek)seek.value=Math.round(v.currentTime/v.duration*1000)});
  v.addEventListener('playing',()=>{msg.hidden=true;seen();sync()});
  v.addEventListener('pause',sync);v.addEventListener('play',sync);
  v.addEventListener('waiting',()=>{msg.textContent='Loading…';msg.hidden=false});v.addEventListener('canplay',()=>{msg.hidden=true});
  v.addEventListener('ended',()=>close('end'));
  v.addEventListener('error',()=>{
   if(opts&&opts.fallback){close('error')}
   else{msg.textContent='The teaser could not load. It needs a connection the first time. Check it and tap PLAY INTRO to retry.';msg.hidden=false;sync();v.removeAttribute('src');v.load();}});
  keyfn=e=>{if(!el||closing)return;if(e.key==='Escape'){e.preventDefault();close('skip')}
   else if((e.key===' '||e.key==='k')&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='INPUT'){e.preventDefault();toggle()}};
  document.addEventListener('keydown',keyfn);
  sync();
 }
 /* open({autoplay,fallback,onclose}): autoplay only when called inside a user gesture (it plays with sound). */
 function open(o){
  if(el)return;opts=o||{};closing=false;lastFocus=document.activeElement;
  build();prevOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
  el.tabIndex=-1;
  vid.src=SRC;
  if(opts.autoplay){vid.muted=false;const pr=vid.play();if(pr&&pr.catch)pr.catch(e=>{if(e&&e.name==='NotAllowedError'){el.querySelector('#tplay').focus()}})}
  else{vid.load();el.querySelector('#tplay').focus({preventScroll:true})}
  window.PW_TEASER_OPEN=true;
 }
 function close(why){
  if(!el||closing)return;closing=true;
  if(why==='skip'||why==='end'||why==='close')seen();
  try{vid.pause()}catch(e){}
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
  const o=opts,node=el,vv=vid;
  if(keyfn){document.removeEventListener('keydown',keyfn);keyfn=null}
  if(o&&o.onclose)try{o.onclose(why)}catch(e){}
  document.documentElement.style.overflow=prevOverflow;window.PW_TEASER_OPEN=false;window.PW_TEASER_LAST=why;
  const gone=()=>{try{vv.removeAttribute('src');vv.load()}catch(e){}node.remove();if(el===node){el=null;vid=null;opts=null}
   if(lastFocus&&lastFocus.focus&&document.contains(lastFocus))try{lastFocus.focus({preventScroll:true})}catch(e){}};
  if(why==='error'){gone()}else{node.classList.add('fade');setTimeout(gone,650)}
 }
 window.PW_TEASER={open,close,isOpen:()=>!!el&&!closing,src:SRC};
 function bindHub(){const b=document.getElementById('watchintro');if(b)b.addEventListener('click',()=>open({autoplay:false}))}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindHub);else bindHub();
})();

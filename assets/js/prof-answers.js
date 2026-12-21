/* v28 Professor/Demo Mode: SHOW ANSWERS + PLUG THEM IN for every Toy and Field Test (Chapters I-IX), owner t83u.
   Loaded by admin.js only when Professor/Demo Mode is on and the page has a Toy or Field Test. Student mode never loads this file.
   Registry: A['ch.k'] = {toy: Spec | [Spec per mission], ft: Spec | [Spec per mission]}; Spec = {t: html | (ctx)=>html, plug?: (ctx)=>void}.
   Chapters VI-VIII use the generic CHn.quiz engine: answers come straight from each mission's spec (registered in window.PW_QZ by chNlib.js).
   plug() sets the real controls (range/number/select + input/change events) or calls the page's own test hook, so the UI updates live. */
(function(){
 if(!window.PW_ADMIN||window.PW_PA)return;
 const m=location.pathname.match(/chapters\/ch(\d+)\/f(\d)\//);if(!m)return;
 const CH=+m[1],K=+m[2],KEY=CH+'.'+K;
 const $=s=>document.querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
 const fx=(x,d)=>(+x).toFixed(d==null?2:d);
 function activeSec(){const s=$$('.sec').find(e=>!e.hidden&&e.offsetParent!==null);return s||null}
 function which(){const s=activeSec();if(!s)return null;if(s.id==='s-toy')return 'toy';if(s.id==='s-field')return 'ft';return null}
 function mission(scope){const b=$$('.mtabs button',scope);const i=b.findIndex(x=>x.classList.contains('on'));return i<0?0:i}
 function need(el,what){if(!el)throw new Error('PLUG target missing: '+what);return el}
 function setCtl(el,v){need(el,'control');const p=Object.getPrototypeOf(el),d=Object.getOwnPropertyDescriptor(p,'value');d&&d.set?d.set.call(el,String(v)):(el.value=String(v));
  el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
 /* slider by label text inside the active section */
 function sl(label,v){const s=activeSec();const r=$$('input[type=range]',s).find(i=>{const L=i.closest('label');return L&&L.textContent.toLowerCase().includes(label.toLowerCase())});setCtl(need(r,'slider "'+label+'"'),v)}
 function hook(n){return need(window[n],'hook '+n)}
 const A={};

 /* ---------- Chapter I ---------- */
 A['1.1']={toy:{t:()=>{const M=hook('PW_TOY').missions;return '<p>Put the bridge at the string fraction for each interval, then LOCK IT IN:</p><ul>'+M.map(x=>'<li><b>'+x.name+'</b> · '+x.ratio+' · bridge at <b>'+fx(x.r,3)+'</b> of the string</li>').join('')+'</ul><p class="pa-n">PLUG THEM IN switches to the challenge and sets the bridge for the current interval.</p>'},
  plug:()=>{const T=hook('PW_TOY');const txt=($('#mission')||{}).textContent||'';T.setMode('challenge');const cur=T.missions.find(x=>txt.toUpperCase().includes(x.name.replace(/^an? /,'').toUpperCase()))||T.missions[0];T.setR(cur.r)}}};
 A['1.2']={toy:{t:'<p><b>Lever:</b> 6 kg left, 2 kg right → the fulcrum sits 1/4 of the way from the 6 kg end (arms 1 : 3).</p><p><b>Pulley jobs:</b> pick enough ropes that your pull (200 N max) lifts the load: ropes n ≥ load ÷ 200, then haul n × the ship distance.</p>',
  plug:()=>{const L=window.PW_LEVER,P=window.PW_PULLEY;need(L||P,'lever/pulley hook');if(L)L.setFx(L.XL+(L.XR-L.XL)/4);if(P&&P.haul)try{P.haul()}catch(e){}}}};
 A['1.3']={toy:{t:'<p>Equal masses (1000 g): gold spills 51.8 mL, silver 95.2 mL. Drop gold, silver and the crown, compare the spills: the crown spills more than gold, so it is <b>NOT pure gold</b>. Silver share x = (crown spill − 51.8) ÷ (95.2 − 51.8).</p>',
  plug:()=>{const C=hook('PW_CROWN');['gold','silver','crown'].forEach(k=>{try{C.drop(k)}catch(e){}});if(C.extraX!=null&&$('#cw-sl'))setCtl($('#cw-sl'),Math.round(C.extraX*20)*5)}}};
 A['1.4']={toy:{t:'<p>Log several angles (10° … 80°) and compare air vs water. Ptolemy’s table: 10→8, 20→15.5, 30→22.5, 40→29, 50→35, 60→40.5, 70→45.5, 80→50. The ratio of <b>angles</b> drifts; the ratio of <b>sines</b> stays ≈ 1.33. Answer: <b>SINE</b>.</p>',
  plug:()=>{const R=hook('PW_REFR');[20,40,60,80].forEach(a=>{R.setA(a);R.log()})}}};

 /* ---------- Chapter II ---------- */
 const k21=()=>{const E=0.35;let Ea=Math.PI/2;for(let i=0;i<30;i++)Ea=Ea-(Ea-E*Math.sin(Ea)-Math.PI/2)/(1-E*Math.cos(Ea));let t=Math.atan2(Math.sqrt(1-E*E)*Math.sin(Ea),Math.cos(Ea)-E)*180/Math.PI;return (t+360)%360};
 A['2.1']={toy:[{t:'<p>True orbit: a = 1 AU, e = 0.35. Second pin <b>0.70 AU</b>, string loop <b>2.00 AU</b>. Then CHECK FIT.</p>',plug:()=>{sl('Second pin',0.70);sl('String loop',2.00)}},
   {t:()=>'<p>A quarter-year after the near point the planet is at <b>'+Math.round(k21())+'°</b> (it hurries near the Sun). Then FORECAST.</p>',plug:()=>sl('quarter-year',Math.round(k21()))},
   {t:'<p>T = 2.8<sup>1.5</sup> = <b>4.69 years</b>. Then LOCK PERIOD.</p>',plug:()=>setCtl(need($('#rockx'),'#rockx'),'4.69')}],
  ft:{t:()=>{const d=+(($('#ft21d')||{}).textContent||'0').replace(/,/g,'');return '<p><b>Part 1:</b> T = 2.00 × (d ÷ 150,000)<sup>1.5</sup> = <b>'+fx(2*Math.pow(d/150000,1.5),2)+' days</b> for d = '+d.toLocaleString('en-US')+' km.</p><p><b>Part 2:</b> point the wedge at the far point: <b>180°</b> (2.58 h dwell).</p>'},
   plug:()=>{const d=+(need($('#ft21d'),'#ft21d').textContent).replace(/,/g,'');sl('Moon B period',Math.round(20*Math.pow(d/150000,1.5))/10);sl('Wedge direction',180)}}};
 A['2.2']={toy:[{t:'<p>At 10°, d(n) = 122.6 × sin 10° × n² ≈ 21.3 n² cm: flags at drip 2 → <b>85 cm</b>, drip 3 → <b>192 cm</b>, drip 4 → <b>341 cm</b> (±14 cm). RELEASE.</p>',plug:()=>hook('PW_RAMP').setFlags([85,192,341])},
   {t:'<p>At 20°: √(400 ÷ (122.6 × sin 20°)) ≈ <b>3.09 drips</b>. CALL IT.</p>',plug:()=>sl('reaches the end',3.10)},
   {t:'<p>Straight down: drip-1 distance = <b>122.6 cm</b> (½·g·0.5²). DROP TEST.</p>',plug:()=>sl('Vertical drip-1',122.5)}],
  ft:{t:()=>{const n=hook('PW_FT22').dropN();const h=1.226*n*n;return '<p><b>Part A:</b> the rock clacks at '+n+' drips → cliff h = 1.226 × n² = <b>'+fx(h,1)+' m</b>. Cut the rope between '+fx(h,1)+' and '+fx(h+1.5,1)+' m.</p><p><b>Part B:</b> counterweight = 60 × rise ÷ 10: slopes 2.6 / 5.0 / 7.1 m → <b>15.6 / 30.0 / 42.6 kg</b> (±1 kg).</p>'},
   plug:()=>{const n=hook('PW_FT22').dropN();sl('Cut rope',Math.round((1.226*n*n+0.5)*10)/10)}}};
 A['2.3']={toy:[{t:'<p>Pad at 30 m, ceiling 6 m: angle <b>30°</b>, speed <b>18.5 m/s</b> (range 30.2 m, peak 4.4 m). FIRE.</p>',plug:()=>{sl('Angle',30);sl('Speed',18.5)}},
   {t:'<p>Aim straight at the can: angle <b>17.5°</b> (atan 8/25). Any fast shot hits because both fall together: fire at <b>25 m/s</b> and again at <b>35 m/s</b>.</p>',plug:()=>{sl('Angle',17.5);sl('Speed',25)}},
   {t:'<p>The stone keeps the ship’s speed: it lands at the <b>mast foot</b>. Both cups at <b>0 m</b>. DROP.</p>',plug:()=>{sl('Cup at 3',0);sl('Cup at 6',0)}}],
  ft:{t:()=>{const a=hook('PW_FT23').answers();return '<p>Release times: R1 chase <b>'+fx(a[0])+' s</b> · R2 pull-up <b>'+fx(a[1])+' s</b> · R3 head-on <b>'+fx(a[2])+' s</b>. Current round '+PW_FT23.round()+'.</p>'},
   plug:()=>{const F=hook('PW_FT23');const a=F.answers()[Math.max(0,(F.round()||1)-1)];sl('RELEASE AT',Math.round(a*20)/20)}}};
 A['2.4']={toy:[{t:'<p>Tag by swing size: <b>I</b> smallest (1.77 d, 5.9 R), <b>II</b> 3.55 d, <b>III</b> 7.16 d, <b>IV</b> widest (16.7 d, 26.4 R). PLUG tags every dot; then CHECK.</p>',plug:()=>hook('PW_SKY').tagAll()},
   {t:'<p>Full Venus = smallest disc (far side of the Sun); thin crescent = biggest disc (closest). PLUG matches all four cards; then SETTLE IT.</p>',plug:()=>hook('PW_SKY').matchVenus()}],
  ft:{t:'<p>Moon 1: swing <b>4.0</b>, period <b>2.6 d</b>, phase <b>0°</b>. Moon 2: swing <b>8.0</b>, period <b>7.35 d</b>, phase <b>115°</b>. Flag the night-4.0 dot (logged −5.19, true +5.19). Next relay window: night <b>12.57</b>.</p>',
   plug:()=>{const F=hook('PW_FT24');F.set(0,4,2.6,0);F.set(1,8,7.35,115);F.flag(8);F.forecast(12.55)}}};

 /* ---------- Chapter III ---------- */
 A['3.1']={toy:[{t:()=>'<p>m<sub>C</sub> = 60 × d<sub>A</sub> ÷ d<sub>C</sub>. This crate is <b>'+hook('PW_ICE').crate()+' kg</b>. WEIGH IT.</p>',plug:()=>sl('Crate mass',hook('PW_ICE').crate())},
   {t:'<p>Payload 10 kg at 3.0 m/s needs 30 kg·m/s: suit cart <b>40 kg</b> (recoil 0.75 m/s) and spring <b>0.24 m</b> (½kx² = 56 J). RELEASE.</p>',plug:()=>{sl('Suit cart',40);sl('Spring squeeze',0.24)}},
   {t:'<p>v = 2.5 ln((1 + 1.1F) ÷ (1 + 0.1F)): 2.5 km/s needs F ≈ <b>2.1 t</b>; 5.0 km/s needs F ≈ <b>17.7 t</b>; 7.5 km/s is impossible (the tank mass caps it).</p>',plug:()=>sl('Fuel',2.1)}],
  ft:{t:'<p>Throw the <b>wrench</b> then the <b>toolbox</b>, both AWAY from the handhold at speed <b>6</b>. You drift back safely (keep the drill). GO.</p>',plug:()=>hook('PW_FT31').queue([{tool:'wrench',dir:'away',speed:6},{tool:'toolbox',dir:'away',speed:6}])}};
 A['3.2']={toy:[{t:'<p>Circular orbit at 6,671 km: v = √(GM ÷ r) ≈ <b>7.75 km/s</b>. FIRE.</p>',plug:()=>sl('Speed',7.75)},
   {t:'<p>Apogee 13,000 km: a = 9,835 km, v = √(GM(2/r₀ − 1/a)) ≈ <b>8.9 km/s</b>. FIRE.</p>',plug:()=>sl('Speed',8.9)},
   {t:'<p>Paper planet: ghost mass <b>1.7</b>, telescope angle <b>140°</b>. POINT TELESCOPE.</p>',plug:()=>{sl('Ghost mass',1.7);sl('Angle',140)}}],
  ft:{t:()=>{const T=hook('PW_FT32').truth;return '<p>Mass X sits at <b>('+Math.round(T.x)+', '+Math.round(T.y)+') km</b> on the map. M = a·r² ÷ G = <b>3.0 × 10¹⁹ kg</b>. Probe 3 (1,500 km): <b>0.89 mm/s²</b>. CHECK.</p>'},
   plug:()=>{const F=hook('PW_FT32'),T=F.truth;F.place(T.x,T.y);F.mass(T.mass);F.predict(Math.round(T.a3*100)/100)}}};
 A['3.3']={toy:[{t:'<p>Sail near spring tide: <b>day 8, 12:00</b> (pilot slot 11–13, h ≥ 1.30 m).</p>',plug:()=>{sl('Time',720)}},
   {t:'<p>Best margin (h ≥ 1.42 m): <b>day 8, 12:00</b>.</p>',plug:()=>sl('Time',720)},
   {t:'<p>Next neap ≈ <b>day 15.3</b>, next spring ≈ <b>day 22.4</b> (±1 day).</p>',plug:()=>hook('PW_TIDE').mark(15.3,22.4)}],
  ft:{t:'<p>Springs on days <b>3</b> and <b>18</b>, neaps <b>11</b> and <b>25</b>; flag the storm on <b>day 22</b>; next spring forecast <b>day 32.7</b>. CHECK.</p>',
   plug:()=>{const F=hook('PW_FT33');F.mark('spring',3);F.mark('spring',18);F.mark('neap',11);F.mark('neap',25);F.flag(22);F.forecast(32.7)}}};
 A['3.4']={toy:[{t:'<p>Hand force ≤ 300 N and 15 cm in 30 s → N × L = 80: lever <b>8</b>, piston ratio <b>10</b> (or 4 × 20).</p>',plug:()=>hook('PW_JACK').choose(8,10)},
   {t:'<p>30 cm in 30 s can’t work (5,886 J ÷ 120 J per stroke = 49 strokes): tap THIS CAN’T WORK and request <b>50 s</b>.</p>',plug:()=>hook('PW_JACK').request(50)},
   {t:'<p>Expert card: blow just hard enough to hold it (Bernoulli). Try blow ≈ 9.</p>'}],
  ft:{t:'<p>depth = length × ρ ÷ water: R1 <b>steel 0.3 m</b> (2.34 m, 184 g) · R2 <b>lead 0.3 m</b> (3.39 m, 266 g) · R3 sea <b>lead 0.5 m</b> (5.49 m). FIRE.</p>',
   plug:()=>{const F=hook('PW_FT34');const r=F.round();F.pick(r===1?'steel':'lead',r===3?0.5:0.3)}}};
 A['3.5']={toy:[{t:'<p>Lens IN, then mask the bands the target lacks (≤ 3 masks), CHECK for each card.</p>',plug:()=>hook('PW_PRISM').lens(true)},
   {t:'<p>Primary bow: D = 100 ÷ tan 42° = <b>111 m</b>; secondary: D = 100 ÷ tan 50° = <b>84 m</b> (±4). SNAP PHOTO.</p>',plug:()=>sl('Drone distance',111)}],
  ft:{t:'<p>Route A: curved mirror + flat mirror + eyepiece + tube. Route B: <b>crown +2.0 D</b> + <b>flint −1.0 D</b> + eyepiece + tube (total 1.00 D, colour error ≈ 0). TEST ON STAR.</p>',
   plug:()=>{sl('Crown',2.0);sl('Flint',-1.0)}}};
 A['3.6']={toy:{t:'<p>Δy = λL ÷ d. Sensor at 3.00 mm is DARK when 3.00 mm is a half-odd multiple of Δy (Δy = 6.00, 2.00, 1.20, 0.857 … mm). Set the free sliders so 3.00 ÷ Δy = 0.5, 1.5, 2.5…, keeping Δy ≥ 0.3 mm. MEASURE.</p>'},
  ft:{t:'<p>A: yellow ≤ 5% at gap <b>870 nm</b> (or 580, 1160). B: blue at 870 nm ≈ <b>'+Math.round(100*Math.pow(Math.sin(2*Math.PI*870/470),2))+'%</b>. C: one gap ≥ 100 nm with both ≤ 10%: <b>1,170 nm</b>.</p>',
   plug:()=>{sl('Air gap',870);sl('blue prediction',Math.round(100*Math.pow(Math.sin(2*Math.PI*870/470),2)))}}};

 /* ---------- Chapter IV ---------- */
 A['4.1']={toy:[{t:'<p>Read three bulbs, lay the line through the points: it hits zero pressure at <b>−273 °C</b> (±8). LOCK.</p>'},
   {t:'<p>1000 g × 0.033 × (50 − 10) = m × (80 − 50) → hot water <b>44 g</b>. POUR.</p>',plug:()=>sl('Hot water',44)},
   {t:'<p>Demo: the plateau is the melt; the heat goes into breaking the solid, not temperature.</p>'}],
  ft:{t:'<p>Reference mix: ice <b>300 g</b>, water <b>1000 g</b>, oil <b>120 g</b> → <b>40.0 °C</b>. Forecast 40, then DUNK.</p>',plug:()=>{const F=hook('PW_FT41');F.set(300,1000,120);F.forecast(40)}}};
 A['4.2']={toy:[{t:'<p>Joule’s exchange rate: <b>772 ft·lb per BTU</b> (pass 734–811).</p>',plug:()=>sl('Exchange rate',772)},
   {t:'<p>2 lb of water, +5.0 °F: W = 772 × 2 × 5 ≈ 7,720 ft·lb (+ ~2% friction).</p>'},{t:'<p>753 kJ: the sharp borer is 70% efficient vs 95% blunt; one horse (750 W) does it in the 20-minute shift only with the blunt borer.</p>'}],
  ft:{t:'<p>E = 120 × 9.81 × 20 × 3 = 70,632 J. Water 0.5 kg → <b>63.7 °C</b> (forecast). Lightest safe: <b>water 0.5 kg</b>, <b>oil 0.75 kg</b> (77.1 °C).</p>',plug:()=>hook('PW_FT42').forecast(63.7)}};
 A['4.3']={toy:[{t:'<p>x = D ÷ (D + H): 3/12 dam → <b>20%</b>, 4/12 → <b>25%</b>.</p>',plug:()=>sl('Valve',20)},
   {t:'<p>Hot side <b>700 K</b> with the river (cold side) and fuel <b>241</b> → W ≥ 100.</p>',plug:()=>{sl('Hot side',700);sl('Fuel',241)}},{t:'<p>Demo: every perpetual loop stalls.</p>'}],
  ft:{t:'<p>HillFlow <b>25%</b> (3/12) · Ice Liner <b>0%</b> (no colder reservoir) · Bird Pump <b>1%</b> (3 K ÷ 300 K). STAMP each.</p>',plug:()=>{const F=hook('PW_FT43');sl('Maximum',[25,0,1][Math.max(0,F.pitch()-1)]||25)}}};
 A['4.4']={toy:[{t:'<p>Hold the door only for fast (red) molecules coming from the left; reach a 40% gap. PLUG completes the run.</p>',plug:()=>hook('PW_DEMON').finish()},
   {t:'<p>The tiny demon can’t win (lag + flicker): after 2 failed runs it completes with the explanation. PLUG completes it.</p>',plug:()=>hook('PW_DEMON').finish()},
   {t:'<p>t ∝ d²: 1 m → <b>0.2 days</b> (4.8 h); 30 m → <b>180 days</b> (±10%).</p>'}],
  ft:{t:'<p>t = d² ÷ 0.5 s; 8 h → d<sub>max</sub> = <b>120 cm</b> (place at 115). Heavy gas: half the speed → <b>85 cm</b> (place at 82).</p>',plug:()=>hook('PW_FT44').place(115)}};
 A['4.5']={toy:[{t:'<p>Flames: A <b>Na</b> · B <b>Cu</b> · C <b>Na + K</b> · D <b>NOT IN LIBRARY</b> (lithium).</p>'},
   {t:'<p>λ<sub>peak</sub> = 3.0×10⁶ ÷ T: 1000 nm → <b>3000 K</b>, 600 nm → <b>5000 K</b>, 400 nm → <b>7500 K</b>.</p>'},{t:'<p>(6000/3000)⁴ = <b>16×</b>; (4500/3000)⁴ = <b>5.06×</b>.</p>'}],
  ft:{t:'<p>A <b>4000 K</b> H + Na · B <b>6000 K</b> H + K · C <b>7500 K</b> H + Ca. Only C gives ≥ 10× → DOCK AT C.</p>',plug:()=>{const F=hook('PW_FT45');F.setT(0,4000);F.setT(1,6000);F.setT(2,7500);F.tag(0,['H','Na']);F.tag(1,['H','K']);F.tag(2,['H','Ca'])}}};

 /* ---------- Chapter V ---------- */
 A['5.1']={toy:[{t:'<p>Inverse square: exponent <b>n = 2</b>. LOCK n.</p>',plug:()=>sl('Exponent',2)},
   {t:'<p>θ = 40° × (5/d)²: 4 cm → <b>62.5°</b>, 12 cm → <b>6.9°</b>.</p>',plug:()=>{const s=activeSec();const ins=$$('input[type=text]',s);need(ins[0],'prediction inputs');setCtl(ins[0],'62.5');if(ins[1])setCtl(ins[1],'6.9')}},
   {t:'<p>Rod near (don’t touch) → touch ground finger → lift finger → take the rod away: leaves stay spread (charged by induction).</p>'}],
  ft:{t:'<p>Hover height d = 4 × √(0.020 ÷ W): ball 1 <b>2.00 cm</b>, ball 2 <b>8.00 cm</b>, ball 3 <b>2.67 cm</b>. LOAD each.</p>',plug:()=>{const F=hook('PW_FT51');F.set(1,2.00);F.set(2,8.00);F.set(3,2.67)}}};
 A['5.2']={toy:[{t:'<p><b>6 cells</b> with <b>0.25 mm²</b> wire → about 0.32 A. CONNECT.</p>',plug:()=>{const P=hook('PW_PILE');P.cells(6);P.gauge(0.25)}},
   {t:'<p>Hidden coil <b>6.0 Ω</b>. Twice as long and twice as thick = same 6 Ω → at 6 V: <b>1.0 A</b>.</p>',plug:()=>{sl('Resistance dial',6.0);const t=$$('input[type=text]',activeSec())[0];if(t)setCtl(t,'1.0')}}],
  ft:{t:'<p>I = 12 ÷ (4 + 0.017·L/A). Arms <b>0.25 mm²</b> each, legs <b>0.41 mm²</b> (3.55 m·mm² used). Legs forecast <b>2.85 A</b>.</p>',plug:()=>{const F=hook('PW_FT52');F.set('left',0.25);F.set('right',0.25);F.set('legs',0.41);F.forecast(2.85)}}};
 A['5.3']={toy:{t:'<p>Tap FLIP each time the coil lines up (rotor at 90° and 270°), within ±60 ms. 60 rpm → every 0.5 s; 120 rpm → 0.25 s; 180 rpm (dark) → every 0.167 s. Rhythm toy: no values to plug.</p>'},
  ft:{t:()=>{const S=hook('PW_FT53').state;return '<p>The cable is at <b>x = '+fx(S.x0!=null?S.x0:0,2)+' m</b> (max swing 21.8° above it). Current flows <b>'+(S.dir||S.north?'north':'as the needles say')+'</b>: needles swing east for north. MARK.</p>'},
   plug:()=>{const S=hook('PW_FT53').state;if(S.x0!=null)sl('Cable marker',Math.round(S.x0*20)/20)}}};
 A['5.4']={toy:[{t:'<p>Push the magnet in and out fast; hold FLIP on the out-strokes so both strokes charge. Full in 20 s.</p>'},
   {t:'<p>Only the <b>eight coils joined at the ends</b> (parallel, g 1.5) fills the battery in 12 s.</p>',plug:()=>hook('PW_INDUCT').wind('eight')}],
  ft:{t:'<p>X: 58.7 ÷ 29.35 → charge <b>2</b>. Y: 52.0 ÷ 17.3 → charge <b>3</b>. Timer: (2.0 ÷ 29.35) × 26.8 h ÷ 2 A = <b>55 min</b>.</p>',plug:()=>{const F=hook('PW_FT54');F.valence('X',2);F.valence('Y',3);F.timer(55)}}};
 A['5.5']={toy:[{t:()=>{const v=hook('PW_TUNE').voice();return '<p>The voice is on <b>'+(typeof v==='number'?fx(v,3):v)+' MHz</b> (stations 0.920 / 1.000 / 1.070). Hold the lock 2 s.</p>'},plug:()=>{const T=hook('PW_TUNE');const v=T.voice();if(typeof v==='number')T.dial(v)}},
   {t:'<p>T = 2π√(LC) = 2.0 µs: <b>L = 1.25 mH, C = 80 pF</b> (smallest coil, least heat).</p>',plug:()=>hook('PW_TUNE').pick(80,1.25)}],
  ft:{t:'<p>Echo = 2 × 384,400 ÷ 299,792 = <b>2.56 s</b>; gate <b>2.52 s, width 0.08</b>. Speeds: (a) <b>300,000</b> km/s · (b) <b>341</b> m/s = 0.341 km/s · (c) <b>200,000</b> km/s.</p>',
   plug:()=>{const F=hook('PW_FT55');F.forecast(2.56);F.gate(2.52,0.08)}}};

 /* ---------- Chapters VI-VIII: generic quiz engine ---------- */
 function quizFor(kind){const Q=window.PW_QZ||{};const s=activeSec();return Object.keys(Q).map(id=>Q[id]).filter(q=>{const r=document.getElementById(q.rootId);return r&&s&&s.contains(r)})}
 function qAns(q){const i=q.mt.cur(),mm=q.spec.missions[i],p=q.st.p[i];return {i,mm,p,vals:mm.f.map(f=>{if(f.opts)return f.ans;try{return f.a(p)}catch(e){return null}})}}
 const nice=v=>typeof v==='number'?(Math.abs(v)>=1e4||(Math.abs(v)<1e-3&&v!==0)?v.toPrecision(4):String(+v.toPrecision(5))):String(v);
 function genericSpec(){return {t:()=>{const qs=quizFor();if(!qs.length)return '<p>No missions on this tab.</p>';return qs.map(q=>{const a=qAns(q);return '<p><b>M'+(a.i+1)+' · '+a.mm.n+'</b></p><ul>'+a.mm.f.map((f,j)=>'<li>'+(f.l||(f.sim?'Set the sim to':'Answer'))+' <b>'+nice(a.vals[j])+'</b>'+(f.u?' '+f.u:'')+(f.chk?' <span class="pa-n">(any value in range passes)</span>':'')+'</li>').join('')+'</ul>'+(a.mm.f.length?'':'<p class="pa-n">Solved in the sim itself: '+(a.mm.ok||'')+'</p>')+(a.mm.chk?'<p class="pa-n">Custom check: '+(a.mm.ok||'')+'</p>':'')}).join('')},
  plug:()=>{const qs=quizFor();need(qs[0],'quiz engine');qs.forEach(q=>{const a=qAns(q),root=document.getElementById(q.rootId);const box=$$('.box',root).find(b=>b.offsetParent!==null)||root;
   const ins=$$('.row label select, .row label input',box).filter(x=>x.closest('.box')===box);let k=0;
   a.mm.f.forEach((f,j)=>{const v=a.vals[j];if(f.sim){const sm=q.cur.sim;if(sm&&sm.set)try{sm.set(typeof v==='number'?v:+v)}catch(e){}return}const el=ins[k++];if(el&&v!=null)setCtl(el,typeof v==='number'?String(+v.toPrecision(6)):v)})})}}}
 if(CH>=6&&CH<=8)A[KEY]={toy:genericSpec(),ft:genericSpec()};

 /* ---------- Chapter IX ---------- */
 A['9.1']={toy:{t:()=>'<p>Kill One Law: for each breaker predict the zone that fails first (its own system). PLUG flips all 9 breakers with the right prediction ('+hook('PW_KOL').breakers.length+' total).</p>',plug:()=>hook('PW_KOL').solveAll()}};
 A['9.2']={toy:{t:'<p>Referee Rulings v9.1–v9.8: every ruling is <b>“nature wins”</b>: pick the hidden assumption that broke. PLUG calls all eight correctly.</p>',plug:()=>hook('PW_REF').solveAll()}};
 A['9.3']={toy:{t:'<p>Kill One System: predict the zone that goes dark for each of the 4 institutional breakers, then follow the domino chain. PLUG solves all four.</p>',plug:()=>hook('PW_KOS').solveAll()}};
 A['9.5']={toy:{t:'<p>Open all four frontier blueprints, then pick one for Avi’s UNDECRYPTED closer card and stamp it. No wrong answer: any pick passes.</p>',plug:()=>{const P=hook('PW_BLUE');P.names.forEach((n,i)=>{try{P.open(i)}catch(e){}});try{P.pick(0)}catch(e){}}}};

 /* ---------- UI ---------- */
 const css=document.createElement('style');css.textContent='#pa-dlg{position:fixed;inset:0;z-index:2147483002;display:flex;align-items:center;justify-content:center;background:rgba(2,6,15,.78);padding:16px}'+
  '#pa-dlg .pa-box{width:min(560px,100%);max-height:calc(100vh - 80px);overflow:auto;background:linear-gradient(#0d1a38,#081227);border:2px solid #3be3ff;border-radius:16px;padding:16px 18px;box-sizing:border-box;color:#e5ecf6;font:1rem/1.45 system-ui}'+
  '#pa-dlg h2{margin:0 0 4px;font:800 0.9375rem var(--head,system-ui);letter-spacing:.18em;color:#3be3ff}#pa-dlg .pa-sub{color:#9fb4dc;font-size:0.8125rem;margin-bottom:8px}'+
  '#pa-dlg ul{margin:4px 0 8px;padding-left:20px}#pa-dlg b{color:#ffd58a}#pa-dlg .pa-n{color:#9fb4dc;font-size:0.8125rem}'+
  '#pa-dlg .pa-row{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap}#pa-dlg button{min-height:44px;padding:0 16px;border-radius:10px;border:1.5px solid #3b5fa8;background:#12264f;color:#dff;font:800 0.75rem var(--head,system-ui);letter-spacing:.1em;cursor:pointer}'+
  '#pa-dlg button.pri{background:#ffb84a;border-color:#ffb84a;color:#2a1a00}#pa-dlg .pa-err{color:#ff8f8f;font-size:0.8125rem;min-height:1em}';
 document.head.appendChild(css);
 function specNow(){const w=which();const e=A[KEY];if(!w||!e||!e[w])return null;let s=e[w];if(Array.isArray(s))s=s[Math.min(mission(activeSec()),s.length-1)];return {w,s}}
 function close(){const d=$('#pa-dlg');if(d)d.remove()}
 function open(){close();const c=specNow();if(!c)return;const d=document.createElement('div');d.id='pa-dlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Answers');
  let body='';try{body=typeof c.s.t==='function'?c.s.t():c.s.t}catch(e){body='<p>Answer unavailable: '+e.message+'</p>'}
  const sec=activeSec(),mi=$$('.mtabs button',sec).length?' · M'+(mission(sec)+1):'';
  d.innerHTML='<div class="pa-box"><h2>ANSWERS · '+(c.w==='toy'?'TOY':'FIELD TEST')+mi+'</h2><div class="pa-sub">'+['','I','II','III','IV','V','VI','VII','VIII','IX','3.5','5.5'][CH]+'.'+K+' · Professor/Demo Mode only</div><div class="pa-body">'+body+'</div><div class="pa-err" role="status"></div><div class="pa-row">'+
   '<button type="button" id="pa-close">CLOSE</button>'+(c.s.plug?'<button type="button" class="pri" id="pa-plug">PLUG THEM IN</button>':'')+'</div></div>';
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d)close()});$('#pa-close').onclick=close;
  const pb=$('#pa-plug');if(pb)pb.onclick=()=>{try{c.s.plug();window.PW_PA_LAST={ok:true,key:KEY,w:c.w};close()}catch(e){window.PW_PA_LAST={ok:false,err:e.message};d.querySelector('.pa-err').textContent='Could not plug in: '+e.message}}}
 function sync(){const c=specNow();if(window.PW_ADMIN_API)PW_ADMIN_API.ribbon('pw-adm-pa','SHOW ANSWERS',open,!!c)}
 document.addEventListener('click',()=>setTimeout(sync,0),true);window.addEventListener('hashchange',()=>setTimeout(sync,0));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 setTimeout(sync,0);setInterval(sync,800);
 window.PW_PA={registry:A,key:KEY,open,close,sync,specNow,which,all:()=>A[KEY]||null};
})();

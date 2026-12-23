/* v30 (owner t116u, Dec 13 2026): PREFLIGHT CHECK. The conceptual (no numeric answer) items that used to sit in the Jupiter pool now open the checkride as tier 'preflight'
   (content, explanations and heavy/heavyNote flags untouched; ids keep their original J numbers so the review PDFs still match). Jupiter is LOCKED for now:
   its numeric items stay banked below with tier 'jupiter' (vera-config.js tiers[jupiter].locked) so nothing is lost when it unlocks. */
/* VERA ASKS · Chapter IX ALL-UP TEST (v34): multi-chapter synthesis checkride, all 10 Core chapters (I–VIII, 3.5, 5.5). 26 items: Preflight 2 / Moon 7 / Mars 6 / Earth 8 / Jupiter 3.
   ⚠️ HEAVIER MATH (flagged in source only via heavy:1 + heavyNote; v28 owner rule: not shown in the UI, kept for the master PDF): C9R1 logarithm (F1, ln table given), C9E1 π and big numbers (F4), C9E2 scientific notation (F3), C9E6 multi-step algebra with big numbers (F2), C9J2 square root / quadratic (F5), C9J5 scientific notation (F6, optional Core item). Every constant is given in the stem. */
(function(){
const F=(x,dp)=>PW_VERA.fmt(x,dp);
const SPLIT_PUSH='That’s a lot of hedging. Sure you don’t want to just agree with me?';
const AG='You’re agreeing with me too easily. Say why.';
function T(o){o.fmt='tools';o.review=o.review||o.cards;o.gen=o.gen||(R=>({}));return o}
function A(o){o.fmt='argue';return o}
const arg=(id,tier,title,text,opts,sol,insight,review,snark)=>A({id,tier,title,tags:'Ch IX · I–VIII',gen:R=>({}),text:()=>text,vera:'Pick a side. Bring evidence.',opts,sol:()=>sol,insight,wrong:insight,hint:'What would the flight actually show?',snark,review});
const items=[
/* MOON */
T({id:'C9M1',tier:'moon',title:'Liftoff numbers',tags:'Ch IX · I, III',text:()=>'Moon pad (g = 1.67 m/s²). Suit plus pack: 2,000 kg. Thrust: 5,000 N. What is the starting acceleration upward?',vera:'Weight first. Then what is left over.',cards:['newton2','gravity'],ask:{q:'Acceleration:',val:()=>(5000-2000*1.67)/2000,unit:'m/s²',units:['m/s²','N','kg','m/s'],dp:2},sol:()=>['Weight = 2,000 × 1.67 = 3,340 N; thrust-to-weight 5,000 ÷ 3,340 ≈ 1.50.','Net force = 5,000 − 3,340 = 1,660 N.','a = 1,660 ÷ 2,000 = 0.83 m/s².'],insight:'Only the force left over after weight accelerates you.',wrong:'Subtract the weight before dividing by the mass.',hint:'What is the suit’s weight on the Moon?',snark:'Above one, you go. Below one, you make noise.'}),
T({id:'C9M2',tier:'moon',title:'The separation spring',tags:'Ch IX · III',text:()=>'Separation springs push a 300 kg upper stage away at 3.0 m/s. The lower stage is 900 kg. How fast does the lower stage recoil backwards?',vera:'Equal and opposite. Momentum, not speed.',cards:['recoil','newton3'],ask:{q:'Recoil speed:',val:()=>1.0,unit:'m/s',units:['m/s','km/s','N','kg'],dp:2},sol:()=>['Momentum starts at zero, so 300 × 3.0 = 900 × v.','v = 900 ÷ 900 = 1.0 m/s backwards.'],insight:'Heavy half barely moves; light half leaps.',wrong:'Same momentum each way: mass × speed.',hint:'300 × 3 must equal 900 × ?',snark:'Chapter III would like a word.'}),
T({id:'C9M3',tier:'moon',title:'How much heat to dump?',tags:'Ch IX · IV, VIII',text:()=>'The Core runs hot at 600 K; the radiator sits at 300 K. The avionics need 2 kW of work. At best, how much heat must the radiator dump?',vera:'The best possible engine still dumps something.',cards:['carnot','secondlaw'],ask:{q:'Heat dumped (at least):',val:()=>2,unit:'kW',units:['kW','K','%','J'],dp:1},sol:()=>['Best efficiency = 1 − 300/600 = 50%.','2 kW of work needs at least 4 kW of heat in.','4 − 2 = 2 kW must leave through the radiator.'],insight:'Heat out = heat in − work. Never zero.',wrong:'Find the best efficiency from the two temperatures first.',hint:'1 − cold ÷ hot.',snark:'Perpetual motion is still not hiring.'}),
T({id:'C9M4',tier:'moon',title:'Ranging echo',tags:'Ch IX · V, VI',text:()=>'A radio ping to the station comes back after 2.0 ms. Light speed: 300,000 km/s. How far away is the station?',vera:'There and back.',cards:['lightspeed','emwave'],ask:{q:'Distance:',val:()=>300,unit:'km',units:['km','m','s','ms'],dp:0},sol:()=>['Round trip: 300,000 × 0.002 = 600 km.','One way: 300 km.'],insight:'Echo time covers the trip twice.',wrong:'Halve the round trip.',hint:'2.0 ms = 0.002 s.',snark:'Radar, in one line.'}),
{id:'C9M5',tier:'moon',fmt:'mc',title:'Keep the Core at one',tags:'Ch IX · VIII',gen:R=>({}),text:()=>'Core multiplication readings over four checks: 1.00, 1.00, 0.97, 0.94. What should the control rods do?',vera:'One is the only number the Core likes.',opts:[{t:'Ease them slightly out: the chain is dying, so absorb fewer neutrons.',ok:1,trap:'CORRECT'},{t:'Push them all the way in.',trap:'Wrong way: more absorbing kills the chain faster.',vera:'That shuts it down.'},{t:'Leave them: 0.94 is close enough to one.',trap:'Below one shrinks every generation.',vera:'0.94 times itself, a hundred times, is nearly nothing.'},{t:'Pull them all out at once.',trap:'Overshoot: far above one runs away.',vera:'Gently. Always gently.'}],follow:{q:'Why does slightly below one matter?',opts:[{t:'Each generation multiplies, so the chain shrinks steadily.',ok:1},{t:'The rods get tired.'},{t:'Neutrons are lost forever.'}],why:'Multiplication compounds, generation after generation.'},sol:()=>['Below one: each generation smaller than the last.','Rods absorb neutrons; ease them out a little to get back to one.'],insight:'Exactly one is a steady chain.',wrong:'Below one means fewer absorbers, not more.',hint:'What do the rods absorb?',snark:'Fermi did this with a rope and an axe on standby.',review:['chain']},

T({id:'C9M6',tier:'moon',title:'Ascent energy bank',tags:'Ch IX · 3.5, III',text:()=>'Moon pad (g = 1.67 m/s²). A 100 kg suit test-pack climbs 50 m straight up. How much gravitational potential energy is stored in the climb?',vera:'m × g × h. Watch the units.',cards:['pegrav','mechcons'],ask:{q:'Potential energy:',val:()=>100*1.67*50,unit:'J',units:['J','kJ','N','W'],alt:{kJ:0.001},dp:0},sol:()=>['PE = m × g × h = 100 × 1.67 × 50 = 8,350 J.'],insight:'Height is stored energy you have to pay for with thrust.',wrong:'Multiply mass, Moon gravity and height.',hint:'100 × 1.67 × 50.',snark:'Energy accounting never loses a joule.'}),
T({id:'C9M7',tier:'moon',title:'Power-bus junction',tags:'Ch IX · 5.5, V',text:()=>'The Pulse Bank feeds three parallel suit branches drawing 1.8 A, 2.4 A and 0.8 A. By Kirchhoff’s junction law, what total current leaves the main bus?',vera:'What goes into a junction must come out.',cards:['kirchhoffj','parallelr'],ask:{q:'Total current:',val:()=>5.0,unit:'A',units:['A','V','Ω','W'],dp:1},sol:()=>['Parallel branch currents add at the junction: 1.8 + 2.4 + 0.8 = 5.0 A.'],insight:'Charge does not pile up or vanish at a wire fork.',wrong:'Add the three branch currents together.',hint:'1.8 + 2.4 + 0.8.',snark:'Kirchhoff’s checkbook balances to the last amp.'}),
/* MARS */
T({id:'C9R1',heavy:1,tier:'mars',title:'The delta-v budget',heavyNote:'logarithm',tags:'Ch IX · III, VIII',text:()=>'Exhaust speed 3.0 km/s. Two stages, each with mass ratio 4 (full ÷ empty). Use ln 4 = 1.39. Orbit with losses needs 9.3 km/s. What total speed change (delta-v) do both stages give?',vera:'Each stage: exhaust speed × ln(mass ratio). Then add.',cards:['rocket'],ask:{q:'Total delta-v:',val:()=>2*3.0*1.39,unit:'km/s',units:['km/s','m/s','kg','N'],dp:2,tol:0.03},sol:()=>['One stage: 3.0 × 1.39 = 4.17 km/s.','Two stages: 8.34 km/s.','9.3 − 8.3 ≈ 1.0 km/s short: no orbit.'],insight:'Staging adds delta-v; dead tanks are luggage.',wrong:'Multiply by ln 4, not by 4.',hint:'Δv = u × ln(ratio).',snark:'Short by one kilometre per second. Space is a strict accountant.'}),
T({id:'C9R2',tier:'mars',title:'Max-Q hunt',tags:'Ch IX · III, IV',text:()=>'Air push q = ½ × density × speed² (Formula). Three points on the climb: (1.2 kg/m³, 100 m/s), (0.40 kg/m³, 400 m/s), (0.05 kg/m³, 1,000 m/s). What is the largest q?',vera:'Work out all three, then pick.',cards:['bernoulli'],ask:{q:'Max-Q:',val:()=>32000,unit:'Pa',units:['Pa','N','m/s','kg/m³'],dp:0},sol:()=>['½ × 1.2 × 100² = 6,000 Pa.','½ × 0.40 × 400² = 32,000 Pa.','½ × 0.05 × 1,000² = 25,000 Pa. The middle one is Max-Q.'],insight:'Fast, but the air is still thick.',wrong:'Square the speed before multiplying.',hint:'400² = 160,000.',snark:'Throttle down there. The suit will thank you.'}),
T({id:'C9R3',tier:'mars',title:'Newton’s cannon, real size',tags:'Ch IX · II, III',text:()=>'Low orbit speed is 7.8 km/s. Orbit speed goes as 1 ÷ √(radius). What is the orbit speed at 4 times the radius?',vera:'Square root first.',cards:['orbitv'],ask:{q:'Speed:',val:()=>3.9,unit:'km/s',units:['km/s','m/s','km','min'],dp:2},sol:()=>['√4 = 2.','7.8 ÷ 2 = 3.9 km/s.'],insight:'Farther out, slower orbit.',wrong:'Divide by √4, not by 4.',hint:'√4 = ?',snark:'Fen got 1.95. Fen is in Earth tier, apologising.'}),
{id:'C9R4',tier:'mars',fmt:'mc',title:'Which law broke?',tags:'Ch IX · I–VIII',gen:R=>({}),text:()=>'FAILURE LOG: engines at full power, exhaust leaving at full speed, suit motionless on the pad. Separation springs fire and nothing moves apart. Which breaker was flipped?',vera:'You flipped these yourself in IX.1.',opts:[{t:'Action and reaction.',ok:1,trap:'CORRECT'},{t:'Gravity.',trap:'Without gravity you would leave, not sit still.',vera:'No gravity means flying off, not sitting.'},{t:'Heat flow.',trap:'That would cook the suit at Max-Q, not pin it.',vera:'Oven, not statue.'},{t:'Relativity.',trap:'Nothing visible in eight minutes.',vera:'That one fails slowly.'}],follow:{q:'What do the engine and the springs have in common?',opts:[{t:'Both push by being pushed back.',ok:1},{t:'Both use electricity.'},{t:'Both are made of metal.'}],why:'Thrust and separation are both equal-and-opposite pushes.'},sol:()=>['Full thrust, zero motion: nothing pushes back.','The springs fail the same way: it is action and reaction.'],insight:'Thrust is a push-back.',wrong:'Both failures share one law.',hint:'What makes a rocket move at all?',snark:'Pinned to the gantry. Loudly.',review:['newton3','recoil']},

T({id:'C9R5',tier:'mars',title:'Centripetal pull on the curve',tags:'Ch IX · 3.5, II',text:()=>'A 200 kg suit test-sledge rounds a 50 m radius launch-track curve at 20 m/s. What inward centripetal force must the track supply?',vera:'F = m v² ÷ r. Square the speed first.',cards:['centrip','centripf'],ask:{q:'Centripetal force:',val:()=>200*20*20/50,unit:'N',units:['N','kN','m/s²','J'],alt:{kN:0.001},dp:0},sol:()=>['v² = 20² = 400.','F = 200 × 400 ÷ 50 = 1,600 N inward.'],insight:'Circles need a constant inward pull — cut it and you fly straight.',wrong:'Square the speed before multiplying by mass and dividing by radius.',hint:'200 × 400 ÷ 50.',snark:'Gravity does the exact same job in orbit.'}),
T({id:'C9R6',tier:'mars',title:'Doppler telemetry pass',tags:'Ch IX · 5.5, V',text:()=>'A patrol drone emits a 1,000 Hz acoustic beacon while flying straight toward the suit at 34 m/s (sound speed c = 340 m/s). Using f_obs = f_s × c ÷ (c − v), what frequency do you hear?',vera:'Approaching means compressed waves: minus in the denominator.',cards:['doppler','dopplersign'],ask:{q:'Observed frequency:',val:()=>1000*340/(340-34),unit:'Hz',units:['Hz','kHz','m/s','m'],alt:{kHz:0.001},dp:0,tol:0.02},sol:()=>['c − v = 340 − 34 = 306 m/s.','f_obs = 1,000 × 340 ÷ 306 ≈ 1,111 Hz.'],insight:'Motion toward you squeezes the wavefronts and raises the pitch.',wrong:'Subtract the source speed from c in the denominator.',hint:'340 ÷ 306 × 1,000.',snark:'Same principle tracks your climb on radio.'}),
/* EARTH */
T({id:'C9E1',heavy:1,tier:'earth',title:'The orbit clock',heavyNote:'π, big numbers',tags:'Ch IX · II, III',text:()=>'Orbit radius 6,700 km, speed 7.7 km/s, π ≈ 3.14. How many minutes does one orbit take?',vera:'Distance round the circle, then time.',cards:['orbitv'],ask:{q:'Period:',val:()=>2*3.14*6700/7.7/60,unit:'min',units:['min','s','h','km'],alt:{s:60,h:1/60},dp:0,tol:0.03},sol:()=>['Circumference = 2 × 3.14 × 6,700 ≈ 42,100 km.','Time = 42,100 ÷ 7.7 ≈ 5,470 s.','≈ 91 minutes.'],insight:'Sixteen sunrises a day.',wrong:'2πr first, then divide by the speed.',hint:'2 × π × radius.',snark:'You fell sideways and missed the Earth, every 91 minutes.'}),
T({id:'C9E2',heavy:1,tier:'earth',title:'The nav drift',heavyNote:'scientific notation',tags:'Ch IX · V, VI',text:()=>'Uncorrected, the suit’s clock drifts 25 µs (25 × 10⁻⁶ s) per day. Radio position fixes travel at 300,000 km/s. How far off is the position after one day?',vera:'Time error × light speed.',cards:['timedilation','lightspeed'],ask:{q:'Error:',val:()=>7.5,unit:'km',units:['km','m','s','µs'],alt:{m:1000},dp:1},sol:()=>['25 × 10⁻⁶ s × 300,000 km/s = 7.5 km.'],insight:'A tiny time error times a very big speed.',wrong:'Multiply the time error by light speed.',hint:'25 millionths × 300,000.',snark:'Some laws fail slowly. Your map notices anyway.'}),
T({id:'C9E3',tier:'earth',title:'Power, heat and Core',tags:'Ch IX · IV, V, VIII',text:()=>'The avionics draw 5 kW on a 28 V bus (power = voltage × current,). What current do they draw?',vera:'Rearrange P = V × I.',cards:['ohm'],ask:{q:'Current:',val:()=>5000/28,unit:'A',units:['A','V','W','Ω'],dp:0},sol:()=>['I = P ÷ V = 5,000 ÷ 28 ≈ 179 A.','Core at 900 K, radiator at 300 K: best efficiency 2/3, so 10 kW of heat can supply 5 kW; at least 5 kW is dumped.'],insight:'Thick cables for big currents.',wrong:'Divide power by voltage.',hint:'5,000 ÷ 28.',snark:'Torque wants to know who ordered the thick cable.'}),
{id:'C9E4',tier:'earth',fmt:'bug',title:'Fen’s orbit log',tags:'Ch IX · II, III, VI',gen:R=>({}),text:()=>'Fen plans a high orbit at 4× the radius of low orbit (7.8 km/s there).',vera:'The Intern did a sum. One line of it is off by a square root.',lines:()=>['Thrust-to-weight 1.5, so liftoff is OK.','The new orbit is at 4× the radius.','Orbit speed goes as 1 ÷ radius, so the speed must be 4× slower.','So the high orbit speed is 1.95 km/s.'],bad:2,why:[{t:'Orbit speed goes as 1 ÷ √radius, so it is only 2× slower.',ok:1},{t:'Orbit speed does not change with radius.'},{t:'Higher orbits are faster.'}],ask:{q:'So what is the real orbit speed?',val:()=>3.9,unit:'km/s',units:['km/s','m/s','km','min'],dp:2},sol:()=>['Lines 1 and 2 are fine.','Line 3: speed goes as 1 ÷ √r; √4 = 2.','7.8 ÷ 2 = 3.9 km/s.'],insight:'Square roots hide in orbits.',wrong:'Use √4, not 4.',hint:'Which card has the square root?',snark:'Close, Intern. Off by one square root.',review:['orbitv']},
{id:'C9E5',tier:'earth',fmt:'plan',title:'Plan the flight',tags:'Ch IX · I–VIII',gen:R=>({}),text:()=>'Put the ascent in order, each step with the law that runs it.',vera:'A checklist. Decoys included.',steps:()=>['Power up the Core: chain reaction held at one (VIII).','Liftoff: thrust-to-weight above one (I, III).','Max-Q: throttle down, cooling loop dumps heat (IV).','Staging: springs push the halves apart (III).','Guidance: radio link and clock corrections (V, VI).','SECO: engines off, falling sideways around the Earth (II, III).'],decoys:()=>['Turn off the cooling loop to save power at Max-Q.','Switch off the clock corrections, they are tiny.'],ask:{q:'How many stages does the timeline in IX.1 have?',val:()=>6,unit:'stages',units:['stages','min','km','laws'],dp:0},sol:()=>['Core → liftoff → Max-Q → staging → guidance → SECO.'],insight:'Every system, one clock.',wrong:'Power before liftoff; SECO last.',hint:'What has to be on before anything moves?',snark:'Good pilots follow checklists.',review:['chain','rocket','carnot']},
T({id:'C9E6',heavy:1,tier:'earth',title:'The heavy hit',heavyNote:'multi-step, big numbers',tags:'Ch IX · IV',text:()=>'Air brought to a stop in front of the suit warms by ΔT = v² ÷ (2 × c), with c = 1,005 J/(kg·K). How much does it warm at 1.5 km/s (1,500 m/s)?',vera:'Metres per second, not kilometres.',cards:['firstlaw','heatmix'],ask:{q:'Temperature rise:',val:()=>1500*1500/2010,unit:'K',units:['K','°C','J','m/s'],alt:{'°C':1},dp:0,tol:0.03},sol:()=>['v² = 1,500² = 2,250,000.','2 × 1,005 = 2,010.','2,250,000 ÷ 2,010 ≈ 1,120 K.'],insight:'Motion energy turns into heat.',wrong:'Square the speed in m/s first.',hint:'1,500 × 1,500.',snark:'That is why the radiator fins glow.'}),

T({id:'C9E7',tier:'earth',title:'Reaction Wheel counter-spin',tags:'Ch IX · 3.5, III',text:()=>'In free fall, the waist Reaction Wheel Mk I (moment of inertia 0.5 kg·m²) spins up from rest to 40 rad/s. The suit torso has moment of inertia 10 kg·m². How fast does the suit rotate the opposite way?',vera:'Total angular momentum stays zero: I₁ω₁ = I₂ω₂.',cards:['angmom','inertia'],ask:{q:'Suit spin rate:',val:()=>0.5*40/10,unit:'rad/s',units:['rad/s','m/s','N·m','kg·m²'],dp:1},sol:()=>['Wheel angular momentum: 0.5 × 40 = 20 kg·m²/s.','Suit rate: 20 ÷ 10 = 2.0 rad/s in the opposite direction.'],insight:'No thruster fuel needed — trade spin with an internal wheel.',wrong:'Set I_wheel × ω_wheel equal to I_suit × ω_suit.',hint:'0.5 × 40 ÷ 10.',snark:'Reaction Wheel Mk I earns its place on your waist.'}),
T({id:'C9E8',tier:'earth',title:'Zoom Visor focus lock',tags:'Ch IX · 5.5, III',text:()=>'Zoom Visor Mk II uses a converging thin lens of focal length f = 10 cm to view a docking target at d_o = 30 cm. Using 1/f = 1/d_o + 1/d_i, how far behind the lens does the sharp image form?',vera:'1/d_i = 1/f − 1/d_o. Then flip the fraction.',cards:['thinlens','realvirtual'],ask:{q:'Image distance:',val:()=>15,unit:'cm',units:['cm','m','mm','×'],alt:{m:0.01,mm:10},dp:1},sol:()=>['1/d_i = 1/10 − 1/30 = 3/30 − 1/30 = 2/30 = 1/15.','d_i = 15 cm behind the lens.'],insight:'Thin-lens geometry puts the target sharp on the visor sensor.',wrong:'Subtract 1/30 from 1/10, then take the reciprocal.',hint:'3/30 − 1/30 = 2/30.',snark:'Sharp optics beat squinting in orbit.'}),
/* JUPITER */
{id:'C9J3',tier:'preflight',fmt:'mc',title:'The whole-machine call',tags:'Ch IX · III–VIII',gen:R=>({}),text:()=>'Mid-ascent: heat climbing, power at 60%, signal fading, speed on profile. You can fix one thing at a time. Best order?',vera:'Triage. What kills you first?',opts:[{t:'Heat, then power, then signal.',ok:1,trap:'CORRECT'},{t:'Signal, then power, then heat.',trap:'A cooked suit does not need a radio.',vera:'Talking while cooking. Bold.'},{t:'Speed first.',trap:'Speed is already on profile.',vera:'Do not fix what works.'},{t:'Power, then heat, then signal.',trap:'Power can wait a minute; heat cannot.',vera:'Close. Heat first.'}],follow:{q:'Why heat before power?',opts:[{t:'Overheating fails everything at once; low power degrades slowly.',ok:1},{t:'Heat is easier to fix.'},{t:'Power never matters.'}],why:'Triage by what fails fastest.'},sol:()=>['Heat runaway takes out every system.','Then power, so the radio has something to run on.'],insight:'Fix what kills you fastest.',wrong:'Heat first.',hint:'Which one ends the flight?',snark:'Flight directors do this before breakfast.',review:['secondlaw','carnot']},
arg('C9J4','preflight','The last question','Vera: “Fen asks you to explain one law with no numbers. You say: the suit flies because the engine pushes really hard. Done.” Defend or concede?',[{t:'Defend: pushing hard is the whole story.',push:'Pushing on what?'},{t:'Concede: the engine throws gas backwards and the gas pushes the suit forward, equal and opposite.',ok:1,push:AG},{t:'Split: it pushes on the air.',push:'There is no air in orbit. It still works.'},{t:'Dodge: Fen won’t understand anyway.',push:'Fen understood the ox.'}],['Action and reaction: thrown mass pushes back.'],'If you can say it without numbers, you understand it.',['newton3','rocket'],'Fen nodded. That is a first.'),
];

/* v35: 5 brand-new multi-chapter Jupiter synthesis items for Ch IX (replacing plug-and-chug C9J1, C9J2, C9J5) */
items.push(
 {id:'C9J1',tier:'jupiter',fmt:'argue',title:'Catching the Supply Pod',tags:'Ch IX · II, III, 3.5',
  gen:()=>({}),
  text:()=>'Avi is in a circular orbit around Mars, 500 m directly behind a supply pod in the exact same circular orbit.',
  vera:'Easy rendezvous: fire your thrusters forward toward the pod to speed up and close the 500 m gap. Defend or concede.',
  opts:[
    {t:'Concede — firing forward boosts you into a HIGHER, SLOWER orbit, making you fall farther behind; you must BRAKE first to drop into a lower, faster orbit and overtake underneath',ok:true,
     push:'What if you just fire very gently toward the pod — a tiny polite puff of thrust? Surely a tiny forward push closes 500 m?'},
    {t:'Defend — firing toward the pod increases your speed so you catch up directly',ok:false,
     push:'Wait: in a circular orbit, are higher orbits faster or slower? Check Kepler’s Third Law before you burn fuel.'},
    {t:'Concede — you should fire straight DOWN toward Mars and stay at the same speed',ok:false,
     push:'Firing radially tilts your ellipse without shrinking your orbital period — you’ll just bob past the pod.'}
  ],
  sol:()=>[
    'In orbital mechanics, lower orbits have SHORTER periods and HIGHER speeds (Kepler III + v = √(GM/R)).',
    'Firing forward adds energy, lifting you into a higher orbit with a LONGER period — so the pod pulls away ahead of you!',
    'To catch a target ahead in the same orbit: brake slightly to drop lower (faster), catch up underneath, then boost back up to match orbits.'
  ],
  insight:'Orbital rendezvous is famously backwards: to go faster and catch someone ahead of you, you have to hit the brakes first.',
  wrong:'Firing forward raises your orbit and slows your orbital period! Brake to drop lower and faster, overtake underneath, then boost back up.',
  hint:'Remember Kepler’s Third Law: which orbit laps Mars faster — a higher one or a lower one?',
  snark:'Gently still raises your orbit. Orbital mechanics doesn’t care how polite your thruster is.',
  review:['orbitv','kepler3','mechcons']},

 {id:'C9J2',tier:'jupiter',fmt:'tools',title:'Re-Entry Braking Budget',tags:'Ch IX · 3.5, IV',
  gen:R=>R.pick([
    {M:100,v:2000,leakPct:0.2,mVest:2.0,c:4000},
    {M:100,v:1000,leakPct:0.8,mVest:2.0,c:4000},
    {M:80,v:2000,leakPct:0.25,mVest:2.0,c:4000}
  ]),
  text:p=>'During atmospheric re-entry, Avi’s '+p.M+' kg suit brakes from '+p.v.toLocaleString('en-US')+' m/s to rest. Almost all of its kinetic energy (½ m v²) heats the glowing shock wave in the air, so only '+p.leakPct+'% ('+(p.leakPct/100)+') leaks into his '+PW_VERA.fmt(p.mVest,1)+' kg water cooling vest (c = '+p.c.toLocaleString('en-US')+' J/(kg·K)). By how many kelvin does the vest warm up?',
  vera:'Chain kinetic energy straight into heat capacity. Keep your zeros clean.',
  cards:['ke','heatmix','firstlaw'],
  ask:{q:'Temperature rise ΔT of the water cooling vest?',
    val:p=>(0.5*p.M*p.v*p.v*(p.leakPct/100))/(p.mVest*p.c),
    unit:'K',alt:{'°C':1},units:['K','°C','J','MJ'],dp:0},
  follow:{q:'Why do re-entry capsules use a BLUNT heat shield instead of a sleek needle nose?',
    opts:[
      {t:'A blunt face pushes a detached shock wave ahead of the hull so 99%+ of the kinetic energy heats the air instead of the suit',ok:true},
      {t:'Blunt shapes have zero air resistance'},
      {t:'Needle noses can’t fit astronauts inside'}
    ],
    why:'A sharp nose attaches the hot shock layer directly to the metal skin; a blunt shield stands the shock off so the air carries the heat away.'},
  sol:p=>{
    const KE=0.5*p.M*p.v*p.v, Q=KE*(p.leakPct/100), dT=Q/(p.mVest*p.c);
    return [
      'Kinetic energy: KE = ½ × '+p.M+' × '+p.v+'² = '+PW_VERA.fmt(KE/1e6,0)+' MJ ('+KE.toLocaleString('en-US')+' J).',
      'Heat leaking into the vest ('+p.leakPct+'%): Q = '+PW_VERA.fmt(Q/1000,0)+' kJ ('+Q.toLocaleString('en-US')+' J).',
      'Temperature rise: ΔT = Q ÷ (m × c) = '+Q.toLocaleString('en-US')+' ÷ ('+PW_VERA.fmt(p.mVest,1)+' × '+p.c+') = '+PW_VERA.fmt(dT,0)+' K.'
    ];
  },
  insight:'Re-entry survival is a heat-budget problem: orbital kinetic energy is huge, so the blunt shock wave must dump 99%+ of it into the sky.',
  wrong:'Compute KE = ½ m v², multiply by ('+0.002+' for 0.2%, etc.) to get leaked heat Q, then divide by m_vest × c.',
  hint:'Three clean steps: KE = ½ m v² → Q = fraction × KE → ΔT = Q ÷ (m_vest × c).',
  snark:'If 100% of that kinetic energy hit your suit instead of the air, you’d be a very bright shooting star.',
  review:['ke','heatmix','firstlaw']},

 {id:'C9J6',tier:'jupiter',fmt:'tools',title:'Solar Sail vs Gravity Well',tags:'Ch IX · III, V',
  gen:R=>R.pick([
    {ratio:1.5,au:5.2},{ratio:1.8,au:3.0},{ratio:2.4,au:5.2}
  ]),
  text:p=>'Avi deploys an ultra-thin reflective solar sail. Both sunlight intensity (radiation push) and the Sun’s gravitational pull fall off as 1/r² with distance from the Sun. At Earth’s orbit (1.0 AU), the outward light push is '+PW_VERA.fmt(p.ratio,1)+' times the Sun’s inward gravitational pull. When the sail reaches Jupiter’s distance ('+PW_VERA.fmt(p.au,1)+' AU), what is the ratio of light push to gravitational pull?',
  vera:p=>'Two inverse-square laws racing side by side. Don’t multiply by '+PW_VERA.fmt(p.au,1)+'² unless you enjoy wasting ink.',
  cards:['gravity','emwave'],
  ask:{q:p=>'Ratio of outward light push to inward gravity at '+PW_VERA.fmt(p.au,1)+' AU (dimensionless ×)?',val:p=>p.ratio,unit:'×',units:['×','N','AU','W'],dp:1},
  follow:{q:'Why does a solar sail with ratio > 1 keep accelerating outward forever (as long as the sail stays aimed at the Sun)?',
    opts:[
      {t:'Because BOTH forces weaken by the exact same 1/r² factor, light push stays stronger than gravity at every distance',ok:true},
      {t:'Because sunlight gets stronger near Jupiter'},
      {t:'Because the Sun’s gravity stops at Mars'}
    ],
    why:'F_light / F_grav = (A/r²) / (B/r²) = A/B — a constant independent of distance r!'},
  sol:p=>[
    'Sun’s gravity falls as 1/r²; sunlight intensity (and radiation pressure) also falls as 1/r².',
    'At '+PW_VERA.fmt(p.au,1)+' AU, BOTH forces drop by the exact same factor ('+PW_VERA.fmt(p.au,1)+'²), so the 1/r² cancels out of their ratio.',
    'The ratio stays '+PW_VERA.fmt(p.ratio,1)+'× — identical to Earth’s orbit!'
  ],
  insight:'Whenever two competing effects obey the same inverse-square law, their ratio is a universal constant independent of distance.',
  wrong:p=>'Both sunlight and gravity drop as 1/r², so their ratio is completely unchanged: still '+PW_VERA.fmt(p.ratio,1)+'×.',
  hint:'Write F_light ∝ 1/r² and F_grav ∝ 1/r², then divide one by the other. What happens to r²?',
  snark:'You reached for '+5.2+'², didn’t you? Inverse-square cancels inverse-square.',
  review:['gravity','emwave','newton2']},

 {id:'C9J7',tier:'jupiter',fmt:'bug',title:'GPS Clock Drift Diagnosis',tags:'Ch IX · VI',
  gen:()=>({sr:7,gr:45,c:300}),
  text:()=>'Fen calculates how far Avi’s suit GPS would drift in ONE DAY if engineers forgot Einstein’s relativity corrections. High orbital speed slows the satellite clock by 7 μs/day (Special Relativity), while weaker gravity high above Earth SPEEDS the satellite clock up by 45 μs/day (General Relativity). Find Fen’s ONE wrong line, then compute the true daily position error (using c = 300 m/μs).',
  vera:'Two relativity effects, opposite directions. Watch Fen’s signs.',
  lines:()=>[
    'Special Relativity (high orbital speed): satellite clock runs 7 μs/day SLOWER (−7 μs/day).',
    'General Relativity (weaker gravity aloft): satellite clock runs 45 μs/day FASTER (+45 μs/day).',
    'Total daily clock error = 45 + 7 = 52 μs/day.',
    'Position error = c × Δt = 300 m/μs × 52 μs = 15,600 m (15.6 km/day).'
  ],
  bad:2,
  why:[
    {t:'The two effects act in OPPOSITE directions (+45 and −7), so you subtract them to get +38 μs/day, not 52 μs/day',ok:true},
    {t:'Speed of light is 30 m/μs, not 300 m/μs'},
    {t:'General relativity slows clocks down in weaker gravity'}
  ],
  ask:{q:'True daily GPS position error in kilometers (km)?',val:()=>38*300/1000,unit:'km',alt:{m:1000},units:['km','m','μs','m/s'],dp:1},
  sol:()=>[
    'Line 3 is wrong: −7 μs/day (slower) and +45 μs/day (faster) partially cancel: 45 − 7 = +38 μs/day.',
    'Light travels 300 m per microsecond: 38 × 300 = 11,400 m = 11.4 km of position drift every single day!',
    'Without BOTH Special and General Relativity, GPS would miss Spaceport Ferrum by 11.4 km by tomorrow.'
  ],
  insight:'GPS is a daily proof of both Special and General Relativity working in opposite directions — and general relativity wins by 38 μs/day.',
  wrong:'Subtract opposite signs: 45 − 7 = 38 μs/day, then multiply by 300 m/μs = 11,400 m = 11.4 km.',
  hint:'One clock effect is SLOWER (−7) and the other is FASTER (+45). Check line 3.',
  snark:'Fen’s GPS would land you in the next county. Twice.',
  review:['timedilation','equivalence','lightspeed']},

 {id:'C9J5',tier:'jupiter',fmt:'plan',title:'The Suit’s Ultimate Limit',tags:'Ch IX · IV, VIII',
  gen:()=>({}),
  text:()=>'Avi’s suit Core can generate massive nuclear power in deep vacuum, yet Vera caps his maximum sustained output. Build the thermodynamic chain that sets the hard ceiling on suit power in space, leaving out the impossible decoys.',
  vera:'Space is cold, right? So why does every real spacecraft fight overheating? Put the chain in order.',
  steps:()=>[
    'The nuclear Core supplies hot thermal power to the suit’s heat engine',
    'By the Second Law (Carnot ceiling), only a fraction turns into useful work — the rest is unavoidable waste heat',
    'In vacuum (no air for conduction or convection), ALL waste heat must leave strictly via T⁴ thermal radiation',
    'Therefore radiator area and maximum safe radiator temperature cap how much Core power the suit can run'
  ],
  decoys:()=>[
    'Open an intake scoop to blow cold space air across the Core fins',
    'Run an electric fan over the radiator panels in vacuum to double cooling'
  ],
  follow:{q:'Why is "cold empty space" actually one of the HARDEST environments for cooling a high-power suit?',
    opts:[
      {t:'Vacuum is a giant thermos bottle — with no air molecules for conduction or convection, radiation is the only exit for waste heat',ok:true},
      {t:'Empty space is hotter than Jupiter’s atmosphere'},
      {t:'The Second Law stops working in vacuum'}
    ],
    why:'Thermos flasks use vacuum to TRAP heat. In space, every watt of waste heat has to leave as infrared light (P ∝ A T⁴).'},
  sol:()=>[
    'Step 1: Core produces thermal power.',
    'Step 2: Second Law forces a large fraction of that heat to be dumped as waste heat.',
    'Step 3: Vacuum blocks conduction and convection, leaving only Stefan–Boltzmann radiation (P ∝ A T⁴).',
    'Step 4: Radiator size and max temperature therefore set the true power limit of the entire suit.'
  ],
  insight:'In space, power isn’t limited by fuel — it’s limited by how fast your radiators can glow away the Second Law’s waste heat.',
  wrong:'Trace the energy flow: Core heat → Carnot waste heat → vacuum allows radiation only → radiator area & T⁴ cap total power.',
  hint:'Think about how a thermos flask keeps coffee hot: vacuum blocks conduction and convection!',
  snark:'Fans in vacuum are great for burning battery and moving zero air.',
  review:['carnot','stefan','firstlaw','secondlaw']}
);

window.PW_VERA_DATA={ch:9,part:'The Whole Machine',items,
 homeLine:'An all-up test means every system flies together for the first time. No partial credit for parts that worked alone. Units on every answer. Good pilots follow checklists. Pick a planet.',
 certLine:'All-up test passed. Every system, one flight. I’m writing it down so nobody can argue later.',
 topLine:'Jupiter clear. There isn’t a heavier planet. There’s only up. Go.'};
})();

/* SINGLE SOURCE OF TRUTH for the Core chapters / suit parts (names and zones per SUIT-PLAN.md).
   To unlock a chapter: set status:'open' and make sure chapters/chN/index.html exists.
   Lessons inside an open chapter are always open selection (any order). */
window.PW_CHAPTERS=[
 {n:1,roman:'I',  part:'Sensor Suite',          people:'Pythagoras · Archimedes · Ptolemy', status:'open',  icon:'sound', zone:'head', subs:4},
 {n:2,roman:'II', part:'Targeting & Trajectory',people:'Kepler · Stevinus · Galileo',        status:'open',  icon:'target',zone:'armL', subs:4},
 {n:3,roman:'III',part:'Thrust & Flight',       people:'Newton · Pascal · Huygens · Young',  status:'open',  icon:'rocket',zone:'boots', subs:6},
 {n:4,roman:'IV', part:'Heat Management',       people:'Rumford · Joule · Carnot · Maxwell',  status:'open',  icon:'heat',  zone:'back',  subs:5},
 {n:5,roman:'V',  part:'Power, Coils & Radio', people:'Franklin · Volta · Ohm · Faraday · Maxwell', status:'open',  icon:'coil',  zone:'armR', subs:5},
 {n:6,roman:'VI', part:'Clocks & Navigation',   people:'Michelson · Einstein · Minkowski', status:'open',  icon:'clock', zone:'wrist', subs:5},
 {n:7,roman:'VII',part:'Imaging Suite · Quantum Chips',people:'Thomson · Rutherford · Planck · Bohr · Heisenberg',status:'open',icon:'atom',zone:'helmet',subs:6},
 {n:8,roman:'VIII',part:'Core',people:'Becquerel · Curie · Rutherford · Gamow · Fermi',status:'open',icon:'core',zone:'spine',subs:7}
];
/* v27: Chapter IX is the integration chapter (no new suit part): its own hub tile under the blueprints. */
window.PW_CH9={n:9,roman:'IX',part:'Integration: The Whole Machine',people:'All ten systems · one flight · one ALL-UP TEST',img:'assets/art/ch9/ch9-intro-card.jpg'};
/* v33: the two interstitial chapters. Kept OUT of PW_CHAPTERS on purpose (admin and other pages index PW_CHAPTERS[n-1] by Roman number);
   internal IDs 10 and 11 (folders chapters/ch10, chapters/ch11). The hub and every cross-app list show chapters in curriculum order PW_ORDER. */
window.PW_CHAPTERS_X=[
 {n:10,roman:'3.5',part:'Gyros & Suspension',title:'Applied Newton',people:'Descartes · Leibniz · du Châtelet · Hooke · Euler',status:'open',icon:'gyro',zone:'waist',subs:4},
 {n:11,roman:'5.5',part:'Comms & Optics',title:'Wires, Waves & Lenses',people:'Musschenbroek · Kirchhoff · Doppler · Chladni · Helmholtz',status:'open',icon:'lens',zone:'legs',subs:5}
];
/* curriculum order: I, II, III, 3.5, IV, V, 5.5, VI, VII, VIII (IX is its own full-width tile after these) */
window.PW_ORDER=[1,2,3,10,4,5,11,6,7,8];
window.PW_CH=function(n){return n===9?window.PW_CH9:(window.PW_CHAPTERS.concat(window.PW_CHAPTERS_X).find(c=>c.n===n)||null)};
window.PW_CH_ALL=function(){return window.PW_ORDER.map(window.PW_CH)};
/* curriculum position of a chapter ID (for sorting lists that are stored by ID) */
window.PW_CHPOS=function(n){const i=[1,2,3,10,4,5,11,6,7,8,9].indexOf(+n);return i<0?99:i};
/* v33: new suit modules from 3.5 and 5.5, each with its own callout on the hub schematic and its own unlock file.
   They sit beside the older parts (III.3 back-pack gyro, V.1 grounding strips, VII helmet optics) and never replace them. */
window.PW_MODULES=[
 {id:'rwheel',ch:10,sub:4,name:'Reaction Wheel Mk I',where:'Waist band',file:'3.5.4',note:'turns the suit in mid-air'},
 {id:'pbank', ch:11,sub:1,name:'Pulse Bank Mk I',   where:'Legs',      file:'5.5.1',note:'burst power for the jets'},
 {id:'zvisor',ch:11,sub:4,name:'Zoom Visor Mk II',  where:'Helmet',    file:'5.5.4',note:'focusing optics upgrade'}
];
/* v34: Suit Boosters — 3-file Experimental Bay (physics topics & frontiers beyond serious high school). */
window.PW_BOOSTERS=[
 {id:'b1',code:'B1',title:'Holes in Nothing',who:'Dirac · Anderson · Segrè',hook:'Antimatter, cloud-chamber tracks, pair production & Track Camera Mk I.',href:'boosters/b1/index.html',img:'assets/art/ch7/p55.jpg',part:'Track Camera Mk I'},
 {id:'b2',code:'B2',title:'The Looking-Glass Zoo',who:'Yukawa · Lee & Yang · Wu · Eddington',hook:'Mesons, parity violation, 137, the particle zoo & two Booster Referee rulings.',href:'boosters/b2/index.html',img:'assets/art/ch8/p48.jpg',part:'Particle Counter · Mirror Test'},
 {id:'b3',code:'B3',title:'The Unfinished Blueprints',who:'Quantum Gravity · Dark Matter · Arrow of Time · Cold Fusion',hook:'Four open frontiers, Geo’s lamp-ribbon sign-off & Avi’s UNDECRYPTED card.',href:'boosters/b3/index.html',img:'assets/art/ch9/avram-closer.jpg',part:'UNDECRYPTED Card'}
];

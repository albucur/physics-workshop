/* SINGLE SOURCE OF TRUTH for the 8 chapters / suit parts (names and zones per SUIT-PLAN.md).
   To unlock a chapter: set status:'open' and make sure chapters/chN/index.html exists.
   Lessons inside an open chapter are always open selection (any order). */
window.PW_CHAPTERS=[
 {n:1,roman:'I',  part:'Sensor Suite',          people:'Pythagoras · Archimedes · Ptolemy', status:'open',  icon:'sound', zone:'head', subs:4},
 {n:2,roman:'II', part:'Targeting & Trajectory',people:'Kepler · Stevinus · Galileo',        status:'open',  icon:'target',zone:'armL', subs:4},
 {n:3,roman:'III',part:'Thrust & Flight',       people:'Newton · Pascal · Huygens · Young',  status:'open',  icon:'rocket',zone:'boots', subs:6},
 {n:4,roman:'IV', part:'Heat Management',       people:'Rumford · Joule · Carnot · Maxwell',  status:'open',  icon:'heat',  zone:'back',  subs:5},
 {n:5,roman:'V',  part:'Power, Coils & Radio', people:'Franklin · Volta · Ohm · Faraday · Maxwell', status:'open',  icon:'coil',  zone:'armR', subs:5},
 {n:6,roman:'VI', part:'Clocks & Navigation',   people:'Michelson · Einstein · Minkowski', status:'open',  icon:'clock', zone:'wrist', subs:5},
 {n:7,roman:'VII',part:'Imaging Suite · Quantum Chips',people:'Thomson · Rutherford · Planck · Bohr · Heisenberg · Dirac',status:'open',icon:'atom',zone:'helmet',subs:7},
 {n:8,roman:'VIII',part:'Core',people:'Becquerel · Curie · Rutherford · Gamow · Fermi · Yukawa',status:'open',icon:'core',zone:'spine',subs:7}
];
/* v27: Chapter IX is the integration chapter (no new suit part): its own hub tile under the eight blueprints. */
window.PW_CH9={n:9,roman:'IX',part:'Integration: The Whole Machine',people:'All eight systems · one flight · one ALL-UP TEST',img:'assets/art/ch9/ch9-intro-card.jpg'};

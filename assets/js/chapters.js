/* SINGLE SOURCE OF TRUTH for the 8 chapters / suit parts.
   To unlock a chapter: set status:'open' and make sure chapters/chN/index.html exists. */
window.PW_CHAPTERS=[
 {n:1,roman:'I',  part:'Acoustic Sensors',      people:'Pythagoras · Aristotle · Archimedes', status:'open',  icon:'sound', zone:'head'},
 {n:2,roman:'II', part:'Targeting & Trajectory',people:'Galileo · Kepler',                    status:'locked',icon:'target',zone:'armL'},
 {n:3,roman:'III',part:'Thrust & Flight',       people:'Newton · Huygens',                    status:'locked',icon:'rocket',zone:'boots'},
 {n:4,roman:'IV', part:'Heat Management',       people:'Rumford · Joule · Kelvin · Boltzmann',status:'locked',icon:'heat',  zone:'waist'},
 {n:5,roman:'V',  part:'Repulsors',             people:'Faraday · Maxwell',                   status:'locked',icon:'repulsor',zone:'armR'},
 {n:6,roman:'VI', part:'Clocks & Navigation',   people:'Einstein',                            status:'locked',icon:'clock', zone:'wrist'},
 {n:7,roman:'VII',part:'Quantum Chips',         people:'Planck · Bohr · Heisenberg',          status:'locked',icon:'chip',  zone:'spine'},
 {n:8,roman:'VIII',part:'Chest Reactor',        people:'Rutherford · Fermi',                  status:'locked',icon:'atom',  zone:'chest'}
];

/* VIII.7 Core Finale Toy: Full-Suit Diagnostics (10 Core systems + Rossi muon clock + unified conservation sign-off). Hook PW_DIAG87. */
(function(){
 CH8.quiz('diag-root',{hook:'PW_DIAG87',missions:[
  {n:'10-System Bus',t:'Confirm the four newest links on the ten-system Core bus before final sign-off.',f:[
   {l:'Reaction Wheel Mk I (Ch 3.5)',opts:['—','Attitude & spin control','Nuclear fuel','Radio antenna'],ans:'Attitude & spin control'},
   {l:'Pulse Bank Mk I (Ch 5.5)',opts:['—','Burst capacitor power','Thermal shield','Gravity lens'],ans:'Burst capacitor power'},
   {l:'Zoom Visor Mk II (Ch 5.5)',opts:['—','Focusing optics','Exhaust nozzle','Gyroscope'],ans:'Focusing optics'},
   {l:'Star Core (Ch VIII)',opts:['—','Nuclear binding & fusion','Sound pitch','Friction brake'],ans:'Nuclear binding & fusion'}
  ],ok:'All ten Core systems reporting green on the main bus.',v:'Check which chapter built each module: 3.5 (spin), 5.5 (capacitors & lenses), VIII (nucleus).'},
  {n:'Rossi Muon Clock',t:'Cosmic-ray muons live 2.2 µs at rest. Travelling at 0.994 c (γ ≈ 9.1), how long do they live in the ground frame?',f:[
   {l:'Ground-frame lifetime',u:'µs',a:()=>20.0,tol:0.6}
  ],ok:'2.2 × 9.1 ≈ 20.0 µs — moving clocks run slow, so muons reach sea level. Chapter VI and Chapter VIII agree.',v:'Multiply rest lifetime (2.2 µs) by the Lorentz factor γ (9.1).'},
  {n:'Final Sign-Off',t:'Which three conservation laws held unbroken across all ten Core chapters, from Archimedes’ lever to the nuclear core?',f:[
   {l:'Unbroken laws',opts:['—','Energy, momentum, and charge','Mass alone, ether, and caloric','Aristotle’s impetus, circular orbits, and flat time'],ans:'Energy, momentum, and charge'}
  ],ok:'Conservation of energy, momentum, and charge held from Chapter I through Chapter VIII. Diagnostics complete.',v:'Every single chapter tested those same three books.'}
 ],
 win:{msg:'FULL-SUIT DIAGNOSTICS: 10 OF 10 CORE SYSTEMS GREEN. SUIT COMPLETE.',vera:'Done. Ten systems, one pilot. Ready for the all-up flight. <a class="btn primary" href="../../ch9/index.html" style="text-decoration:none">SUIT COMPLETE → CHAPTER IX ▶</a>'}});
})();

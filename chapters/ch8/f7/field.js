/* VIII.7 Field Test: Core Integration Check. Hook PW_FT87. */
(function(){
 CH8.quiz('ft-root',{hook:'PW_FT87',missions:[
  {n:'Spin Budget (3.5)',t:'In mid-air with zero external torque, Avi spins the waist Reaction Wheel clockwise. Which way does the suit body turn?',f:[{l:'Suit turns',opts:['—','Counter-clockwise','Clockwise','Does not turn'],ans:'Counter-clockwise'}],ok:'Angular momentum stays conserved: wheel clockwise, suit counter-clockwise.',v:'Total angular momentum starts at zero.'},
  {n:'Doppler Telemetry (5.5)',t:'As the suit accelerates away from the hangar radar, how does the suit’s radio carrier frequency shift at the ground dish?',f:[{l:'Received frequency',opts:['—','Lower (red-shifted)','Higher (blue-shifted)','Unchanged'],ans:'Lower (red-shifted)'}],ok:'Moving away stretches the waves — lower frequency (red-shift).',v:'Think of an ambulance driving away.'},
  {n:'Core Mass Defect (VIII)',t:'Four protons fuse into one helium-4 nucleus with a tiny missing mass Δm. Where does that missing mass go?',f:[{l:'Missing mass becomes',opts:['—','Released energy (E = Δmc²)','Destroyed forever','Extra electric charge'],ans:'Released energy (E = Δmc²)'}],ok:'E = Δmc² powers the Sun and the suit’s Spine Core.',v:'Einstein’s Chapter VI formula runs the Chapter VIII Core.'}
 ],
 win:{msg:'Core Integration Check passed.',vera:'Clean across 3.5, 5.5, VI, and VIII. You’re cleared for Chapter IX.'}},true);
})();

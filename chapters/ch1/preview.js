/* "Coming next" pages for I.2 to I.4. Content = teaser cards in our own words (from docs/source-notes/ch1-gamow-notes.md).
   When a sub-file is built for real, create chapters/ch1/fN/ (copy f1/), point picker href in index.html to it, and delete its entry here. */
(function(){
 const D={
 2:{t:'The Old Rulebook & the Lever',s:'I.2 · ARISTOTLE · ARCHIMEDES',v:'Next file: the most confident wrong person in history, then the man who said he could move the world. Come back soon. Try the lever, it\u2019s already built.',cards:[
  ['ARISTOTLE · the big thinker with a few bugs','Born 384 B.C., a doctor\u2019s son from Stagira, in Plato\u2019s school at 17, tutor to Alexander, then his own school (the Lyceum). He named physics (from the Greek for \u201Cnature\u201D) but wasn\u2019t a mathematician, and his ideas about motion held science back for about 2,000 years, until Galileo threw them off.'],
  ['ARCHIMEDES · the lever','Weights balance when their distances from the pivot are in inverse proportion to their weights. The boast: give me another world to stand on and I\u2019ll move this one. Then he hauled a loaded ship with compound pulleys while sitting down. Play with the lever below.'],
  ['COMING IN I.2','Sand Reckoner (counting the grains that fill the Earth), work = force \u00D7 distance (the piano-up-three-floors idea), pulleys that split the force, and a pulley rig toy.']],lever:true},
 3:{t:'Eureka! & the War Machines',s:'I.3 · ARCHIMEDES',v:'Next file: a bathtub, a fraud, and a siege where the Romans panicked at the sight of a rope.',cards:[
  ['THE CROWN','The king suspected his goldsmith of swapping silver for gold. In the bath, Archimedes saw the water overflow and had the idea: dunk equal-weight lumps of gold and silver in a full vessel and compare the spill. The crown spilled between them, so it was a fake. Rule: a body loses the weight of the water it pushes aside.'],
  ['THE SIEGE OF SYRACUSE','Stone-throwers, claws that lifted ships by the bow and dropped them, and giant stones. The Roman commander complained about fighting a mathematician who treated his ships like cups. In 212 B.C. the city fell and Archimedes was killed by a soldier while drawing in the sand. Cicero later found his overgrown tomb by its sphere-in-cylinder marker.'],
  ['COMING IN I.3','The Crown Test toy: drop gold, silver and the crown into a full tank and read the overflow.']]},
 4:{t:'Alexandria Mirror Lab',s:'I.4 · EUCLID · HIPPARCHUS · HERON · PTOLEMY',v:'Final file of chapter I: steam engines, trick mirrors, and a mistake that took 1,400 years to fix.',cards:[
  ['ALEXANDRIA','Founded in 332 B.C., a boom city with a university and a giant library. Euclid worked there, and so did young Archimedes. Hipparchus catalogued about 1,080 stars and found the slow 26,000-year wobble of the Earth\u2019s axis.'],
  ['HERON, GADGET ENGINEER','Pulleys, gears, a siphon, and a steam-jet sphere that spins like a lawn sprinkler, an ancestor of jet engines. Also trick mirrors: corner mirrors that show you un-flipped, so you can see your own back.'],
  ['PTOLEMY AND THE 1,400-YEAR TYPO','He measured how light bends going into water and wrote down a table of angles. He even had a sine table, but never compared the two, so he missed the law of refraction for 14 centuries. The chapter ends with the library\u2019s decline and the murder of Hypatia in A.D. 415.'],
  ['COMING IN I.4','Refraction rig toy: use Ptolemy\u2019s numbers and find the law he missed.']]}
 };
 const f=+(new URLSearchParams(location.search).get('f'))||3; if(f===2){location.replace('f2/index.html');} const d=D[f]||D[3];
 document.getElementById('hs').textContent=d.s;document.getElementById('ht').textContent=d.t;
 document.getElementById('vq').innerHTML='<b>VERA</b> '+d.v;
 const c=document.getElementById('cards');
 if(d.lever)c.innerHTML='';
 d.cards.forEach((x,i)=>{
  const e=document.createElement('div');e.className='card';e.innerHTML='<h3>'+x[0]+'</h3><p style="margin:0">'+x[1]+'</p>'+(d.lever&&i===1?'<div id="lever-root" style="margin-top:10px"></div>':'');c.appendChild(e)});
 if(d.lever){const s=document.createElement('script');s.src='lever.js';document.body.appendChild(s)}
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../sw.js').catch(()=>{});
})();

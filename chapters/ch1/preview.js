/* Legacy "coming next" page: I.2, I.3 and I.4 now redirect to their real files. Content = teaser cards in our own words (from docs/source-notes/ch1-gamow-notes.md).
   When a sub-file is built for real, create chapters/ch1/fN/ (copy f1/), point picker href in index.html to it, and delete its entry here. */
(function(){
 const D={
 4:{t:'Alexandria Mirror Lab',s:'I.4 · EUCLID · HIPPARCHUS · HERON · PTOLEMY',v:'Final file of chapter I: steam engines, trick mirrors, and a mistake that took 1,400 years to fix.',cards:[
  ['ALEXANDRIA','Founded in 332 B.C., a boom city with a university and a giant library. Euclid worked there, and so did young Archimedes. Hipparchus catalogued about 1,080 stars and found the slow 26,000-year wobble of the Earth\u2019s axis.'],
  ['HERON, GADGET ENGINEER','Pulleys, gears, a siphon, and a steam-jet sphere that spins like a lawn sprinkler, an ancestor of jet engines. Also trick mirrors: corner mirrors that show you un-flipped, so you can see your own back.'],
  ['PTOLEMY AND THE 1,400-YEAR TYPO','He measured how light bends going into water and wrote down a table of angles. He even had a sine table, but never compared the two, so he missed the law of refraction for 14 centuries. The chapter ends with the library\u2019s decline and the murder of Hypatia in A.D. 415.'],
  ['COMING IN I.4','Refraction rig toy: use Ptolemy\u2019s numbers and find the law he missed.']]}
 };
 const f=+(new URLSearchParams(location.search).get('f'))||4; if(f>=2&&f<=4){location.replace('f'+f+'/index.html');return;} const d=D[f]||D[4];
 document.getElementById('hs').textContent=d.s;document.getElementById('ht').textContent=d.t;
 document.getElementById('vq').innerHTML='<b>VERA</b> '+d.v;
 const c=document.getElementById('cards');
 d.cards.forEach((x,i)=>{
  const e=document.createElement('div');e.className='card';e.innerHTML='<h3>'+x[0]+'</h3><p style="margin:0">'+x[1]+'</p>';c.appendChild(e)});
 if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('../../sw.js').catch(()=>{});
})();

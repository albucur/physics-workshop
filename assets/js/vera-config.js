/* VERA ASKS: the ONE place to tune the checkride. Owner (2026-12-11): "no idea if Earth is too difficult, need to test it on the guinea pig".
   Change numbers here only; the engine (vera-asks.js) and every chapter's data file read this object.
   tiers[].draw  = questions per run (drawn at random from that tier's pool)
   tiers[].pass  = credit needed to LIFT OFF (credit per question: 1 = clean, 0.5 = partly right or after a hint, 0 = wrong)
   tiers[].unlock = 'chapter' (all lessons of the chapter done) | '<tierKey>' (that tier cleared) | 'perfect:<tierKey>' (a perfect run of it)
   tiers[].certifies = clearing this tier stamps the chapter's suit part FLIGHT CERTIFIED on the hub. */
window.PW_VERA_CONFIG={
 tiers:[
  {key:'moon',   name:'Moon',   g:0.17, draw:5, pass:4,   unlock:'chapter'},
  {key:'mars',   name:'Mars',   g:0.38, draw:4, pass:3,   unlock:'moon'},
  {key:'earth',  name:'Earth',  g:1.00, draw:3, pass:2,   unlock:'mars', certifies:true},
  {key:'jupiter',name:'Jupiter',g:2.53, draw:3, pass:2,   unlock:'perfect:earth', hidden:true}
 ],
 gEarth:9.81,          /* m/s2: every question computes planet gravity as tier g x this */
 fuelStart:100,        /* fuel at the start of a run */
 hintCost:25,          /* fuel per hint (one hint per question) */
 hintCredit:0.5,       /* the most a question can earn once its hint was used */
 partCredit:0.5,       /* credit when the main part is right but a follow-up part is wrong */
 toolsExtra:1,         /* PICK YOUR TOOLS: extra (unneeded) cards allowed on top of the right ones */
 tolDefault:0.03,      /* numeric tolerance (fraction) when a question doesn't set its own */
 flash:true,           /* white flash on turbulence (owner: flashes are fine) */
 stem:'Good pilots follow checklists: units on every answer (a number without units is not an answer), show your work on scratch paper, go step by step, and check your answer before you lock it in.',
 checklist:['Units on every answer. A number without units is not an answer.','Show your work on scratch paper.','Go step by step.','Check your answer before you lock it in.'], /* briefing checklist (owner t18u) */
 distract:'Your SOURCE CODE deck holds every law you have decoded, later chapters included, and most of them have nothing to do with the question. Pick only the cards the job needs: one spare is forgiven, a toolbox dumped on the floor is not.' 
};

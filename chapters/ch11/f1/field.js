/* 5.5.1 Field Test "Pulse Supply" (script pack 1.4; BUDGET BUILD). Burst ≥ 0.50 J; supply 5.0 mA; recharge t = CV/I ≤ 4.0 s; insulation ≤ 300 V.
   E = ½CV². Stars: energy met · recharge ≤ 4.0 s and V ≤ 300 V · both with ≥ 10% energy margin. No multiple choice: two sliders and one button. Hook: window.PW_FT111. */
(function(){
 const L=CH11,{el,btn,ft,stars,tele,bench,fx,C,bg,txt,dial}=L,root=document.getElementById('ft-root');if(!root)return;
 const I=0.005,EMIN=0.50,TMAX=4.0,VMAX=300;const st={C:100,V:100,best:0,runs:[]};
 const say=el('div',{class:'vsay'});root.appendChild(say);const S=t=>{say.innerHTML='<b>VERA</b>'+t};S('A bigger bank holds more charge for each volt, so at the same voltage it takes longer to fill.');
 const B=bench(root);const [cv,ctx]=L.canvas(B.L,560,300);cv.setAttribute('aria-label','Energy bar, recharge trace and voltage gauge');
 const ctl=el('div',{class:'ctl'});B.L.appendChild(ctl);
 const cs=L.fine(ctl,'BANK CAPACITANCE',10,600,10,st.C,v=>v+' µF',v=>{st.C=v;draw()});
 const vs=L.fine(ctl,'CHARGING VOLTAGE',20,400,10,st.V,v=>v+' V',v=>{st.V=v;draw()});
 const row=el('div',{class:'row'});ctl.appendChild(row);btn(row,'CHARGE & FIRE','primary',()=>fire());
 const T=tele(B.R,[['E','BURST ENERGY'],['t','RECHARGE'],['V','VOLTAGE'],['Q','CHARGE']]);
 const out=el('div',{class:'out'});B.R.appendChild(out);const logb=el('div',{class:'log'});B.R.appendChild(logb);const sc=el('div',{class:'ftscore'});root.appendChild(sc);
 function calc(c,v){const Cf=c*1e-6;return {E:0.5*Cf*v*v,t:Cf*v/I,Q:Cf*v}}
 function draw(){const r=calc(st.C,st.V);bg(ctx,560,300);
  /* energy bar */const bx=30,by=40,bh=200,emax=3;ctx.strokeStyle=C.line;ctx.strokeRect(bx+.5,by+.5,50,bh);const eh=Math.min(1,r.E/emax)*bh;ctx.fillStyle=r.E>=EMIN?C.ok:C.amber;ctx.globalAlpha=.85;ctx.fillRect(bx+2,by+bh-eh,47,eh);ctx.globalAlpha=1;
  const ly=by+bh-EMIN/emax*bh;ctx.strokeStyle=C.bad;ctx.beginPath();ctx.moveTo(bx-6,ly);ctx.lineTo(bx+58,ly);ctx.stroke();txt(ctx,'0.50 J',bx+62,ly+4,C.bad,'left','600 11px ui-monospace,Menlo,monospace');txt(ctx,'ENERGY',bx+25,by+bh+20,C.dim,'center','700 11px ui-monospace,Menlo,monospace');txt(ctx,fx(r.E,2)+' J',bx+25,by-10,C.ink,'center');
  /* recharge trace */const x0=170,y0=40,w=200,h=200,tm=8;ctx.strokeStyle=C.line;ctx.strokeRect(x0+.5,y0+.5,w,h);const tx=x0+TMAX/tm*w;ctx.strokeStyle=C.bad;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(tx,y0);ctx.lineTo(tx,y0+h);ctx.stroke();ctx.setLineDash([]);txt(ctx,'4.0 s',tx+4,y0+14,C.bad,'left','600 11px ui-monospace,Menlo,monospace');
  ctx.strokeStyle=C.cyan;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0,y0+h);const tt=Math.min(r.t,tm);ctx.lineTo(x0+tt/tm*w,y0+h-Math.min(1,st.V/VMAX*0.75)*h*(r.t<=tm?1:tm/r.t));if(r.t<=tm)ctx.lineTo(x0+w,y0+h-Math.min(1,st.V/VMAX*0.75)*h);ctx.stroke();ctx.lineWidth=1;
  txt(ctx,'RECHARGE · '+fx(r.t,2)+' s',x0+w/2,y0+h+20,C.dim,'center','700 11px ui-monospace,Menlo,monospace');
  dial(ctx,470,140,70,st.V,400,'VOLTAGE',st.V+' V',VMAX)}
 function fire(){const r=calc(st.C,st.V);st.runs.push({C:st.C,V:st.V,r});const eOK=r.E>=EMIN,tOK=r.t<=TMAX+1e-9,vOK=st.V<=VMAX;
  T.set('E',fx(r.E,2)+' J',eOK?'ok':'bad');T.set('t',fx(r.t,2)+' s',tOK?'ok':'bad');T.set('V',st.V+' V',vOK?'ok':'bad');T.set('Q',fx(r.Q*1000,1)+' mC');
  let s=0;if(eOK)s=1;if(eOK&&tOK&&vOK)s=2;if(s===2&&r.E>=EMIN*1.1)s=3;
  if(!vOK)S(st.V+' V: past the 300 V insulation limit.');else if(!tOK)S('Ready in '+fx(r.t,1)+' s. The radio needed 4.');else if(!eOK)S('Only '+fx(r.E,2)+' J. The burst needs 0.50 J. Energy grows with the square of the voltage.');else if(s===3)S('Burst delivered, recharged in time. Bucket approved.');else S('Passed, but with almost no margin. One cold morning and the radio stutters.');
  out.innerHTML=s>=2?'<span class="ok">'+fx(r.E,2)+' J burst, ready again in '+fx(r.t,2)+' s.</span>':'<span class="bad">Not flight-ready yet.</span>';
  logb.innerHTML=st.runs.map((q,i)=>'<div>#'+(i+1)+' · '+q.C+' µF · '+q.V+' V · '+fx(q.r.E,2)+' J · '+fx(q.r.t,2)+' s</div>').join('');
  if(s>st.best){st.best=s;ft(s)}sc.textContent='Field score: '+stars(st.best);return {E:r.E,t:r.t,stars:s}}
 draw();sc.textContent='Field score: '+stars(0);
 window.PW_FT111={setC(c){cs.set(c);return st.C},setV(v){vs.set(v);return st.V},fire,calc,stars:()=>st.best};
})();

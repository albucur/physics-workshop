/* Save / restore: PWS1.<base64url JSON>.<CRC-32 first 6 hex>. Payload {"p":<pw.v1>,"t":<unix seconds>,"v":1}.
   Spec: content-scripts/INTRO-AND-SAVE.md section 2 (owner: include a timestamp; hub only). */
window.PW_SAVE=(function(){
 const ROMAN=['','I','II','III','IV','V','VI','VII','VIII','IX','3.5','5.5'];
 let T=null;function crcTable(){T=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}}
 function crc32(str){if(!T)crcTable();const b=new TextEncoder().encode(str);let c=0xFFFFFFFF;for(const x of b)c=T[(c^x)&255]^(c>>>8);return ((c^0xFFFFFFFF)>>>0).toString(16).padStart(8,'0').slice(0,6)}
 function canon(v){if(Array.isArray(v))return v.map(canon);if(v&&typeof v==='object'){const o={};Object.keys(v).sort((a,b)=>{const na=/^\d+$/.test(a),nb=/^\d+$/.test(b);if(na&&nb)return a-b;return a<b?-1:a>b?1:0}).forEach(k=>o[k]=canon(v[k]));return o}return v}
 function b64e(str){const by=new TextEncoder().encode(str);let s='';by.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
 function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const bin=atob(s);const by=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)by[i]=bin.charCodeAt(i);return new TextDecoder().decode(by)}
 function encode(p,t){p=p||PW_STORE.raw();t=t==null?Math.floor(Date.now()/1000):t;const body='PWS1.'+b64e(JSON.stringify(canon({v:1,t:t,p:p})));return body+'.'+crc32(body)}
 function clean(v,depth){if(typeof v==='boolean')return v;if(typeof v==='number')return isFinite(v)?v:undefined;
   if(v&&typeof v==='object'&&!Array.isArray(v)&&depth<6){const o={};for(const k in v){const c=clean(v[k],depth+1);if(c!==undefined)o[k]=c}return o}return undefined}
 function cleanP(p){
  const out={};
  if(p&&p.ch&&typeof p.ch==='object'){out.ch={};for(const k in p.ch){if(/^([1-9]|1[01])$/.test(k)){const c=clean(p.ch[k],1);if(c)out.ch[k]=c}}}
  if(p&&p.boosters&&typeof p.boosters==='object'){out.boosters={};for(const k of ['b1','b2','b3']){if(p.boosters[k]){const c=clean(p.boosters[k],1);if(c)out.boosters[k]=c}}}
  if(p&&p.game&&typeof p.game==='object'){const c=clean(p.game,1);if(c)out.game=c}
  if(p&&typeof p.v34Core87==='boolean')out.v34Core87=p.v34Core87;
  return out;
 }
 function decode(text){
  if(!text||!String(text).trim())return {ok:false,err:'empty'};
  let s=String(text).normalize('NFKC').replace(/[\s\u00a0\u200b-\u200d\u2060\ufeff]+/g,'').replace(/[\u2010-\u2015\u2212]/g,'-');
  const m=s.match(/PWS(\d+)\.([A-Za-z0-9\-_+/]+=*)\.([0-9a-fA-F]{6})/i);
  if(!m)return {ok:false,err:'format'};
  if(+m[1]>1)return {ok:false,err:'version'};
  const pay=m[2].replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  if(crc32('PWS1.'+pay)!==m[3].toLowerCase()){return {ok:false,err:'checksum'}}
  let j;try{j=JSON.parse(b64d(pay))}catch(e){return {ok:false,err:'format'}}
  if(!j||typeof j!=='object'||!j.p||typeof j.p!=='object')return {ok:false,err:'format'};
  if((j.v|0)>1)return {ok:false,err:'version'};
  const p=cleanP(j.p);return {ok:true,p:p,t:typeof j.t==='number'?j.t:null,files:files(p)};
 }
 function merge(a,b){if(typeof b==='boolean')return !!a||b;if(typeof b==='number')return typeof a==='number'?Math.max(a,b):b;
  if(b&&typeof b==='object'){const o=Object.assign({},(a&&typeof a==='object')?a:{});for(const k in b)o[k]=merge(o[k],b[k]);return o}return a===undefined?b:a}
 function files(p){const L=[];const ch=(p&&p.ch)||{};Object.keys(ch).sort((a,b)=>a-b).forEach(n=>{const c=ch[n]||{};if(+n===1&&c.built)L.push('I.1');const s=c.subs||{};Object.keys(s).sort((a,b)=>a-b).forEach(k=>{if(s[k])L.push(ROMAN[n]+'.'+k)})});const bs=(p&&p.boosters)||{};['b1','b2','b3'].forEach((k,i)=>{if(bs[k]&&bs[k].done)L.push('B'+(i+1))});return L}
 function diff(before,after){const b=files(before);return files(after).filter(x=>b.indexOf(x)<0)}
 function partsOnline(p){let k=0;const save=PW_STORE.raw();PW_STORE.write(p);k=PW_STORE.partsOnline();PW_STORE.write(save);return k}
 return {encode,decode,merge,diff,files,crc32,canon,partsOnline,b64e,b64d};
})();

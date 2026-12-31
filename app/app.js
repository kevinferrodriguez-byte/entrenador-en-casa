{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const WD=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],WL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const VN={'-1':'fa','1':'di'},mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');

let TM=TEMAS.verde;
function tema(p){TM=temaDe(p);const r=document.documentElement.style;for(const[k,v]of Object.entries({g:'g',gd:'gd',gt:'gt',m:'m',mp:'p',ms:'s',ln:'ln',bg:'bg',pan:'pan',pan2:'pan2',mut:'mut'}))r.setProperty('--'+k,TM[v]);$('tc').content=TM.bg;if(B3.ok)B3.tema(TM,p?.sexo==='m')}
/* ---------- Dibujos ---------- */
function mid(a,b,l,sg){const x=b[0]-a[0],y=b[1]-a[1],d=Math.max(1,Math.hypot(x,y)),h=Math.sqrt(Math.max(0,l*l-d*d/4));return[(a[0]+b[0])/2+sg*h*y/d,(a[1]+b[1])/2-sg*h*x/d]}
const mir=p=>[200-p[0],p[1]];
function wt(w,[x,y]){
  const D=TM.m,K='#0a0c0a';
  if(w==='o')return`<circle cx="${x}" cy="${y}" r="13" fill="${K}"/><circle cx="${x}" cy="${y}" r="5" fill="${D}"/>`;
  if(w==='k')return`<path d="M${x-7} ${y+7}V${y-1}a7 6 0 0 1 14 0V${y+7}" fill="none" stroke="${D}" stroke-width="4"/><rect x="${x-13}" y="${y+6}" width="26" height="17" rx="4" fill="${K}"/>`;
  const r=w==='v'?` transform="rotate(90 ${x} ${y})"`:'';
  return`<g${r}><path d="M${x-17} ${y}h34" stroke="${D}" stroke-width="5"/><rect x="${x-15}" y="${y-10}" width="7" height="20" rx="2" fill="${K}"/><rect x="${x+8}" y="${y-10}" width="7" height="20" rx="2" fill="${K}"/></g>`;
}
function man(e,P){
  const c='#39443a',c2='#8d9a8c',ln=(p,q,r,col,w)=>`<path d="M${p}L${q}L${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let s='<path d="M4 171H196" stroke="#a9b5a7" stroke-width="3"/>';
  if(e.ch!=null){const x=e.ch;s+=`<path d="M${x} 128h40M${x+3} 128v42M${x+37} 128v42M${e.flip?x+37:x+3} 128V84" stroke="#b08d57" stroke-width="5" fill="none" stroke-linecap="round"/>`}
  const eb=P.eb||-1,kb=P.kb||1;
  if(P.v){
    const sh=[P.s[0]+17,P.s[1]+3],hp=[P.h[0]+7,P.h[1]],k=mid(hp,P.f,e.id==='sumo'?36:Math.hypot(hp[0]-P.f[0],hp[1]-P.f[1])/2+.6,1),el=mid(sh,P.m,27,eb);
    for(const f of[x=>x,mir]){s+=ln(f(hp),f(k),f(P.f),c,13)+`<path d="M${f(P.f)}L${f([P.f[0]+8,P.f[1]+3])}" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`}
    s+=`<path d="M${sh}L${mir(sh)}L${mir(hp)}L${hp}Z" fill="${TM.m}" stroke="${TM.m}" stroke-width="11" stroke-linejoin="round"/><circle cx="${P.s[0]}" cy="${P.s[1]-20}" r="12" fill="${c}"/>`;
    if(e.w==='b')s+=`<path d="M22 ${P.m[1]}H178" stroke="#0a0c0a" stroke-width="5"/><path d="M26 ${P.m[1]-15}v30M174 ${P.m[1]-15}v30" stroke="#0a0c0a" stroke-width="10" stroke-linecap="round"/>`;
    for(const f of[x=>x,mir])s+=ln(f(sh),f(el),f(P.m),c,10)+(e.w==='h'?wt('h',f(P.m)):'');
    if(e.w==='k')s+=wt('k',[100,P.m[1]]);return s;
  }
  const leg=(f,col)=>{const fl=Math.abs(P.h[1]-P.s[1])<24&&P.h[1]>112;return ln(P.h,mid(P.h,f,35.4,kb),f,col,13)+(fl?'':`<path d="M${f}L${[f[0]+11,e.id==='pantorrilla'?168:Math.min(168,f[1]+4)]}" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`)};
  const arm=(m,col)=>ln(P.s,mid(P.s,m,26,eb),m,col,10);
  if(P.f2)s+=leg(P.f2,c2);if(P.m2)s+=arm(P.m2,c2);
  s+=leg(P.f,c);
  const dx=P.s[0]-P.h[0],dy=P.s[1]-P.h[1],d=Math.hypot(dx,dy);
  s+=`<path d="M${P.h}L${P.s}" stroke="${TM.m}" stroke-width="19" stroke-linecap="round"/><circle cx="${P.s[0]+dx/d*22}" cy="${Math.min(157,P.s[1]+dy/d*22)}" r="12" fill="${c}"/>`;
  return s+arm(P.m,c)+(e.w?wt(e.w,P.m):'');
}
const svg=(e,P,l)=>`<svg viewBox="0 -26 200 202" role="img" aria-label="${esc(l)}">${man(e,P)}</svg>`;
const th=e=>svg(e,e.b||e.a,'').replace('<svg','<svg data-th="'+e.id+'"');
const fig=e=>e.b?`<div class="fig"><figure>${svg(e,e.a,e.n+', inicio')}Inicio</figure><figure>${svg(e,e.b,e.n+', final')}Final</figure></div>`:`<div class="fig uno"><figure>${svg(e,e.a,e.n)}Mantén la posición</figure></div>`;
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// Visor 3D; si no carga, queda el dibujo 2D
let no3=false;
const chips3=e=>`<div class="lg">${mus(e.id,0).map(m=>`<span><i></i>${MUS[m]}</span>`).join('')}${mus(e.id,1).map(m=>`<span class="mut"><i class="s"></i>${MUS[m]}</span>`).join('')}</div>`;
const show=(e,n)=>no3?chips3(e)+fig(e)+(e.b?'<button data-a="play" style="width:100%;margin-top:8px">Ver movimiento</button>':''):`<div class="v3" data-ex="${e.id}" data-n="${n}">${fig(e)}</div><div class="v3b">${e.b?'<button data-a="p3">Pausar</button>':''}<button data-a="v3" data-v="frente">Frente</button><button data-a="v3" data-v="lado">Lado</button><button data-a="v3" data-v="espalda">Espalda</button></div>${chips3(e)}<p class="sm mut" style="margin-top:0">Color fuerte: músculo principal. Color claro: ayuda. Arrastra para girar.</p>`;
function paint3(){
  if(no3||!document.querySelector('.v3,[data-th]'))return;
  B3.start().then(()=>{
    B3.tema(TM,S.p?.sexo==='m');
    const im=[...document.querySelectorAll('svg[data-th]')].filter(x=>x.getClientRects().length);
    const step=()=>{const x=im.shift();if(!x)return main();if(x.isConnected){const g=new Image();g.alt='';g.src=B3.thumb(byId[x.dataset.th]);x.replaceWith(g)}im.length%4?step():setTimeout(step,0)};
    const main=()=>{const h=$('dlg').open?$('dlg').querySelector('.v3'):document.querySelector('main section:not([hidden]) .v3');if(h){B3.mount(h,byId[h.dataset.ex],+h.dataset.n);const b=h.nextElementSibling?.querySelector('[data-a=p3]');if(b)b.textContent=B3.playing()?'Pausar':'Mover'}};step();
  }).catch(()=>{if(!no3){no3=true;if($('dlg').open&&$('dlg').querySelector('.v3'))detail();if(D)vSes()}});
}
let anim=0;
function play(e){
  const box=document.querySelector('.fig');if(!box||!e.b)return;
  if(anim){cancelAnimationFrame(anim);anim=0;box.outerHTML=fig(e);return}
  box.className='fig uno';box.innerHTML=`<figure><svg viewBox="0 -26 200 202"></svg>Movimiento</figure>`;
  const sv=box.querySelector('svg'),A={...e.a},B={...e.b};for(const[k,j]of[['f2','f'],['m2','m']]){if(A[k]&&!B[k])B[k]=B[j];if(B[k]&&!A[k])A[k]=A[j]}
  const t0=performance.now(),go=n=>{if(!sv.isConnected){anim=0;return}const t=(1-Math.cos((n-t0)/3200*2*Math.PI))/2,P={v:A.v,eb:A.eb,kb:B.kb};for(const k of['h','s','f','m','f2','m2'])if(A[k])P[k]=lerp(A[k],B[k],t);sv.innerHTML=man(e,P);anim=requestAnimationFrame(go)};
  anim=requestAnimationFrame(go);
}
function rig(eq,n,dark){ // equipo armado con sus discos
  const k=dark?'#0a0c0a':'#3a433a',m=dark?TM.o:'#8b968a',g=dark?'#f3f6f2':TM.g;
  if(eq==='bw')return'';
  if(eq==='kb')return`<svg class="bar" viewBox="0 0 360 130" role="img" aria-label="Pesa rusa con ${n} discos"><path d="M148 74V40q0-28 32-28t32 28v34" fill="none" stroke="${k}" stroke-width="13"/><path d="M160 36q2-13 20-13t20 13" fill="none" stroke="${g}" stroke-width="5"/>${Array.from({length:n},(_,i)=>`<rect x="110" y="${76+i*12}" width="140" height="10" rx="4" fill="${k}"/>`).join('')}<rect x="146" y="${76+n*12}" width="68" height="6" rx="3" fill="${g}"/></svg>`;
  const L=eq==='bar'?86:44,c=180,s=[`<path d="M${c-L-72} 62H${c+L+72}" stroke="${m}" stroke-width="10"/>`,`<rect x="${c-L}" y="52" width="${2*L}" height="20" rx="8" fill="${k}"/>`];
  s.push(eq==='bar'?`<rect x="${c-L+8}" y="52" width="26" height="20" fill="${g}"/><rect x="${c+L-34}" y="52" width="26" height="20" fill="${g}"/>`:`<rect x="${c-30}" y="51" width="26" height="22" fill="${g}"/><rect x="${c+4}" y="51" width="26" height="22" fill="${g}"/>`);
  for(let i=0;i<n;i++)s.push(`<rect x="${c+L+3+i*15}" y="8" width="13" height="108" rx="5" fill="${k}"/><rect x="${c-L-16-i*15}" y="8" width="13" height="108" rx="5" fill="${k}"/>`);
  const o=L+4+n*15;s.push(`<rect x="${c+o}" y="48" width="9" height="28" rx="3" fill="${g}"/><rect x="${c-o-9}" y="48" width="9" height="28" rx="3" fill="${g}"/>`);
  return`<svg class="bar" viewBox="0 0 360 124" role="img" aria-label="${EQ[eq]} con ${n} discos por lado">${s.join('')}</svg>`;
}
const dis=n=>n===1?'1 disco':n+' discos';
const plate=(eq,o)=>eq==='bw'?'Sin peso':eq==='kb'?(o.n?`${dis(o.n)} en la base`:'Sin discos'):o.n?`${dis(o.n)} a cada lado`+(eq==='db2'?' de cada mancuerna':''):'Sin discos';

/* ---------- Estado y guardado ---------- */
let S={p:null,days:null,gone:[],start:0,next:0,loads:{},upd:0},H=[],D=null,tab='hoy',base=null,ready=false,pend=new Set(),del=new Set();
const LS='entrenador-casa';
try{const j=JSON.parse(localStorage.getItem(LS)||'null');if(j){S=j.S||S;H=j.H||[];D=j.D||null;pend=new Set(j.P||[]);del=new Set(j.X||[])}}catch{}
const loc=()=>{try{localStorage.setItem(LS,JSON.stringify({S,H,D,P:[...pend],X:[...del]}));return true}catch{return false}};
const put=()=>{}; // sin servidor: todo vive en el navegador
const syn=()=>{$('sync').textContent=loc()?'Guardado en este navegador. Nada se envía a un servidor.':'Tu navegador no permite guardar datos. Sal del modo privado o descarga una copia.'};
const save=()=>{S.upd=Date.now();loc();put('estado',S)};
function cloud(){syn()}
$('bex').onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({v:1,S,H},null,1)],{type:'application/json'})),a=document.createElement('a'),d=new Date();a.href=u;a.download=`entrenador-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);S.bk=H.length;save();$('bms').textContent='Copia descargada.'};
$('bim').onclick=()=>$('bfi').click();
// Solo acepta números y ejercicios conocidos: el archivo es un dato externo
const cleanS=s=>{const n=(x,a,b)=>Math.min(b,Math.max(a,Number(x)||0));return{id:'s'+n(s.ts,0,9e15),ts:n(s.ts,0,9e15),name:String(s.name).slice(0,60),min:n(s.min,0,600),meta:n(s.meta,0,6),...(VID[s.cls]?{cls:s.cls}:{}),ex:s.ex.filter(x=>byId[x.id]).map(x=>({id:x.id,v:[-1,0,1].includes(x.v)?x.v:0,lo:n(x.lo,0,600),hi:n(x.hi,0,600),sets:x.sets.map(z=>({n:n(z.n,0,20),kg:n(z.kg,0,500),r:n(z.r,0,600),rpe:n(z.rpe,1,10)}))}))}};
$('bfi').onchange=async()=>{const f=$('bfi').files[0];$('bfi').value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.v!==1||!Array.isArray(j.H))throw 0;
  const I=j.H.map(cleanS).filter(s=>s.ex.length||s.cls),m=new Map([...H,...I].map(s=>[s.ts,s]));H=[...m.values()].sort((a,b)=>b.ts-a.ts);
  if(j.S&&j.S.p){const P={...DEF};for(const k in DEF)if(k in j.S.p&&(DEF[k]===null?j.S.p[k]===null||typeof j.S.p[k]==='number':typeof j.S.p[k]===typeof DEF[k]))P[k]=j.S.p[k];S.p=P;S.start=Number(j.S.start)||0;S.loads={};for(const k in j.S.loads||{}){const[i,v]=k.split(':');if(byId[i]&&VN[v]||byId[i]&&v==='0')S.loads[k]=Math.max(0,Math.floor(Number(j.S.loads[k])||0))}if(j.S.mus&&Array.isArray(j.S.mus.own))S.mus={k:leerSpotify('https://open.spotify.com/'+j.S.mus.k)||undefined,own:j.S.mus.own.map(x=>({k:leerSpotify('https://open.spotify.com/'+x.k),n:String(x.n).slice(0,60)})).filter(x=>x.k).slice(0,8)};fill();loc();$('bms').textContent=`Copia cargada: ${I.length} sesiones. Revisa el perfil y toca «Guardar y actualizar rutina».`;if(!S.days){const r=build(P);S.days=r.days;S.gone=r.gone;loc()}}
  else{loc();$('bms').textContent=`Copia cargada: ${I.length} sesiones.`}}catch{$('bms').textContent='Ese archivo no es una copia válida de esta app.'}};

/* ---------- Perfil ---------- */
let touched=false;
const NUM=['edad','est','peso','flex','sent','plan','discos','disco','barra','barraL','kbB'],SEL=['sexo','enf','color','nivel','obj','min','lado','kbMax'],CHK=['ok','mat','silla'];
const chips=(id,l)=>$(id).innerHTML=l.map(([v,t])=>`<label><input type="checkbox" id="${id}-${v}" value="${v}"><span>${t}</span></label>`).join('');
chips('dias',[1,2,3,4,5,6,0].map(i=>[i,WD[i][0]]));document.querySelectorAll('#dias input').forEach(i=>i.setAttribute('aria-label',WL[i.value]));chips('les',LES);chips('med',MED);
const got=id=>[...$(id).querySelectorAll(':checked')].map(x=>x.value);
function fill(){const p={...DEF,...S.p};NUM.concat(SEL).forEach(k=>$(k).value=p[k]??'');CHK.forEach(k=>$(k).checked=p[k]);$('nota').value=p.nota||'';for(const g of['dias','les','med'])$(g).querySelectorAll('input').forEach(i=>i.checked=p[g].map(String).includes(i.value));warn();if(S.p){$('pint').textContent='Al guardar se arma una rutina nueva. Tu historial y tus cargas se conservan.';$('crear').textContent='Guardar y actualizar rutina'}}
function warn(){$('medw').hidden=!got('med').length;$('lesw').hidden=!got('les').length}
$('form').addEventListener('input',()=>{tema({color:$('color').value,sexo:$('sexo').value});touched=true;warn();$('ferr').hidden=true});
$('form').addEventListener('submit',ev=>{
  ev.preventDefault();const p={};let e='';
  for(const k of NUM){const el=$(k),v=el.value===''?null:+el.value;if(v==null&&!['flex','sent','plan'].includes(k)||v!=null&&(v<+el.min||v>+el.max)){e=e||`Revisa «${el.closest('label').firstChild.textContent.trim()}»: debe estar entre ${el.min} y ${el.max}.`;}p[k]=v}
  SEL.forEach(k=>p[k]=['sexo','obj','enf','color'].includes(k)?$(k).value:+$(k).value);CHK.forEach(k=>p[k]=$(k).checked);p.nota=$('nota').value.slice(0,400);p.les=got('les');p.med=got('med');p.dias=got('dias').map(Number);
  if(!p.med.length)p.ok=false;
  if(!e&&(p.dias.length<1||p.dias.length>6))e='Elige entre 1 y 6 días. Deja al menos uno para descansar.';
  if(!e&&red(p))e='Antes de crear la rutina necesitas la autorización de tu médico. Cuando la tengas, márcala arriba.';
  if(e){$('ferr').textContent=e;$('ferr').hidden=false;return}
  const r=build(p);S.p=p;S.days=r.days;S.gone=r.gone;S.start=S.start||Date.now();S.next=Math.min(S.next,r.days.length-1);
  for(const k in S.loads){const b=byId[k.split(':')[0]];if(!b||S.loads[k]>=opts(b.eq,p).length)delete S.loads[k]}
  D=null;stopT();touched=false;save();fill();go('hoy');
});
$('t60').onclick=()=>clock('Sentadillas en 1 minuto','Baja hasta donde controles y cuenta en voz alta.',60,()=>{shut();$('sent').focus()});
$('tpl').onclick=()=>clock('Plancha','Para cuando la cadera empiece a caer.',0,s=>{$('plan').value=s;touched=true;shut()});

/* ---------- Temporizadores ---------- */
let ac,T=null,tk=0;
const wake=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}};
const beep=(n=1)=>{try{for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.25;o.frequency.value=880;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)}}catch{}try{navigator.vibrate?.(n>1?[200,100,200]:120)}catch{}};
function clock(t,d,sec,done){
  wake();let t0=0,iv;const c=$('dlg');
  c.innerHTML=`<h2>${t}</h2><p class="mut">${d}</p><div class="big" id="ck">${sec?mmss(sec):'0:00'}</div><button class="go" id="cb">Empezar</button><button class="ln" data-a="shut" style="width:100%;margin-top:10px">Cancelar</button>`;c.showModal();
  const end=()=>{clearInterval(iv);const s=Math.round((Date.now()-t0)/1000);beep(3);done(sec?Math.min(sec,s):s)};
  $('cb').onclick=()=>{if(t0){sec?(clearInterval(iv),shut()):end();return}t0=Date.now();$('cb').textContent=sec?'Detener':'Terminé';iv=setInterval(()=>{if(!c.open)return clearInterval(iv);const s=Math.floor((Date.now()-t0)/1000);$('ck').textContent=mmss(sec?Math.max(0,sec-s):s);if(sec&&s>=sec)end()},200)};
}
const shut=()=>{if($('dlg').open)$('dlg').close()};
function rest(s,msg,fin){T={end:fin||Date.now()+s*1000,tot:s,msg};if(D){D.T=T;loc()}$('rest').hidden=false;$('rest').innerHTML=`<div><div class="row" style="align-items:center"><b id="rs" style="flex:none"></b><span id="rm" style="font-weight:600;line-height:1.3">${msg}</span></div><div class="tr"><i id="ri"></i></div><div class="row"><button data-a="tm" data-v="-15">−15 s</button><button data-a="tm" data-v="15">+15 s</button><button class="go" data-a="tx" style="flex:1.6;width:auto">Seguir ya</button></div></div>`;clearInterval(tk);tk=setInterval(tick,250);tick()}
function tick(){if(!T)return;const l=Math.ceil((T.end-Date.now())/1000);if(l<=0){beep(3);stopT();return}$('rs').textContent=mmss(l);$('ri').style.width=Math.min(100,l/T.tot*100)+'%'}
function stopT(){clearInterval(tk);T=null;if(D&&D.T){delete D.T;loc()}$('rest').hidden=true}

/* ---------- Vistas ---------- */
const sch=e=>scheme(e,S.p,adapt(S.p,S.start)),load=(e,v)=>S.loads[e.id+':'+v]??startN(e,S.p,v);
const uni=(e,s)=>`${s.lo}–${s.hi} ${e.t?'s':'reps'}${e.uni?' por lado':''}`;
const mins=d=>Math.round((d.items.reduce((t,i)=>t+secs(byId[i.id],sch(byId[i.id])),0)+720)/60/5)*5;
const doy=t=>{const d=new Date(t);return`${WL[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}`};
const itemRow=(it,di,ii)=>{const e=byId[it.id],s=sch(e),o=opts(e.eq,S.p)[load(e,it.v)];return`<button class="it" data-a="det" data-d="${di}" data-i="${ii}">${th(e)}<div><b>${it.v?e[VN[it.v]][0]+' · ':''}${e.n}</b><span class="mut sm">${s.sets} × ${uni(e,s)} · ${o?EQ[e.eq]+' '+kg(o.kg)+(e.eq==='db2'?' c/u':''):'Sin peso'}</span></div></button>`};
function go(t){tab=t;render();scrollTo(0,0)}
function render(){
  if(tab!=='perfil')tema(S.p);despierta();inst();
  anim&&cancelAnimationFrame(anim);anim=0;
  if(!S.p&&tab!=='perfil'&&tab!=='clases')tab='perfil';if(tab!=='clases')$('v-clases').replaceChildren();
  const ses=tab==='hoy'&&D;
  for(const v of['hoy','semana','clases','progreso','perfil','ses'])$('v-'+v).hidden=ses?v!=='ses':v!==tab;
  document.querySelectorAll('nav button').forEach(b=>b.dataset.v===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(ses)return vSes();
  ({hoy:vHoy,semana:vSem,clases:vCla,progreso:vPro,perfil(){}})[tab]();paint3();
}
function vHoy(){
  const i=S.next%S.days.length,d=S.days[i],t=new Date().getDay(),is=S.p.dias.includes(t),done=H[0]&&new Date(H[0].ts).toDateString()===new Date().toDateString();
  const f=byId[d.items[0].id],n=load(f,d.items[0].v),o=opts(f.eq,S.p)[n];
  $('v-hoy').innerHTML=`${rachaHtml()}<p class="mut" style="margin:0">${done?'Ya entrenaste hoy. Descansa: tu próxima sesión es esta.':is?`Hoy es ${WL[t]}, día de entrenamiento.`:`Hoy es ${WL[t]}, día de descanso. Camina o estira; tu próxima sesión es esta.`}</p>
  <div class="hero"><h1>${d.name}</h1><p style="font-weight:600;margin:6px 0 10px">Sesión ${i+1} de ${S.days.length} · unos ${mins(d)} min · ${d.items.length} ejercicios</p>${rig(f.eq,n,1)}<p style="font-weight:600;margin:6px 0 14px">Empiezas con ${f.n.toLowerCase()}: ${o?EQ[f.eq].toLowerCase()+' de '+kg(o.kg)+(f.eq==='db2'?' cada una':'')+', '+plate(f.eq,o).toLowerCase():'sin peso'}.</p><button class="go" data-a="ask">Empezar sesión</button></div>
  ${WEB&&!puesta()&&!S.ni?`<div class="tip"><b>Instálala en tu celular</b> para abrirla con un ícono y usarla sin internet.<div class="row" style="margin-top:10px"><button data-a="inst">Instalar</button><button class="ln" data-a="noinst">Ahora no</button></div></div>`:''}${sonando?'':`<div class="row" style="margin-top:14px"><button data-a="mplay" style="flex:2">Poner música: ${esc(pista().n)}</button><button class="ln" data-a="music">Elegir otra</button></div>`}
  ${adapt(S.p,S.start)?'<div class="tip">Primeras dos semanas: 2 series por ejercicio. La sesión es más corta a propósito, para que músculos y articulaciones se adapten.</div>':''}
  ${S.p.flex==null&&S.p.sent==null&&S.p.plan==null?'<div class="note">Aún no has hecho la prueba inicial. <button data-a="tab" data-v="perfil" style="margin-top:8px;width:100%">Hacer la prueba</button></div>':''}
  ${H.length-(S.bk||0)>=5?`<div class="note">Tienes ${H.length-(S.bk||0)} sesiones sin respaldo. Tus datos viven solo en este navegador.<button data-a="bk1" style="margin-top:8px;width:100%">Descargar copia</button></div>`:''}${S.p.edad<18?'<div class="note">Si tienes menos de 18 años, entrena con un adulto presente.</div>':''}
  <h2 style="margin-top:22px">Ejercicios</h2>${d.items.map((x,k)=>itemRow(x,i,k)).join('')}<p class="sm mut">Toca un ejercicio para ver la técnica o cambiarlo.</p>`;
}
const llama=on=>`<svg viewBox="0 0 52 62" aria-hidden="true"><path d="M27 2c3 11 17 17 17 35a18 19 0 0 1-36 1c0-9 5-13 7-21 4 3 6 6 6 10 5-6 8-14 6-25z" fill="${on?'#ffb01f':TM.ln}"/><path d="M27 31c2 6 8 8 8 16a9 9 0 0 1-18 0c0-6 4-8 5-12 2 1 3 3 3 5 2-3 3-5 2-9z" fill="${on?'#fff0b8':TM.mut}"/></svg>`;
function rachaHtml(){
  const m=S.p.dias.length,r=racha(H,m),now=Date.now(),L=lunes(now),done=new Set(H.map(s=>dayKey(s.ts)));
  const quedan=7-(new Date().getDay()+6)%7-(r.hoy?1:0),msg=!H.length?'Tu racha empieza con la primera sesión.':r.hoy?'Hoy ya sumaste. ¡Bien hecho!':S.p.dias.includes(new Date().getDay())?'Entrena hoy y suma un día más.':'Hoy es descanso: tu racha sigue intacta.';
  return`<div class="rch">${llama(r.dias>0)}<div><b>${r.dias} ${r.dias===1?'día':'días'} de racha</b><span class="mut sm">${msg}</span></div></div><div class="wk">${[1,2,3,4,5,6,0].map((d,i)=>{const t=masDias(L,i),ok=done.has(dayKey(t)),hoy=dayKey(t)===dayKey(now),pl=S.p.dias.includes(d);return`<span class="${hoy?'h':''}">${WD[d]}<i class="${ok?'d':pl?'p':''}" role="img" aria-label="${WL[d]}: ${ok?'entrenado':pl?'planeado':'descanso'}">${ok?'✓':pl?'':'–'}</i></span>`}).join('')}</div><p class="sm mut" style="margin:0 0 18px">${r.semana} de ${m} esta semana. ${r.nueva?'La primera semana es de prueba: no rompe la racha.':!r.faltan?'Racha asegurada esta semana.':r.faltan>quedan?'Esta semana ya no alcanza para la meta; retoma y arranca una racha nueva.':`Con ${r.faltan} más conservas la racha.`}${m>1?' Cada semana puedes faltar un día.':''}</p>`;
}
// Música: reproductor oficial de Spotify, fuera de las vistas para que no se corte
let sonando=null,volver=false;
const lista=()=>[...(S.mus?.own||[]).map(x=>({...x,c:'Tu enlace',g:'Tuyas'})),...MUSICA];
const pista=()=>lista().find(x=>x.k===S.mus?.k)||MUSICA[0];
function sonar(){
  const p=pista();sonando=p.k;const f=document.createElement('iframe');f.src='https://open.spotify.com/embed/'+p.k+'?theme=0';f.title='Spotify: '+p.n;f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  $('mf').replaceChildren(f);$('mn').textContent=p.n;$('mus').hidden=false;$('mus').classList.remove('min');$('mm').textContent='Ocultar';document.body.classList.add('mu');document.documentElement.style.setProperty('--nav',$('nav').offsetHeight+'px');
}
function callar(){sonando=null;$('mf').replaceChildren();$('mus').hidden=true;document.body.classList.remove('mu')}
addEventListener('visibilitychange',()=>{if(!document.hidden&&volver){volver=false;if(sonando)sonar()}});
function musDlg(err){
  const c=$('dlg'),L=lista(),k=pista().k;
  c.innerHTML=`<h2>Música para entrenar</h2>${sinRed()}${[...new Set(L.map(x=>x.g))].map(g=>`<h3 style="margin:18px 0 0">${g}</h3>${L.filter(x=>x.g===g).map(x=>`<div class="row" style="flex-wrap:nowrap;align-items:center"><button class="it ${x.k===k?'on':''}" data-a="mpick" data-v="${esc(x.k)}"><div><b>${esc(x.n)}</b><span class="mut sm">${esc(x.c)}</span></div></button>${g==='Tuyas'?`<button class="ln" data-a="mdel" data-v="${esc(x.k)}" style="flex:none" aria-label="Quitar ${esc(x.n)}">✕</button>`:''}</div>`).join('')}`).join('')}
  <h3 style="margin:22px 0 0">Usar mi propia playlist</h3><label class="f"><span class="sm mut" style="font-weight:500">En Spotify: Compartir, Copiar enlace. Debe ser pública.</span><input id="mlink" type="url" inputmode="url" autocomplete="off" placeholder="https://open.spotify.com/playlist/…"></label>${err?`<p class="stop" role="alert">${err}</p>`:''}<button data-a="madd" style="width:100%;margin-top:8px">Agregar y reproducir</button>
  <h3 style="margin:22px 0 6px">Canciones completas</h3><p class="sm mut">Sin sesión, Spotify solo reproduce fragmentos. Inicia sesión en este mismo navegador y vuelve aquí. La contraseña la escribes en Spotify; esta app no la ve.</p><a class="bt" data-a="mlog" href="https://accounts.spotify.com/login?continue=https%3A%2F%2Fopen.spotify.com%2F" target="_blank" rel="noopener">Iniciar sesión en Spotify</a><a class="bt" style="margin-top:8px" href="https://open.spotify.com/${esc(k)}" target="_blank" rel="noopener">Abrir en la app de Spotify</a><p class="sm mut">Si siguen saliendo fragmentos, tu navegador bloquea las cookies de Spotify: ábrela en su app y deja esta pantalla para la rutina. Algunas canciones tienen letra explícita.</p><button class="ln" data-a="shut" style="width:100%">Cerrar</button>`;
  if(!c.open)c.showModal();if(!err)c.scrollTop=0;else $('mlink').focus();
}
// Instalación (solo en la versión web; dentro de Streamlit no aplica)
const WEB=/^http/.test(location.protocol),puesta=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
let pedir=null;
const pasos=ios?'<ol><li>Abre esta página en <b>Safari</b>.</li><li>Toca <b>Compartir</b> (el cuadro con la flecha hacia arriba).</li><li>Elige <b>Agregar a inicio</b> y confirma.</li><li>Abre la app desde el ícono nuevo y llena ahí tu perfil: en iPhone no comparte datos con Safari.</li></ol>':'<ol><li>Abre el menú del navegador (los tres puntos).</li><li>Elige <b>Instalar app</b> o <b>Agregar a la pantalla principal</b>.</li></ol>';
function inst(){const b=$('inst');b.hidden=!WEB||puesta();if(!b.hidden)b.innerHTML=`<h3>Instalar en tu celular</h3><p class="sm mut">Abre como una app, a pantalla completa y sin internet.</p>${pedir?'<button class="go" data-a="inst">Instalar app</button>':pasos}`}
addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();pedir=ev;inst();if(tab==='hoy'&&!D&&S.p)render()});
addEventListener('appinstalled',()=>{pedir=null;$('inst').hidden=true;if(tab==='hoy'&&!D&&S.p)render()});
if(WEB){navigator.serviceWorker?.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{})}
// Pantalla encendida mientras hay una sesión abierta
let luz=null,pidiendo=false;
async function despierta(){try{if(D&&!document.hidden&&!luz&&!pidiendo&&navigator.wakeLock){pidiendo=true;luz=await navigator.wakeLock.request('screen');luz.addEventListener('release',()=>luz=null);if(!D)luz?.release()}else if(!D&&luz)await luz.release()}catch{}pidiendo=false}
addEventListener('visibilitychange',despierta);
const sinRed=()=>navigator.onLine===false?'<div class="note">No tienes internet. Los videos y la música necesitan conexión; tu rutina funciona sin ella.</div>':'';
for(const n of['online','offline'])addEventListener(n,()=>{if(tab==='clases'&&!document.querySelector('.vp iframe'))vCla()});
// Pregunta del día
function askDlg(){
  const d=S.days[S.next%S.days.length],c=$('dlg');
  c.innerHTML=`<h2>¿Qué quieres trabajar hoy?</h2><button class="go" data-a="start" data-d="${S.next%S.days.length}" style="margin-top:14px">Me da igual, sigo mi rutina</button><p class="sm mut" style="text-align:center">Hoy toca: ${d.name.toLowerCase()}, unos ${mins(d)} min</p><p style="font-weight:600;margin:16px 0 0">O elige un grupo muscular</p><div class="gd">${Object.entries(GRUPOS).map(([k,g])=>`<button data-a="grp" data-v="${k}">${g[0]}</button>`).join('')}</div><p style="font-weight:600;margin:16px 0 0">O una clase en video</p><div class="gd"><button data-a="cla" data-v="pilates">Pilates</button><button data-a="cla" data-v="barre">Barré</button></div><button class="ln" data-a="shut" style="width:100%">Cerrar</button>`;
  if(!c.open)c.showModal();c.scrollTop=0;
}
let gd=null;
function grpDlg(k){
  gd=porGrupo(k,S.p,H);const c=$('dlg'),few=gd.items.length<3;
  c.innerHTML=`<h2>${gd.name}</h2><p class="mut">${gd.items.length} ejercicios, unos ${mins(gd)} min. Tu rutina no cambia: la próxima sesión sigue siendo ${S.days[S.next%S.days.length].name.toLowerCase()}.</p>${reciente(k,H)?'<div class="note">Trabajaste este grupo hace menos de 48 horas. Si sigue adolorido, elige otro o baja la carga.</div>':''}${few?'<div class="note">Hay pocos ejercicios aptos para tu perfil en este grupo.</div>':''}${gd.items.map(x=>{const e=byId[x.id],s=sch(e),o=opts(e.eq,S.p)[load(e,0)];return`<div class="it">${th(e)}<div><b>${e.n}</b><span class="mut sm">${s.sets} × ${uni(e,s)} · ${o?EQ[e.eq]+' '+kg(o.kg)+(e.eq==='db2'?' c/u':''):'Sin peso'}</span></div></div>`}).join('')}${gd.items.length?'<button class="go" data-a="gogrp" style="margin-top:16px">Empezar</button>':''}<button class="ln" data-a="ask" style="width:100%;margin-top:8px">Elegir otro</button>`;
  c.scrollTop=0;paint3();
}
// Clases en video
let ck='pilates',cf=0;
const hechaHoy=id=>H.some(s=>s.cls===id&&dayKey(s.ts)===dayKey(Date.now()));
function vCla(){
  const c=CLASES[ck],L=c.v.filter(v=>!cf||(cf===20?v.min<=20:v.min>20)),p=S.p||{les:[],med:[]};
  $('v-clases').innerHTML=`<h1>Clases en video</h1>${sinRed()}<div class="seg two2" role="group" aria-label="Tipo de clase">${Object.entries(CLASES).map(([k,x])=>`<button data-a="ck" data-v="${k}" aria-pressed="${k===ck}">${x.n}</button>`).join('')}</div><p>${c.d}</p><p class="sm mut">Necesitas: ${c.usa.toLowerCase()}.</p>
  ${p.les.length||p.med.length?`<div class="note">Marcaste lesiones o condiciones de salud. No puedo adaptar los videos: omite lo que te cause molestia${p.med.length?' y consulta a tu médico antes de seguirlos':''}.</div>`:''}
  <div class="seg" role="group" aria-label="Duración">${[[0,'Todas'],[20,'Hasta 20 min'],[21,'Más de 20']].map(([v,t])=>`<button data-a="cf" data-v="${v}" aria-pressed="${cf===v}">${t}</button>`).join('')}</div>
  ${L.map(v=>`<article class="vd"><button class="vp" data-a="vid" data-v="${v.id}" aria-label="Reproducir ${v.t}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><svg viewBox="0 0 68 68" aria-hidden="true"><circle cx="34" cy="34" r="32" fill="#000b"/><path d="M27 21v26l21-13z" fill="#fff"/></svg></button><div><h3>${v.t}</h3><p class="sm mut" style="margin:4px 0 10px">${v.min} min · ${v.l} · ${v.f}<br>Canal: ${v.c}${v.x?'<br>'+v.x:''}</p><div class="row"><button data-a="hecha" data-v="${v.id}" ${hechaHoy(v.id)||!S.p?'disabled':''}>${hechaHoy(v.id)?'Hecha hoy ✓':'Ya la hice'}</button><a class="bt" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Ver en YouTube</a></div></div></article>`).join('')}
  <p class="sm mut">Las clases suman a tu racha. Los videos son de sus autores y se reproducen desde YouTube; las duraciones son aproximadas.</p>`;
}
function vSem(){
  const c={empuje:0,tiron:0,pierna:0,cadera:0,core:0};S.days.forEach(d=>d.items.forEach(i=>c[byId[i.id].pat]+=sch(byId[i.id]).sets));const m=Math.max(...Object.values(c));
  $('v-semana').innerHTML=`<h1>Tu semana</h1><p class="mut">Series por semana en cada grupo de movimientos.</p>${Object.entries(c).map(([k,v])=>`<div class="hb"><span>${PAT[k]}</span><i style="width:${v/m*100}%"></i><span>${v} series</span></div>`).join('')}
  ${S.gone.length?'<div class="note">Quité algunos ejercicios por tus lesiones, condiciones o equipo. Por eso la rutina puede quedar menos completa.</div>':''}
  <div style="margin-top:20px">${S.days.map((d,i)=>`<details ${i===S.next?'open':''}><summary><span>${WD[d.wd]} · ${d.name}<br><small class="mut" style="font-weight:500">${d.items.length} ejercicios, unos ${mins(d)} min${i===S.next?' · sigue esta':''}</small></span></summary>${d.items.map((x,k)=>itemRow(x,i,k)).join('')}<button class="ln" data-a="start" data-d="${i}" style="width:100%;margin:14px 0">Entrenar esta sesión</button></details>`).join('')}</div>
  <p class="mut">Deja al menos un día completo de descanso. Si un músculo sigue muy adolorido, cambia el orden de los días.</p>`;
}
const cfgHtml=(e,n)=>{const o=opts(e.eq,S.p)[n];return o?`<div class="pan"><h3>${EQ[e.eq]}: ${kg(o.kg)}${e.eq==='db2'?' cada una':''}</h3><p style="margin:4px 0 8px">${plate(e.eq,o)}.${o.uso?` Usas ${o.uso} de tus ${S.p.discos} discos.`:''}</p>${rig(e.eq,n)}${e.eq==='bar'?'<p class="sm mut">Une las dos mancuernas con el conector acolchado y enrosca hasta el fondo.</p>':''}${e.eq==='kb'?'<p class="sm mut">Discos entre el agarre y la base; la tuerca bien ajustada.</p>':''}</div>`:''};
const tech=(e,op)=>`<details ${op?'open':''}><summary>Técnica paso a paso</summary><ol>${e.st.map(x=>`<li>${x}</li>`).join('')}</ol></details><details><summary>Errores comunes</summary><ul>${e.er.map(x=>`<li>${x}</li>`).join('')}</ul></details>`;
const vars=(e,v)=>`<div class="seg" role="group" aria-label="Dificultad"><button data-a="var" data-v="-1" aria-pressed="${v===-1}">Más fácil</button><button data-a="var" data-v="0" aria-pressed="${v===0}">Normal</button><button data-a="var" data-v="1" aria-pressed="${v===1}" ${S.p.les.length||S.p.med.length?'disabled':''}>Más difícil</button></div>${v?`<div class="tip"><b>${e[VN[v]][0]}.</b> ${e[VN[v]][1]}</div>`:''}`;
let cur=null; // ejercicio abierto: {d,i}
const item=()=>D?D.items[D.k]:S.days[cur.d].items[cur.i];
function detail(){
  const it=item(),e=byId[it.id],s=sch(e),n=load(e,it.v),c=$('dlg');
  c.innerHTML=`<h2 style="margin-bottom:12px">${e.n}</h2>${show(e,n)}<div class="kv"><div><b>${s.sets}</b>series</div><div><b>${s.lo}–${s.hi}</b>${e.t?'segundos':'reps'}${e.uni?' por lado':''}</div><div><b>${s.rest} s</b>descanso</div></div><p>${e.why}</p>${vars(e,it.v)}${cfgHtml(e,n)}${tech(e,1)}<div class="row" style="margin-top:14px"><button data-a="swap">Cambiar ejercicio</button><button class="go" data-a="shut" style="width:auto;min-height:48px;font-size:16px">Listo</button></div>`;
  if(!c.open)c.showModal();c.scrollTop=0;paint3();
}
function swapDlg(){
  const it=item(),day=D||S.days[cur.d],l=swaps(it.id,day,S.p),c=$('dlg');
  c.innerHTML=`<h2>Cambiar ${byId[it.id].n.toLowerCase()}</h2><p class="mut">Mismo grupo de movimiento y apto para tu perfil.${D&&D.d==null?'':' El cambio queda en tu rutina.'}</p>${l.map(e=>`<button class="it" data-a="pick" data-v="${e.id}">${th(e)}<div><b>${e.n}</b><span class="mut sm">${EQ[e.eq]} · ${e.mu}</span></div></button>`).join('')||'<p>No hay otra opción con tu equipo y tu perfil. Prueba la versión más fácil.</p>'}<button class="ln" data-a="shut" style="width:100%;margin-top:14px">Cerrar</button>`;
  if(!c.open)c.showModal();c.scrollTop=0;paint3();
}

/* ---------- Sesión ---------- */
// D: {d,name,z,ts,ph:'w'|'e'|'c',k,items:[{id,v,sets:[],st}],w:[],c:[]}; st: 0 preparar, 1 en serie, 2 registrar
const list=(A,z)=>[...(A.all||[]),...(z==='mix'?[A.up[0],A.up[1],A.lo[1]||A.lo[0],A.lo[2]]:A[z]),...A.end];
function begin(i,free){const d=free||S.days[i];D={d:free?null:i,name:d.name,z:d.z,ts:Date.now(),ph:'w',k:0,w:[],c:[],items:d.items.map(x=>({id:x.id,v:x.v,sets:[],st:0}))};loc();go('hoy')}
function vSes(){
  const pr=`<div class="row" style="align-items:center"><b style="flex:1">${D.name}</b><button class="ln" data-a="music" style="flex:none;min-height:44px">Música</button><button class="ln" data-a="quit" style="flex:none;min-height:44px">Salir</button></div><div class="pro" aria-hidden="true">${['w',...D.items.keys(),'c'].map(x=>{const at=D.ph==='e'?D.k:D.ph,pos=x==='w'?-1:x==='c'?99:x,ap=at==='w'?-1:at==='c'?99:at;return`<i class="${pos<ap?'d':pos===ap?'c':''}"></i>`}).join('')}</div>`;
  let h;
  if(D.ph!=='e'){const w=D.ph==='w',L=list(w?WARM:COOL,D.z),dn=w?D.w:D.c;
    h=`<h1>${w?'Calentamiento':'Estiramiento'}</h1><p class="mut">${w?'Unos 5 minutos. Debes terminar con calor, no con cansancio.':'Suave y sin rebotes. Debe sentirse tensión, nunca dolor.'}</p>${L.map((x,i)=>`<button class="chk" data-a="chk" data-i="${i}" data-s="${x[2]}" aria-pressed="${dn.includes(i)}"><span><b>${x[0]} · ${x[2]} s</b><span class="mut sm">${x[1]}</span></span></button>`).join('')}<p class="sm mut">Toca uno para marcarlo y arrancar su tiempo.</p><button class="go" data-a="${w?'warm':'fin'}">${w?'Ir a los ejercicios':'Terminar sesión'}</button>`;
  }else h=vEx();
  const f=document.activeElement?.dataset;$('v-ses').innerHTML=pr+h;if(f&&f.a)[...$('v-ses').querySelectorAll(`[data-a="${f.a}"]`)].find(x=>x.dataset.v===f.v&&x.dataset.i===f.i)?.focus({preventScroll:true});paint3();
}
function vEx(){
  const it=D.items[D.k],e=byId[it.id],s=sch(e),n=it.n??load(e,it.v),O=opts(e.eq,S.p),o=O[n],k=it.sets.length,ad=k?null:advise(e,it.v,n,S.p,H),full=k>=s.sets,ed=it.ed!=null;
  const pv=D.items[D.k-1],same=pv&&byId[pv.id].eq===e.eq&&o&&(pv.n??load(byId[pv.id],pv.v))===n;
  let act;
  if(it.st===2){const r=it.r??s.lo;
    act=`<div class="pan"><h3>Serie ${ed?it.ed+1:k+1}: ¿cómo te fue?</h3><div class="stp"><button data-a="r" data-v="${e.t?-5:-1}" aria-label="Menos">−</button><span><b>${r}</b>${e.t?'segundos':'repeticiones'}${e.uni?' por lado':''}</span><button data-a="r" data-v="${e.t?5:1}" aria-label="Más">+</button></div><p style="font-weight:600;margin-bottom:6px">Esfuerzo: ${it.rpe||7} de 10</p><div class="rp">${Array.from({length:10},(_,i)=>`<button data-a="rpe" data-v="${i+1}" aria-pressed="${(it.rpe||7)===i+1}">${i+1}</button>`).join('')}</div><p class="sm mut">7 = podías hacer 3 más. 10 = no podías ni una más.</p><button class="go" data-a="log">Guardar serie</button>${ed?'<button class="ln" data-a="rm" style="width:100%;margin-top:8px">Borrar esta serie</button>':''}</div>`;
  }else if(it.st===1)act=`<div class="pan" style="text-align:center"><h3>Serie ${k+1} de ${s.sets}</h3>${e.t?`<div class="big" id="ts">${mmss(s.hi)}</div><p>Meta mínima: ${s.lo} s${e.uni?' por lado. Haz un lado y luego el otro; registra el menor':''}.</p>`:`<div class="big">${s.lo}–${s.hi}</div><p>repeticiones${e.uni?' por lado':''}. Para cuando creas que te quedan 2 o 3.</p>`}<button class="go" data-a="did">Terminé la serie</button></div>`;
  else if(full)act=`<div class="tip"><b>Ejercicio completo.</b></div><button class="go" data-a="nx">${D.k<D.items.length-1?'Siguiente: '+byId[D.items[D.k+1].id].n.toLowerCase():'Ir al estiramiento'}</button><button class="ln" data-a="set" style="width:100%;margin-top:8px">Hacer una serie extra</button>`;
  else act=`${o||e.need==='silla'?`<div class="note"><b>Antes de la serie ${k+1}:</b> ${o?'aprieta todas las tuercas'+(e.eq==='bar'?' y el conector':'')+', y comprueba que los discos no se muevan.':''} ${e.need==='silla'?'Apoya la silla contra la pared.':''}</div>`:''}<button class="go" data-a="set">${o?'Tuercas apretadas, empezar serie '+(k+1):'Empezar serie '+(k+1)}</button>`;
  return`<h1 style="margin-bottom:12px">${e.n}</h1>${show(e,n)}
  <div class="kv"><div><b>${s.sets}</b>series</div><div><b>${s.lo}–${s.hi}</b>${e.t?'segundos':'reps'}${e.uni?' por lado':''}</div><div><b>${s.rest} s</b>descanso</div></div>
  ${ad?`<div class="${ad.t==='down'||ad.t==='easy'?'note':'tip'}">${ad.m}${ad.to!=null?`<button data-a="adv" data-v="${ad.to}" style="width:100%;margin-top:10px">${ad.t==='up'?'Subir a':'Bajar a'} ${kg(O[ad.to].kg)}</button>`:ad.t==='hard'&&!S.p.les.length&&!S.p.med.length?'<button data-a="var" data-v="1" style="width:100%;margin-top:10px">Usar versión más difícil</button>':ad.t==='easy'&&it.v>-1?'<button data-a="var" data-v="-1" style="width:100%;margin-top:10px">Usar versión más fácil</button>':''}</div>`:''}
  ${k?'':avHtml(e,it.v,n)}${it.sets.map((x,i)=>`<button class="set" data-a="ed" data-i="${i}"><span>Serie ${i+1}</span><span>${O[x.n]?kg(O[x.n].kg)+' · ':''}${x.r} ${e.t?'s':'reps'} · esfuerzo ${x.rpe}</span></button>`).join('')}
  ${act}
  ${o?`${same?'<div class="tip">Mismo armado que el ejercicio anterior: no cambies nada.</div>':''}${cfgHtml(e,n)}<div class="stp"><button data-a="kg" data-v="-1" ${n<=0?'disabled':''} aria-label="Menos peso">−</button><span><b>${kg(o.kg)}</b>${S.loads[e.id+':'+it.v]==null?'carga inicial prudente':'tu carga actual'}</span><button data-a="kg" data-v="1" ${n>=O.length-1?'disabled':''} aria-label="Más peso">+</button></div>`:''}
  ${k?'':vars(e,it.v)}<p><b>Por qué:</b> ${e.why}</p>${tech(e)}
  <div class="row" style="margin-top:16px">${k?'':'<button data-a="swap">Cambiar ejercicio</button>'}<button data-a="pain" style="color:var(--bad)">Me duele algo</button></div>
  <div class="row" style="margin-top:10px"><button class="ln" data-a="bk">${D.k?'Anterior':'Calentamiento'}</button><button class="ln" data-a="nx">Saltar</button></div>`;
}
let ts=0;
function setTimer(){clearInterval(ts);const it=D.items[D.k],e=byId[it.id];if(!e.t)return;const g=sch(e).hi;ts=setInterval(()=>{if(!D||D.items[D.k]!==it||it.st!==1)return clearInterval(ts);const l=g-Math.floor((Date.now()-it.t0)/1000);if($('ts'))$('ts').textContent=mmss(Math.max(0,l));if(l<=0){beep(3);clearInterval(ts);A.did()}},250)}
function finish(){
  const ex=D.items.filter(x=>x.sets.length).map(x=>{const e=byId[x.id],s=sch(e),O=opts(e.eq,S.p);return{id:x.id,v:x.v,lo:s.lo,hi:s.hi,sets:x.sets.map(z=>({n:z.n,kg:O[z.n]?.kg||0,r:z.r,rpe:z.rpe}))}});
  const d=D;D=null;stopT();clearInterval(ts);
  if(!ex.length){loc();go('hoy');return}
  const s={id:'s'+d.ts,ts:Date.now(),name:d.name,meta:S.p.dias.length,min:Math.max(1,Math.min(240,Math.round((Date.now()-d.ts)/6e4))),ex};
  const antes=logros(H,S.p.dias.length),rec=records(s,H);
  H.unshift(s);pend.add(s.id);if(d.d!=null)S.next=(d.d+1)%S.days.length;save();put(s.id,s);
  const tips=ex.map(x=>{const e=byId[x.id],a=advise(e,x.v,load(e,x.v),S.p,H);return a&&a.t!=='keep'?`<li><b>${e.n}:</b> ${a.m}</li>`:''}).join('');
  const nv=logros(H,S.p.dias.length).filter((l,i)=>l.ok&&!antes[i].ok),ra=racha(H,S.p.dias.length);
  go('hoy');$('dlg').innerHTML=`<h2>Sesión guardada</h2><div class="rch" style="margin:14px 0 0">${llama(1)}<div><b>${ra.dias} ${ra.dias===1?'día':'días'} de racha</b><span class="mut sm">${ra.dias>=ra.mejor&&ra.dias>1?'Es tu mejor racha.':'Tu mejor racha: '+ra.mejor+'.'}</span></div></div>${rec.length?`<div class="tip"><b>Récord personal</b><br>${rec.map(x=>{const e=byId[x.id];return`${e.n}: ${serie(e,x.a)} (antes ${serie(e,x.b)})`}).join('<br>')}</div>`:''}${nv.length?`<div class="tip"><b>Logro desbloqueado</b><br>${nv.map(l=>l.t).join('<br>')}</div>`:''}<div class="kv"><div><b>${s.min}</b>min</div><div><b>${ex.reduce((t,x)=>t+x.sets.length,0)}</b>series</div><div><b>${ex.length}</b>${ex.length===1?'ejercicio':'ejercicios'}</div></div>${tips?`<h3>Para la próxima</h3><ul>${tips}</ul>`:'<p>Mantén las mismas cargas la próxima vez. Te aviso cuando toque subir.</p>'}<button class="go" data-a="shut">Listo</button>`;$('dlg').showModal();
}
const ton=vol,serie=(e,z)=>(e.eq==='bw'?'':kg(+z.kg)+' × ')+(+z.r)+(e.t?' s':' reps');
const avTxt=(e,a)=>a.ses===2?(a.nx?`Listo para ${kg(a.nx.kg)}`:'Listo para la versión difícil'):a.ses===1?`Falta 1 sesión igual para ${a.nx?'subir a '+kg(a.nx.kg):'avanzar'}`:`${a.r} de ${a.goal} ${e.t?'s':'reps'} en todas las series para ${a.nx?'llegar a '+kg(a.nx.kg):'avanzar'}`;
function avHtml(e,v,n){const a=avance(e,v,n,S.p,H);if(!a)return'';const l=H.flatMap(s=>s.ex).find(x=>x.id===e.id&&x.v===v);return`<div class="pan"><b>La última vez:</b> ${l.sets.map(z=>serie(e,z)).join(', ')}<span class="mt"><i style="width:${a.pct*100}%"></i></span><span class="sm mut">${avTxt(e,a)}</span></div>`}
let gx=null; // ejercicio de la gráfica
function graf(){
  const g=$('gr');if(!g)return;const e=byId[gx],P=H.flatMap(s=>s.ex.filter(x=>x.id===gx).map(x=>({t:s.ts,z:mejorS(x)}))).filter(p=>p.z).slice(0,12).reverse(),val=z=>e.eq==='bw'?z.r:z.kg*(1+z.r/30),Y=P.map(p=>val(p.z)),w=g.clientWidth,h=150,lo=Math.min(...Y),hi=Math.max(...Y),pad=(hi-lo)*.15||1,x=i=>P.length<2?w/2:14+i*(w-28)/(P.length-1),y=v=>h-28-(v-lo+pad)/(hi-lo+2*pad)*(h-52),f=t=>{const d=new Date(t);return d.getDate()+'/'+(d.getMonth()+1)};
  g.innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Mejor serie de ${e.n} por sesión">${[0,.5,1].map(k=>`<path d="M0 ${24+k*(h-52)}H${w}" stroke="${TM.pan2}"/>`).join('')}<path d="M${P.map((p,i)=>x(i)+' '+y(Y[i])).join('L')}" fill="none" stroke="${TM.g}" stroke-width="2" stroke-linejoin="round"/>${P.map((p,i)=>`<circle cx="${x(i)}" cy="${y(Y[i])}" r="5" fill="${TM.g}" stroke="#0a0c0a" stroke-width="2"/>`).join('')}<text x="0" y="${h-4}" fill="${TM.mut}" font-size="13">${f(P[0].t)}</text>${P.length>1?`<text x="${w}" y="${h-4}" fill="${TM.mut}" font-size="13" text-anchor="end">${f(P[P.length-1].t)}</text>`:''}</svg><span class="tt"></span>`;
  const tt=g.querySelector('.tt'),at=i=>{tt.textContent=f(P[i].t)+': '+serie(e,P[i].z);tt.style.left=Math.max(0,Math.min(w-tt.offsetWidth,x(i)-tt.offsetWidth/2))+'px'};at(P.length-1);
  g.onpointermove=g.onpointerdown=ev=>{const px=ev.clientX-g.getBoundingClientRect().left;let b=0;P.forEach((p,i)=>{if(Math.abs(x(i)-px)<Math.abs(x(b)-px))b=i});at(b)};
}
addEventListener('resize',()=>{if(tab==='progreso'&&H.length)graf()});
function vPro(){
  const v=$('v-progreso'),m=S.p.dias.length;
  const LO=logros(H,m).map(l=>`<div class="${l.ok?'ok':''}"><b>${l.t}</b>${l.ok?'Conseguido':l.v.toLocaleString('es-CO')+' de '+l.g.toLocaleString('es-CO')}<span class="mt"><i style="width:${l.v/l.g*100}%"></i></span></div>`).join('');
  if(!H.length){v.innerHTML=`<h1>Tu progreso</h1><p>Aún no hay sesiones guardadas. Al terminar la primera verás aquí tu racha, tus récords y cuánto falta para subir de peso.</p><button class="go" data-a="tab" data-v="hoy">Ir a la sesión de hoy</button><h2 style="margin:28px 0 12px">Logros por conseguir</h2><div class="lo">${LO}</div>`;return}
  const r=racha(H,m),L=H.filter(s=>s.ex.length).slice(0,8).reverse(),mx=Math.max(1,...L.map(vol)),ids=[...new Set(H.flatMap(s=>s.ex.map(x=>x.id)))].filter(i=>byId[i]),now=Date.now(),L0=masDias(lunes(now),-28),done=new Set(H.map(s=>dayKey(s.ts)));
  if(!ids.includes(gx))gx=ids[0];
  const AV=[...new Map(S.days.flatMap(d=>d.items).map(i=>[i.id+i.v,i])).values()].map(i=>{const e=byId[i.id];return[e,avance(e,i.v,load(e,i.v),S.p,H)]}).filter(x=>x[1]).sort((a,b)=>b[1].pct-a[1].pct).slice(0,5);
  v.innerHTML=`<h1>Tu progreso</h1><div class="kv"><div><b>${r.dias}</b>${r.dias===1?"día":"días"} de racha</div><div><b>${r.mejor}</b>mejor racha</div><div><b>${H.length}</b>${H.length===1?'sesión':'sesiones'}</div></div>
  <h2 style="margin:26px 0 10px">Últimas 5 semanas</h2><div class="cal">${['L','M','M','J','V','S','D'].map(d=>`<b>${d}</b>`).join('')}${Array.from({length:35},(_,i)=>{const t=masDias(L0,i),k=dayKey(t),ok=done.has(k);return`<span class="${ok?'d':''} ${t>now?'f':''} ${k===dayKey(now)?'t':''}" ${ok?'aria-label="'+new Date(t).getDate()+', entrenado"':''}>${new Date(t).getDate()}</span>`}).join('')}</div>
  ${AV.length?`<h2 style="margin:28px 0 4px">Más cerca de subir</h2>${AV.map(([e,a])=>`<div style="margin:14px 0"><b>${e.n}</b><span class="mt"><i style="width:${a.pct*100}%"></i></span><span class="sm mut">${avTxt(e,a)}</span></div>`).join('')}`:''}
  ${ids.length?`<h2 style="margin-top:28px">Tu mejor serie</h2><label class="f" style="margin-top:4px"><span class="sm mut" style="font-weight:500">Sube si aumentas peso o repeticiones. Toca la gráfica para ver cada fecha.</span><select id="gsel" aria-label="Ejercicio">${ids.map(i=>`<option value="${i}" ${i===gx?'selected':''}>${byId[i].n}</option>`).join('')}</select></label><div class="gr" id="gr" style="margin-top:12px"></div>
  <h2 style="margin-top:28px">Kilos movidos por sesión</h2><p class="sm mut">Peso por repeticiones. Compara sesiones del mismo tipo.</p>${L.map(s=>{const d=new Date(s.ts);return`<div class="hb"><span>${WD[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}</span><i style="width:${vol(s)/mx*100}%"></i><span>${vol(s).toLocaleString('es-CO')} kg</span></div>`}).join('')}`:''}
  <h2 style="margin:28px 0 12px">Logros</h2><div class="lo">${LO}</div>
  ${ids.length?'<h2 style="margin-top:28px">Detalle por ejercicio</h2>':''}${ids.map(i=>{const e=byId[i],R=H.flatMap(s=>s.ex.filter(x=>x.id===i).map(x=>[s,x])).slice(0,6);return`<details><summary>${e.n}</summary>${R.map(([s,x])=>`<p><b>${doy(s.ts)}</b>${x.v?' · '+e[VN[x.v]][0].toLowerCase():''}<br><span class="mut">${x.sets.map(z=>serie(e,z)+` (esf. ${+z.rpe})`).join(', ')}</span></p>`).join('')}</details>`}).join('')}
  <h2 style="margin-top:28px">Historial</h2>${H.slice(0,40).map(s=>`<div class="pan row" style="align-items:center"><span><b>${esc(s.name)}</b><br><span class="mut sm">${doy(s.ts)} · ${+s.min} min · ${s.cls?'clase en video':s.ex.reduce((t,x)=>t+x.sets.length,0)+' series'}</span></span><button class="ln" data-a="hd" data-v="${esc(s.id)}" style="flex:none">Borrar</button></div>`).join('')}`;
  if(!ids.length)return;graf();$('gsel').onchange=ev=>{gx=ev.target.value;graf()};
}

/* ---------- Acciones ---------- */
const ask=(t,m,y,a)=>{$('dlg').innerHTML=`<h2>${t}</h2><p>${m}</p><div class="row" style="margin-top:14px"><button data-a="shut">Volver</button>${a}</div>`;if(!$('dlg').open)$('dlg').showModal()};
const perm=(it)=>{if(!D)return;const x=S.days[D.d]?.items[D.k];if(x){x.id=it.id;x.v=it.v}};
const upd=()=>{loc();D?vSes():render()};
const A={
  async inst(){if(pedir){const p=pedir;pedir=null;p.prompt();await p.userChoice.catch(()=>{});inst()}else{$('dlg').innerHTML=`<h2>Instalar la app</h2>${pasos}<button class="go" data-a="shut">Entendido</button>`;$('dlg').showModal()}},noinst(){S.ni=1;save();render()},
  music(){musDlg()},mplay(){sonar();render()},moff(){callar();if(tab==='hoy'&&!D)render()},mmin(b){b.textContent=$('mus').classList.toggle('min')?'Mostrar':'Ocultar'},mlog(){volver=true},
  mpick(b){S.mus={...S.mus,k:b.dataset.v};save();shut();sonar();if(!D)render()},
  mdel(b){S.mus.own=S.mus.own.filter(x=>x.k!==b.dataset.v);if(S.mus.k===b.dataset.v){delete S.mus.k;if(sonando===b.dataset.v)callar()}save();musDlg()},
  madd(){const k=leerSpotify($('mlink').value);if(!k)return musDlg('Ese enlace no sirve. Copia el enlace largo, que empieza por https://open.spotify.com/.');const own=(S.mus?.own||[]).filter(x=>x.k!==k);if(!MUSICA.some(x=>x.k===k))own.unshift({k,n:({playlist:'Mi playlist',album:'Mi álbum',artist:'Mi artista',track:'Mi canción',show:'Mi pódcast'})[k.split('/')[0]]+' '+(own.length+1)});S.mus={k,own:own.slice(0,8)};save();shut();sonar();if(!D)render();
    fetch('https://open.spotify.com/oembed?url=https://open.spotify.com/'+k).then(r=>r.json()).then(j=>{const o=S.mus.own.find(x=>x.k===k);if(o&&j.title){o.n=String(j.title).slice(0,60);save();if(sonando===k)$('mn').textContent=o.n}}).catch(()=>{})},
  tab(b){go(b.dataset.v)},ask(){D?go('hoy'):askDlg()},grp(b){grpDlg(b.dataset.v)},gogrp(){wake();shut();begin(null,gd)},cla(b){ck=b.dataset.v;shut();go('clases')},ck(b){ck=b.dataset.v;vCla()},cf(b){cf=+b.dataset.v;vCla()},
  vid(b){if(sonando)callar();const o=document.querySelector('.vp iframe');if(o)return vCla(),A.vid(document.querySelector(`.vp[data-v="${b.dataset.v}"]`));const d=document.createElement('div');d.className='vp';d.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${VID[b.dataset.v].id}?autoplay=1&playsinline=1&rel=0" title="${VID[b.dataset.v].t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;b.replaceWith(d)},
  hecha(b){const v=VID[b.dataset.v],t=Date.now(),s={id:'s'+t,ts:t,name:CLASES[v.k].n+': '+v.t.toLowerCase(),meta:S.p.dias.length,min:v.min,ex:[],cls:v.id};H.unshift(s);save();b.disabled=true;b.textContent='Hecha hoy ✓';const r=racha(H,S.p.dias.length);$('dlg').innerHTML=`<h2>Clase guardada</h2><div class="rch" style="margin:14px 0">${llama(1)}<div><b>${r.dias} ${r.dias===1?'día':'días'} de racha</b><span class="mut sm">Suma ${v.min} minutos a tu progreso.</span></div></div><button class="go" data-a="shut">Listo</button>`;$('dlg').showModal()},shut(){shut();paint3()},p3(b){b.textContent=B3.toggle()?'Pausar':'Mover'},v3(b){B3.ok&&B3.view(b.dataset.v)},det(b){cur={d:+b.dataset.d,i:+b.dataset.i};detail()},play(){play(byId[item().id])},
  start(b){const i=+b.dataset.d;wake();shut();if(D)return go('hoy');begin(i)},
  chk(b){const L=D.ph==='w'?D.w:D.c,i=+b.dataset.i,j=L.indexOf(i);if(j<0){L.push(i);rest(+b.dataset.s,b.querySelector('b').textContent.split(' · ')[0])}else{L.splice(j,1);stopT()}upd()},
  warm(){stopT();D.ph='e';D.k=0;upd();scrollTo(0,0)},fin(){finish()},
  quit(){const n=D.items.reduce((t,x)=>t+x.sets.length,0);ask('¿Salir de la sesión?',n?'Puedes guardar lo que ya hiciste.':'Todavía no has registrado series.','',n?'<button data-a="drop">Descartar</button><button class="go" data-a="keep" style="min-height:48px;font-size:16px">Guardar</button>':'<button data-a="drop">Salir</button>')},
  drop(){D=null;stopT();loc();shut();go('hoy')},keep(){shut();finish()},
  set(){wake();stopT();const it=D.items[D.k];it.st=1;it.t0=Date.now();it.ed=null;const e=byId[it.id];it.n=it.n??load(e,it.v);upd();setTimer()},
  did(){const it=D.items[D.k],e=byId[it.id],s=sch(e),l=it.sets[it.sets.length-1];it.st=2;it.r=e.t?Math.min(s.hi,Math.max(1,Math.round((Date.now()-it.t0)/1000))):l?l.r:s.lo;it.rpe=l?l.rpe:7;upd()},
  r(b){const it=D.items[D.k];it.r=Math.max(0,Math.min(600,(it.r??0)+ +b.dataset.v));upd()},
  rpe(b){D.items[D.k].rpe=+b.dataset.v;upd()},
  log(){wake();const it=D.items[D.k],e=byId[it.id],s=sch(e),x={n:it.n??load(e,it.v),r:it.r,rpe:it.rpe||7};
    if(it.ed!=null){x.n=it.sets[it.ed].n;it.sets[it.ed]=x;it.ed=null;it.st=0;upd();return}
    it.sets.push(x);it.st=0;const end=it.sets.length>=s.sets,lastEx=D.k>=D.items.length-1;upd();
    if(!(end&&lastEx))rest(s.rest,x.rpe>=10&&opts(e.eq,S.p).length&&x.n>0?'Fue el máximo: baja un disco en la próxima.':end?'Descansa y prepara el siguiente ejercicio.':`Luego, serie ${it.sets.length+1}. ${e.eq==='bw'?'Respira profundo.':'Revisa las tuercas.'}`);scrollTo(0,0)},
  ed(b){const it=D.items[D.k],x=it.sets[+b.dataset.i];it.ed=+b.dataset.i;it.st=2;it.r=x.r;it.rpe=x.rpe;upd()},
  rm(){const it=D.items[D.k];it.sets.splice(it.ed,1);it.ed=null;it.st=0;upd()},
  kg(b){const it=D.items[D.k],e=byId[it.id],n=Math.max(0,Math.min(opts(e.eq,S.p).length-1,(it.n??load(e,it.v))+ +b.dataset.v));it.n=n;S.loads[e.id+':'+it.v]=n;save();upd()},
  adv(b){const it=D.items[D.k];it.n=+b.dataset.v;S.loads[it.id+':'+it.v]=it.n;save();upd()},
  var(b){const it=item();it.v=+b.dataset.v;if(D){delete it.n;perm(it);save();shut();upd()}else{save();render();detail()}},
  swap(){swapDlg()},
  pick(b){const it=item();it.id=b.dataset.v;it.v=0;if(D){delete it.n;it.st=0;perm(it);save();shut();upd();scrollTo(0,0)}else{save();render();detail()}},
  nx(){stopT();const it=D.items[D.k];it.st=0;it.ed=null;if(D.k<D.items.length-1)D.k++;else D.ph='c';upd();scrollTo(0,0)},
  bk(){stopT();D.items[D.k].st=0;D.items[D.k].ed=null;if(D.k)D.k--;else D.ph='w';upd();scrollTo(0,0)},
  tm(b){if(T){T.end+=+b.dataset.v*1000;if(D)loc();T.tot=Math.max(T.tot,Math.ceil((T.end-Date.now())/1000));tick()}},tx(){stopT()},
  pain(){const c=$('dlg');c.innerHTML=`<h2>Para y suelta el peso</h2><div class="stop"><b>Llama a emergencias (123 en Colombia)</b> si sientes dolor u opresión en el pecho, falta de aire que no pasa, desmayo o debilidad repentina en un lado del cuerpo.</div><p><b>Consulta a un médico</b> si el dolor es punzante, hay hinchazón, hormigueo o un chasquido, o si sigue después de 48 horas.</p><p><b>Es normal</b> sentir ardor muscular durante la serie y molestia uno o dos días después.</p>${D.items[D.k].sets.length?'<button data-a="pn" style="width:100%">Pasar al siguiente ejercicio</button>':'<button data-a="swap" style="width:100%">Cambiar por otro ejercicio</button>'}<button data-a="quit" style="width:100%;margin-top:8px">Terminar la sesión</button><button class="ln" data-a="shut" style="width:100%;margin-top:8px">Cerrar</button><p class="sm mut">Si es una lesión, márcala en Perfil para quitar los ejercicios que la afectan.</p>`;c.showModal();stopT()},
  pn(){shut();A.nx()},
  bk1(){$('bex').click();render()},hd(b){ask('¿Borrar esta sesión?','Se quita del historial y no se puede recuperar.','',`<button data-a="hx" data-v="${esc(b.dataset.v)}" style="background:var(--bad);color:#2a0803">Borrar</button>`)},
  hx(b){const i=b.dataset.v;H=H.filter(s=>s.id!==i);pend.delete(i);del.add(i);loc();put(i,null);shut();render()},
};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a]?.(b)});
addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});

function boot(h){
  if(h&&h.tab)tab=h.tab;fill();
  if(h&&h.form){for(const[i,v]of h.form){const e=$(i);if(e)e.type==='checkbox'?e.checked=v:e.value=v}touched=true;warn()}
  if(S.p){S.days.forEach(d=>d.items=d.items.filter(x=>byId[x.id]));if(D&&D.items.some(x=>!byId[x.id]))D=null}
  render();if(D){const it=D.items[D.k];if(D.ph==='e'&&it.st===1)setTimer()}
  cloud();
}
boot();
if(D&&D.T&&D.T.end>Date.now())rest(D.T.tot,D.T.msg,D.T.end);
}

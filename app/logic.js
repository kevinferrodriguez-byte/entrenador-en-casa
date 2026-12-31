const DEF={edad:null,sexo:'x',est:null,peso:null,nivel:1,obj:'mixto',dias:[1,2,4,5,6],min:60,flex:null,sent:null,plan:null,les:[],med:[],ok:false,nota:'',mat:true,silla:true,discos:8,disco:2.5,barra:2,barraL:4,kbB:2,lado:3,kbMax:4};
const MED=[['pecho','Dolor en el pecho, mareos o desmayos'],['corazon','Enfermedad del corazón o pulmonar'],['presion','Presión arterial alta'],['diabetes','Diabetes'],['embarazo','Embarazo o posparto reciente'],['cirugia','Cirugía o lesión en los últimos 6 meses']];
const LES=[['rodilla','Rodilla'],['espalda','Espalda baja'],['hombro','Hombro'],['muneca','Muñeca'],['codo','Codo'],['cuello','Cuello'],['cadera','Cadera'],['tobillo','Tobillo']];
const byId=Object.fromEntries(EX.map(e=>[e.id,e]));
// Combinaciones posibles: n = discos por lado (o en total, en la pesa rusa)
function opts(eq,p){
  if(eq==='bw')return[];
  const top={db2:Math.min(p.lado,Math.floor(p.discos/4)),db1:Math.min(p.lado,Math.floor(p.discos/2)),bar:Math.min(p.lado,Math.floor(p.discos/2)),kb:Math.min(p.kbMax,p.discos)}[eq];
  const base={db2:p.barra,db1:p.barra,bar:p.barraL,kb:p.kbB}[eq],m=eq==='kb'?1:2;
  return Array.from({length:top+1},(_,n)=>({n,kg:+(base+n*m*p.disco).toFixed(2),uso:n*m*(eq==='db2'?2:1)}));
}
const banned=p=>{const s=new Set([...p.les,...p.med]);if(s.has('corazon'))s.add('presion');return s};
const allowed=(e,p)=>{const b=banned(p);return !e.no.some(x=>b.has(x))&&(e.lv||1)<=p.nivel&&(!e.need||p[e.need==='mat'?'mat':'silla'])&&(!e.ok||e.ok(p))};
const red=p=>p.med.length>0&&!p.ok;
function startN(e,p,v=0){
  const o=opts(e.eq,p);if(!o.length)return 0;
  let t=p.peso*e.k*({1:1,2:1.35,3:1.7}[p.nivel])*({h:1,m:.65,x:.75}[p.sexo]);
  if(p.edad>=60)t*=.7;else if(p.edad>=45||p.edad<18)t*=.85;
  const q=e.pat==='empuje'||e.pat==='tiron'?[p.flex,5,25]:[p.sent,20,40];
  t*=q[0]==null?.92:q[0]<q[1]?.8:q[0]>q[2]?1.15:1;
  if(p.med.length)t*=.75;
  let n=0;o.forEach(x=>{if(x.kg<=t*1.03)n=x.n});
  return v<0?Math.max(0,n-1):n;
}
function scheme(e,p,first){
  const G={musculo:[[8,12,90],[10,15,60]],fuerza:[[p.nivel>1?5:6,p.nivel>1?8:10,120],[8,12,75]],grasa:[[12,15,60],[12,15,40]],tonificar:[[10,15,60],[12,15,45]],mixto:[[8,12,90],[10,15,60]]}[p.obj][e.main?0:1];
  let[lo,hi,rest]=G;if(e.rep)[lo,hi]=e.rep;
  if(e.t){[lo,hi]=e.t;rest=45;if(e.fam==='core'&&p.plan!=null&&!e.k){lo=Math.max(10,Math.min(45,Math.round(p.plan*.6/5)*5));hi=lo+20}}
  if(e.id==='flex'&&p.flex!=null&&p.flex*.8<hi){hi=Math.max(6,Math.round(p.flex*.8));lo=Math.max(4,hi-4)}
  let sets=e.main?(p.nivel>1?4:3):(p.nivel>2?4:3);
  if(first)sets=2;
  return{lo,hi,rest,sets};
}
const adapt=(p,start,now=Date.now())=>p.nivel===1&&now-start<14*864e5;
const secs=(e,s)=>s.sets*((e.t?s.hi:s.hi*3.5)*(e.uni?2:1)+s.rest)+50;
function build(p){
  const used={},gone=new Set();
  const days=SLOTS[p.dias.length].map(([name,z,sl],i)=>{
    const here=[];let left=(p.min-12)*60;
    sl.split(' ').forEach(fam=>{
      let c=EX.filter(e=>e.fam===fam&&allowed(e,p)&&!here.includes(e.id));
      if(!c.length){if(!EX.some(e=>e.fam===fam&&allowed(e,p)))gone.add(fam);return}
      c.sort((a,b)=>(used[a.id]||0)-(used[b.id]||0));
      const e=c[0],t=secs(e,scheme(e,p));
      if(left-t<0&&here.length>=3)return;
      left-=t;here.push(e.id);used[e.id]=(used[e.id]||0)+1;
    });
    const last=x=>byId[x].fam==='cardio'?2:byId[x].fam==='core'?1:0;
    here.sort((a,b)=>last(a)-last(b));
    return{name,z,wd:p.dias[i],items:here.map(id=>({id,v:0}))};
  });
  return{days,gone:[...gone]};
}
const swaps=(id,day,p)=>{const e=byId[id],h=day.items.map(x=>x.id);
  return EX.filter(x=>x.id!==id&&!h.includes(x.id)&&allowed(x,p)&&x.pat===e.pat).sort((a,b)=>(b.fam===e.fam)-(a.fam===e.fam)).slice(0,6)};
// Doble progresión: primero repeticiones, luego carga. H va de más reciente a más antigua
function advise(e,v,n,p,H){
  const o=opts(e.eq,p),L=[];
  for(const s of H){const x=s.ex.find(x=>x.id===e.id&&x.v===v);if(x&&x.sets.length)L.push(x);if(L.length===2)break}
  if(!L.length)return null;
  const a=x=>x.sets.reduce((t,s)=>t+s.rpe,0)/x.sets.length,u=e.t?' s':' repeticiones';
  const l=L[0],cur=l.sets[l.sets.length-1].n;
  if(o.length&&cur!==n)return null;
  if(a(l)>=9.5||l.sets.filter(s=>s.r<l.lo).length>l.sets.length/2)
    return n>0?{t:'down',to:n-1,m:`La última vez quedó muy pesado. Baja a ${kg(o[n-1].kg)} y recupera la técnica.`}:{t:'easy',m:'La última vez costó mucho. Prueba la versión más fácil.'};
  const nx=o[n+1],big=nx&&nx.kg/o[n].kg>1.4,goal=x=>x.hi+(big&&!e.t?5:0);
  const hit=x=>x.sets.every(s=>s.r>=goal(x)&&(!o.length||s.n===n))&&a(x)<=8;
  if(hit(l)&&L[1]&&hit(L[1]))
    return nx?{t:'up',to:n+1,m:`Dos sesiones seguidas completas y con esfuerzo controlado. Sube a ${kg(nx.kg)} y vuelve a ${l.lo}${u}.`}:v<1?{t:'hard',m:'Ya dominas este nivel. Pasa a la versión más difícil.'}:{t:'keep',m:'Estás en el tope de tu equipo: suma repeticiones o baja más lento.'};
  if(hit(l))return{t:'keep',m:'Meta cumplida. Repítela una sesión más y '+(nx?'subes de carga.':'pasas a la versión más difícil.')};
  return{t:'keep',m:`Misma carga. Meta: ${goal(l)}${u} en todas las series con esfuerzo de 8 o menos.`+(big?' El siguiente salto de disco es grande, por eso pide más repeticiones.':'')};
}
const kg=x=>String(x).replace('.',',')+' kg';

// Figura humana 3D: usa las mismas posiciones del dibujo 2D y resalta los músculos de cada ejercicio
const MUS={pecho:'Pecho',hombro:'Hombro',hombroP:'Hombro posterior',triceps:'Tríceps',biceps:'Bíceps',antebrazo:'Antebrazo',dorsal:'Dorsal',trapecio:'Espalda alta',lumbar:'Espalda baja',abs:'Abdomen',oblicuo:'Oblicuos',gluteo:'Glúteos',cuad:'Cuádriceps',isquio:'Isquiotibiales',gemelo:'Pantorrillas'};
// id: [principales, secundarios]
const MAP={pisoDb:['pecho','triceps hombro'],pisoBar:['pecho','triceps hombro'],flexSilla:['pecho','triceps hombro abs'],flex:['pecho','triceps hombro abs'],
pressDb:['hombro','triceps abs'],pressSilla:['hombro','triceps'],pressBar:['hombro','triceps abs'],lateral:['hombro','trapecio'],triceps:['triceps','hombro'],patada:['triceps','hombroP'],
remo1:['dorsal','trapecio biceps'],remoBar:['dorsal trapecio','biceps lumbar'],remoDb:['dorsal trapecio','biceps lumbar'],pullover:['dorsal','pecho triceps'],pajaros:['hombroP trapecio','lumbar'],
curlDb:['biceps','antebrazo'],curlBar:['biceps','antebrazo'],martillo:['biceps antebrazo',''],goblet:['cuad gluteo','abs isquio'],sentSilla:['cuad gluteo','isquio'],sentDb:['cuad gluteo','isquio'],
zancada:['gluteo cuad','isquio'],bulgara:['cuad gluteo','isquio'],pantorrilla:['gemelo',''],rdlDb:['isquio gluteo','lumbar'],rdlBar:['isquio gluteo','lumbar'],pmKb:['gluteo isquio','cuad lumbar'],
rdl1:['isquio gluteo','lumbar'],puente:['gluteo','isquio'],puente1:['gluteo','isquio abs'],swing:['gluteo isquio','lumbar abs'],escalador:['abs','hombro cuad'],plancha:['abs','oblicuo gluteo hombro'],
deadbug:['abs','oblicuo'],lateralP:['oblicuo','gluteo abs hombro'],birddog:['lumbar gluteo','abs hombro'],sumo:['gluteo cuad','isquio'],patadaG:['gluteo','isquio abs'],pressCer:['triceps','pecho hombro'],encog:['trapecio','antebrazo'],maleta:['oblicuo antebrazo','trapecio abs']};
const mus=(id,k)=>MAP[id][k].split(' ').filter(Boolean);
const B3={ok:false,load:null};
{
const PRONE=['flexSilla','flex','escalador','plancha','birddog','patadaG'],BACK=['dorsal','trapecio','isquio','gluteo','triceps','lumbar','hombroP','gemelo'],JUNTAS=['triceps','pullover'];
const SRC=/^http/.test(location.protocol)?'vendor/three.min.js':'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
let fem=false,ring,mono;let R,S,C,G,parts={},mats={},gear,scene={},raf=0,cur=null,yaw=.6,pit=.22,drag=null,playing=true,t0=0,tp=0,host=null;
B3.start=()=>B3.load||(B3.load=new Promise((ok,no)=>{const s=document.createElement('script');s.src=SRC;s.onload=()=>{try{init();B3.ok=true;ok()}catch(e){no(e)}};s.onerror=no;document.head.append(s)}));
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
function init(){
  R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  S=new THREE.Scene();C=new THREE.PerspectiveCamera(30,1,10,2000);
  S.add(new THREE.HemisphereLight(0xffffff,0x5a665a,.75));
  const k=new THREE.DirectionalLight(0xffffff,.8);k.position.set(90,220,150);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:20,far:500});k.shadow.bias=-.0015;S.add(k,k.target);
  const r=new THREE.DirectionalLight(0xffffff,.3);r.position.set(-120,90,-160);S.add(r);
  const lin=c=>new THREE.Color(c).convertSRGBToLinear(),M=(c,o={})=>new THREE.MeshStandardMaterial({color:lin(c),roughness:.62,metalness:.02,...o});
  mats={piel:M(0xb4bbb1),p:M(0x16c443,{emissive:lin(0x16c443),emissiveIntensity:.18}),s:M(0x7ccf90),negro:M(0x171a17,{roughness:.8}),verde:M(0x22c04a),acero:M(0x7d857c,{metalness:.5,roughness:.4}),madera:M(0xb08d57),mat:M(0x2f5a3c,{roughness:1})};
  const sg=new THREE.SphereGeometry(1,28,20);
  const ball=(g,x,y,z,a,b,c,m)=>{const o=new THREE.Mesh(sg,mats.piel);o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;g.add(o);if(m)(parts[m]=parts[m]||[]).push(o);return o};
  const seg=()=>{const g=new THREE.Group();g.matrixAutoUpdate=false;S.add(g);return g};
  G={t:seg(),h:seg(),ua:[seg(),seg()],fa:[seg(),seg()],th:[seg(),seg()],sh:[seg(),seg()],ft:[seg(),seg()]};
  const t=G.t; // x lateral, y hacia la cabeza, z hacia el frente
  ball(t,0,37,0,15.5,17,9.6);ball(t,0,18,0,11.6,17,8);ball(t,0,2,0,13.4,10.5,9.2);ball(t,0,50,-1,10,6,6.5);
  for(const d of[-1,1]){
    ball(t,d*7,41,5.4,7.9,6.6,5.4,'pecho');ball(t,d*10.2,31,-3.4,6.6,13.5,6.4,'dorsal');ball(t,d*5.4,46,-4.6,6.8,8.5,5.2,'trapecio');ball(t,d*3.4,15,-5.7,3,11,3.2,'lumbar');
    ball(t,d*9.2,17,2.2,3.5,9.5,5.6,'oblicuo');ball(t,d*6.6,-1,-6,7.4,8.4,6.8,'gluteo');
    for(const[y,s]of[[28,3.2],[21.5,3.2],[15,3.1],[8,3.4]])ball(t,d*3.2,y,6.4,3.1,s,2.5,'abs');
  }
  ball(G.h,0,3,0,4.9,8,4.9);ball(G.h,0,17,1.2,7.6,10,8.8);ball(G.h,0,15,9.6,1.5,2,1.6);mono=ball(G.h,0,23,-7.5,4.2,4.2,4.2);mono.visible=false;
  for(const i of[0,1]){
    const u=G.ua[i],f=G.fa[i],h=G.th[i],s=G.sh[i];
    ball(u,0,13,0,3.9,14,4);ball(u,0,2.5,1.9,5.9,7.6,5,'hombro');ball(u,0,2.5,-2.3,5.6,7.2,4.6,'hombroP');ball(u,0,15,2.1,3.6,8.2,3.3,'biceps');ball(u,0,14,-2.1,3.9,9.4,3.4,'triceps');ball(u,0,26,0,3.5,3.6,3.5);
    ball(f,0,9,0,3.9,10,3.7,'antebrazo');ball(f,0,17,0,2.6,9,2.5);ball(f,0,28,0,2.7,4.8,3.4);
    ball(h,0,17,0,6.4,20,6.6);ball(h,0,34.5,.6,4.7,5,4.8);ball(h,-2.6,16,2.8,4.4,16,4.6,'cuad');ball(h,2.6,17,2.8,4.4,16,4.6,'cuad');ball(h,-2.3,19,-3,3.9,14,4,'isquio');ball(h,2.3,19,-3,3.9,14,4,'isquio');
    ball(s,0,16,0,3.8,18,3.9);ball(s,-1.8,11,-2.4,3.3,10,3.5,'gemelo');ball(s,1.8,11,-2.4,3.3,10,3.5,'gemelo');ball(s,0,33,0,3,3.4,3);
    ball(G.ft[i],0,5,0,3.6,9,3).position.z=0;
  }
  const fl=new THREE.Mesh(new THREE.CircleGeometry(125,64),new THREE.ShadowMaterial({opacity:.32}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
  ring=new THREE.Mesh(new THREE.RingGeometry(118,119.5,80),new THREE.MeshBasicMaterial({color:0x22d34b,transparent:true,opacity:.35}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;S.add(ring);
  const c=R.domElement;c.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';
  c.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];try{c.setPointerCapture(e.pointerId)}catch{}});
  c.addEventListener('pointermove',e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.011;if(e.pointerType==='mouse')pit=Math.max(-.05,Math.min(1.2,pit+(e.clientY-drag[1])*.007));drag=[e.clientX,e.clientY];if(!raf)frame()});
  for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>drag=null);
}
const mk=(geo,m)=>{const o=new THREE.Mesh(geo,mats[m]);o.castShadow=true;return o};
const cyl=(r,l,m)=>mk(new THREE.CylinderGeometry(r,r,l,32),m); // eje y
function dumb(n,bar){ // eje y, con los discos reales
  const g=new THREE.Group(),L=bar?44:7;g.add(cyl(bar?2.4:2,2*L,'negro'));g.add(cyl(1.3,2*(L+(bar?20:16)),'acero'));
  for(const d of[-1,1]){const grip=cyl(bar?2.6:2.2,bar?8:4,'verde');grip.position.y=d*(L-(bar?6:3.5));g.add(grip);for(let i=0;i<n;i++){const p=cyl(11.5,3.4,'negro');p.position.y=d*(L+2.4+i*3.9);g.add(p)}const u=cyl(3,2,'verde');u.position.y=d*(L+1.8+n*3.9);g.add(u)}
  return g;
}
function bell(n){const g=new THREE.Group(),h=mk(new THREE.TorusGeometry(6,1.5,12,28,Math.PI),'negro');h.position.y=-1.5;g.add(h);for(const d of[-1,1]){const p=cyl(1.5,7,'negro');p.position.set(d*6,-5,0);g.add(p)}const b=cyl(7.5,3,'verde');b.position.y=-9;g.add(b);for(let i=0;i<Math.max(1,n);i++){const p=cyl(i<n?11.5:7,3.2,'negro');p.position.y=-12.4-i*3.7;g.add(p)}return g}
function ik(a,b,l,pole){const d=b.clone().sub(a),n=Math.max(.01,d.length()),u=d.clone().divideScalar(n),p=pole.clone().sub(u.clone().multiplyScalar(pole.dot(u)));if(p.lengthSq()<1e-6)p.set(0,0,1);p.normalize();return[a.clone().add(b).multiplyScalar(.5).add(p.clone().multiplyScalar(Math.sqrt(Math.max(0,l*l-n*n/4)))),p]}
const M4=()=>new THREE.Matrix4();
function put(g,o,y,z,len,nom,w=1){const Y=y.clone().normalize(),Z=z.clone().sub(Y.clone().multiplyScalar(z.dot(Y))).normalize(),X=Y.clone().cross(Z);g.matrix.copy(M4().makeBasis(X,Y,Z).scale(V(w,len/nom,w)).setPosition(o));g.matrixWorldNeedsUpdate=true}
const perp=(a,b,s)=>{const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||1;return V(s*y/d,s*x/d,0)};
function joints(e,P){
  const W=(p,z=0)=>V(p[0]-100,171-p[1],z),J={sh:[],ha:[],hip:[],ft:[],ap:[],lp:[]},eb=P.eb||-1,kb=P.kb||1,X=V(1),Z=V(0,0,1);
  if(P.v){ // vista frontal: mira hacia z
    const dy=P.h[1]-P.s[1],lean=Math.sqrt(Math.max(0,2500-dy*dy))*(dy<45?1:0);
    J.s=W(P.s,lean);J.h=W(P.h,-lean*.35);J.F=V(0,lean?-.75:0,lean?.6:1);J.L=X;
    [1,-1].forEach((d,i)=>{const m=x=>[100+d*(x[0]-100),x[1]];J.sh[i]=W(m([P.s[0]+17,P.s[1]+3]),lean);J.ha[i]=W(m(P.m),lean+(P.m[1]>85&&!lean?5:0));J.hip[i]=W(m([P.h[0]+8,P.h[1]]),-lean*.35);J.ft[i]=W(m(P.f),0);const q=perp([P.s[0]+17,P.s[1]+3],P.m,eb);q.x*=d;J.ap[i]=q;J.lp[i]=e.id==='sumo'?V(d,0,.55):Z});
    J.toe=e.id==='sumo'?[V(.7,0,.8),V(-.7,0,.8)]:[Z,Z];return J;
  }
  J.s=W(P.s);J.h=W(P.h);
  const u=J.s.clone().sub(J.h).normalize(),side=e.id==='lateralP',pr=PRONE.includes(e.id);
  if(side){J.F=Z;J.L=V(-u.y,u.x,0);if(J.L.y>0)J.L.negate();
    [1,-1].forEach((d,i)=>{const k=J.L.clone();J.sh[i]=J.s.clone().add(k.clone().multiplyScalar(d*15));J.hip[i]=J.h.clone().add(k.clone().multiplyScalar(d*7));J.ft[i]=W(P.f).add(V(0,d<0?7:0,0));J.lp[i]=Z});
    const el=V(J.sh[0].x-2,4,0);J.elb=[el,null];J.ha[0]=el.clone().add(V(0,0,26));J.ha[1]=J.sh[1].clone().add(V(6,49,0));J.ap=[Z.clone().negate(),V(1,0,-.3)];J.toe=[Z,Z];return J}
  J.F=V(u.y,-u.x,0);if(pr)J.F.negate();J.L=Z;
  const bar=e.eq==='bar',two=e.eq==='kb'||JUNTAS.includes(e.id),press=e.fam==='pushH',hw=two?4:bar?21:press?25:19,fw=['goblet','sentSilla','sentDb','pmKb','swing'].includes(e.id)?15:P.f2?7:10;
  [1,-1].forEach((d,i)=>{const m=i&&P.m2||P.m,f=i&&P.f2||P.f;
    J.sh[i]=W(P.s,d*(fem?14.5:17));J.hip[i]=W(P.h,d*8);J.ha[i]=W(m,d*(i&&P.m2?14:hw));J.ft[i]=W(f,d*fw);
    J.ap[i]=perp(P.s,m,eb);if(press||e.id==='pressSilla')J.ap[i].add(V(0,0,d*.7));J.lp[i]=perp(P.h,f,kb).add(V(0,0,fw===15?d*.3:0));
    if((e.id==='maleta'||e.id==='rdl1')&&i){J.ha[i]=W([P.s[0]+(e.id==='rdl1'?-6:4),P.s[1]+47],d*22)}
  });
  J.toe=J.ft.map((f,i)=>pr&&e.id!=='birddog'&&e.id!=='patadaG'?V(-.5,-.85,0):f.y<14?X:null);
  return J;
}
function pose(e,P){
  const J=joints(e,P),T=J.s.clone().sub(J.h),tl=T.length();
  const an_=fem?.84:1;put(G.t,J.h,T,J.F,tl,52,fem?.88:1);put(G.h,J.s,J.F===undefined?T:T.clone().normalize().add(J.F.clone().multiplyScalar(PRONE.includes(e.id)?-.05:.08)),J.F,1,1);
  for(const i of[0,1]){
    let el,p;if(J.elb&&J.elb[i]){el=J.elb[i];p=J.ap[i]}else[el,p]=ik(J.sh[i],J.ha[i],27,J.ap[i]);
    const a=el.clone().sub(J.sh[i]),b=J.ha[i].clone().sub(el),fr=p.clone().negate();put(G.ua[i],J.sh[i],a,fr,a.length(),26,an_);put(G.fa[i],el,b,fr,b.length(),26,an_);
    const[kn,q]=ik(J.hip[i],J.ft[i],36.5,J.lp[i]),c=kn.clone().sub(J.hip[i]),s=J.ft[i].clone().sub(kn);put(G.th[i],J.hip[i],c,q,c.length(),35,fem?.96:1);put(G.sh[i],kn,s,q,s.length(),35,fem?.88:1);
    const an=J.ft[i].clone();let toe=J.toe[i];if(toe&&toe.y===0&&e.id==='pantorrilla')toe=V(1,-Math.max(0,an.y-7)*.09,0);if(!toe)toe=q;put(G.ft[i],an.add(V(0,toe.y===0?-3.5:0,0)),toe,V(0,1,.001),1,1);
  }
  scene.move&&scene.move(J);return J;
}
function setup(e,n){
  if(gear)S.remove(gear);gear=new THREE.Group();S.add(gear);scene={};
  for(const k in parts){const m=mus(e.id,0).includes(k)?mats.p:mus(e.id,1).includes(k)?mats.s:mats.piel;parts[k].forEach(o=>o.material=m)}
  if(e.need==='mat'){const m=mk(new THREE.BoxGeometry(205,1.6,72),'mat');m.receiveShadow=true;m.castShadow=false;m.position.y=.3;gear.add(m)}
  if(e.ch!=null){const g=new THREE.Group(),x=e.ch-80,b=(w,h,d,X,Y,Z)=>{const o=mk(new THREE.BoxGeometry(w,h,d),'madera');o.position.set(X,Y,Z);o.receiveShadow=true;g.add(o)},bx=e.flip?19:-19;b(42,3,42,x,41,0);for(const i of[-1,1])for(const j of[-1,1])b(3,41,3,x+i*18,20,j*18);for(const j of[-1,1])b(3,46,3,x+bx,65,j*18);b(2.5,16,36,x+bx,78,0);gear.add(g)}
  const W=[];
  if(e.eq==='db2'||e.eq==='db1'){const c=e.eq==='db2'?2:1;for(let i=0;i<c;i++){const d=dumb(n);gear.add(d);W.push(d)}}
  if(e.eq==='bar')W.push(dumb(n,1)),gear.add(W[0]);
  if(e.eq==='kb')W.push(bell(n)),gear.add(W[0]);
  const q=(o,a)=>o.quaternion.setFromUnitVectors(V(0,1,0),a);
  scene.move=J=>{const mid=J.ha[0].clone().add(J.ha[1]).multiplyScalar(.5);
    if(e.eq==='bar'){W[0].position.copy(mid);q(W[0],e.a.v?V(1,0,0):V(0,0,1))}
    else if(e.eq==='kb'){W[0].position.copy(mid);const swing=e.id==='swing'||e.id==='pmKb';if(swing){const a=J.sh[0].clone().add(J.sh[1]).multiplyScalar(.5).sub(mid).normalize();q(W[0],a);W[0].rotateY(Math.PI/2)}else W[0].rotation.set(0,Math.PI/2,0)}
    else W.forEach((o,i)=>{o.position.copy(JUNTAS.includes(e.id)?mid:J.ha[i]);q(o,e.w==='v'?V(0,1,0):e.w==='o'?V(0,0,1):V(1,0,0))})};
  // encuadre con ambas posiciones
  const b=new THREE.Box3();for(const P of[e.a,e.b||e.a]){const J=joints(e,P);[...J.sh,...J.ha,...J.hip,...J.ft].forEach(p=>b.expandByPoint(p));b.expandByPoint(J.s.clone().add(J.s.clone().sub(J.h).normalize().multiplyScalar(30)))}
  b.expandByScalar(e.eq==='bw'?5:12);b.min.y=0;scene.c=b.getCenter(V());const z=b.getSize(V());scene.w=Math.hypot(z.x,z.z*.6);scene.h=z.y+8;
}
function pts(e){const A={...e.a},B={...(e.b||e.a)};for(const[k,j]of[['f2','f'],['m2','m']]){if(A[k]&&!B[k])B[k]=B[j];if(B[k]&&!A[k])A[k]=A[j]}return[A,B]}
function mix(e,t){const[A,B]=pts(e),P={v:A.v,eb:A.eb,kb:B.kb||A.kb};for(const k of['h','s','f','m','f2','m2'])if(A[k])P[k]=A[k].map((v,i)=>v+(B[k][i]-v)*t);return P}
function look(w,h){C.aspect=w/h;const f=Math.tan(C.fov*Math.PI/360),d=Math.max(scene.h/2/f,scene.w/2/f/C.aspect)*1.08+25;C.position.set(scene.c.x+d*Math.sin(yaw)*Math.cos(pit),scene.c.y+d*Math.sin(pit),scene.c.z+d*Math.cos(yaw)*Math.cos(pit));C.lookAt(scene.c);C.updateProjectionMatrix()}
const tilt=e=>PRONE.includes(e.id)&&e.need!=='mat'?.06:e.need==='mat'?.42:.2;
const views=e=>e.a.v?{frente:.35,espalda:Math.PI-.35,lado:1.35}:{frente:1.05,espalda:-.95,lado:.12};
const best=e=>views(e)[e.a.v?(BACK.includes(mus(e.id,0)[0])?'espalda':'frente'):BACK.includes(mus(e.id,0)[0])?'espalda':'frente'];
function frame(n=performance.now()){
  raf=0;if(!cur||!host||!host.isConnected||!host.clientWidth){host=null;return}
  if(playing)tp=n-t0;
  pose(cur,mix(cur,cur.b?(1-Math.cos(tp/3600*2*Math.PI))/2:0));look(host.clientWidth||300,host.clientHeight||300);R.render(S,C);
  if(playing&&cur.b||drag)raf=requestAnimationFrame(frame);
}
B3.mount=(h,e,n)=>{const same=cur===e;host=h;cur=e;setup(e,n);if(!same){yaw=best(e);pit=tilt(e);t0=performance.now();tp=0;playing=!!e.b&&!matchMedia('(prefers-reduced-motion:reduce)').matches}R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(h.clientWidth,h.clientHeight,false);h.replaceChildren(R.domElement);cancelAnimationFrame(raf);raf=0;frame()};
B3.view=v=>{if(!cur)return;yaw=views(cur)[v];if(!raf)frame()};
B3.toggle=()=>{playing=!playing;if(playing)t0=performance.now()-tp;if(!raf)frame();return playing};
B3.playing=()=>playing;
B3.fit=()=>{if(host&&host.isConnected){R.setSize(host.clientWidth,host.clientHeight,false);if(!raf)frame()}};
let TH={};
B3.tema=(t,f)=>{const k=t.p+f;if(k===B3.k)return;B3.k=k;fem=f;TH={};const l=c=>new THREE.Color(c).convertSRGBToLinear();mats.p.color=l(t.p);mats.p.emissive=l(t.p);mats.s.color=l(t.s);mats.verde.color=l(t.m);mats.mat.color=l(t.o);ring.material.color=new THREE.Color(t.g);mono.visible=f};
B3.thumb=(e)=>{if(TH[e.id])return TH[e.id];const o=[yaw,pit],hh=cur;yaw=best(e);pit=tilt(e);setup(e,1);pose(e,mix(e,e.b?1:0));R.setPixelRatio(1);R.setSize(150,150,false);look(150,150);R.render(S,C);TH[e.id]=R.domElement.toDataURL('image/png');[yaw,pit]=o;cur=null;return TH[e.id]};
B3.shot=(e,t,w,h)=>{yaw=best(e);pit=tilt(e);setup(e,1);pose(e,mix(e,t));R.setPixelRatio(1);R.setSize(w,h,false);look(w,h);R.render(S,C);return R.domElement.toDataURL()};
addEventListener('resize',()=>B3.ok&&B3.fit());
}

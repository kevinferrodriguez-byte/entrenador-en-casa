// Clases en video. min = duración aproximada según el título o la descripción del video
const CLASES={
pilates:{n:'Pilates',d:'Control, postura y abdomen con bajo impacto. Úsalo como sesión corta o en un día suave.',usa:'Colchoneta',v:[
 {id:'AoWXdZXZQd0',t:'Activa el centro del cuerpo',c:'embodied',min:15,l:'Principiante',f:'Abdomen'},
 {id:'6ePoWrTQJ3A',t:'Cuerpo completo desde cero',c:'Carlota Álvarez',min:20,l:'Principiante',f:'Todo el cuerpo'},
 {id:'GJmCLJkpJng',t:'Piernas y glúteos',c:'Gym Zen',min:20,l:'Principiante',f:'Piernas y glúteos'},
 {id:'wZ2NKSNqsRc',t:'Abdomen exprés',c:'feelthebalance, Alba González',min:10,l:'Todos',f:'Abdomen'},
 {id:'NKCMK28Y9Ec',t:'Postura y movilidad de espalda',c:'PilatesByAgos',min:30,l:'Todos',f:'Espalda'},
 {id:'UhTnecjUy5k',t:'Rutina completa',c:'María Plaza Carrasco',min:30,l:'Intermedio',f:'Todo el cuerpo'}]},
barre:{n:'Barré',d:'Mezcla ballet, pilates y fuerza: movimientos cortos y muchas repeticiones para piernas y glúteos.',usa:'Silla firme contra la pared, como barra',v:[
 {id:'zM0CXc-1TOw',t:'Primer contacto, cuerpo completo',c:'DeportesUncomo',min:25,l:'Principiante',f:'Todo el cuerpo'},
 {id:'h6EEEsKc8Ls',t:'Clase completa de 30 minutos',c:'Claire’s Barre',min:30,l:'Principiante',f:'Todo el cuerpo'},
 {id:'lQtUOW62MX4',t:'Con silla y mancuernas livianas',c:'Alee Zepeda Guizar',min:39,l:'Principiante',f:'Todo el cuerpo',x:'Usa las mancuernas vacías, de 2 kg.'},
 {id:'C-tm8CQh248',t:'Sin material',c:'KM Wellness',min:40,l:'Principiante',f:'Todo el cuerpo'},
 {id:'GGkRUqKZfd8',t:'Piernas y abdomen, más intensa',c:'Alessandra Pilates',min:30,l:'Intermedio',f:'Piernas y abdomen'},
 {id:'nDfVEMgvGbc',t:'Piernas en 10 minutos',c:'Aura Studio',min:10,l:'Todos',f:'Piernas y glúteos',x:'Video en inglés.'}]}};
const VID=Object.fromEntries(Object.entries(CLASES).flatMap(([k,c])=>c.v.map(v=>[v.id,{...v,k}])));
// Colores. "auto" usa fucsia si el perfil es de mujer y verde en los demás casos
const TEMAS={
 verde:{n:'Verde',g:'#22d34b',gd:'#0f3a1b',gt:'#d2f8da',m:'#14a336',p:'#16c443',s:'#7ccf90',o:'#0a5c20',bg:'#0a0c0a',pan:'#161a16',pan2:'#222822',ln:'#3b453b',mut:'#a9b3a8'},
 fucsia:{n:'Fucsia',g:'#ff6fb1',gd:'#48142e',gt:'#ffe0ed',m:'#d8408a',p:'#ff3f97',s:'#f5a9cb',o:'#8a1f55',bg:'#0f0a0d',pan:'#1d151a',pan2:'#2c2127',ln:'#4a3a43',mut:'#bcaeb6'},
 lila:{n:'Lila',g:'#b99aff',gd:'#2f2156',gt:'#ebe2ff',m:'#8b5cf6',p:'#9566ff',s:'#cbb8fb',o:'#4d2f94',bg:'#0c0a10',pan:'#18151f',pan2:'#262130',ln:'#413a4f',mut:'#b3adbf'},
 turquesa:{n:'Turquesa',g:'#34d9cc',gd:'#0c3a37',gt:'#d3faf6',m:'#119e94',p:'#15c2b5',s:'#8adcd5',o:'#0b5f59',bg:'#090c0c',pan:'#141a1a',pan2:'#202928',ln:'#384645',mut:'#a7b4b2'}};
const temaDe=p=>TEMAS[p&&p.color]||(p&&p.sexo==='m'?TEMAS.fucsia:TEMAS.verde);

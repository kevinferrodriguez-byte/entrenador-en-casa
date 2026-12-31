// Playlists públicas de Spotify. k = tipo/identificador
const MUSICA=[
 {k:'playlist/2BZlf53rIEhHxcyN2ztmTV',n:'Electrónica y reggaetón',c:'Filtr Éxitos',g:'Para pesas'},
 {k:'playlist/1nWX4Joo3evnicF1SUIwGq',n:'Puro reggaetón',c:'Jetlag.FM',g:'Para pesas'},
 {k:'playlist/3kM9kJ4x3PRk7oZUIEDAVN',n:'Reggaetón, dembow y techno',c:'uDiscover España',g:'Para pesas'},
 {k:'playlist/37i9dQZF1DX76Wlfdnj7AP',n:'Beast Mode',c:'Spotify',g:'Para pesas'},
 {k:'playlist/0dCFNQKkKKM3m7nLPeirvQ',n:'Pilates dinámico',c:'Spitz Aura Records',g:'Para pilates, barré y estirar'},
 {k:'playlist/4mfobAcyw052F12K4vwtoW',n:'Yoga y calma',c:'Endless Horizons',g:'Para pilates, barré y estirar'}];
// Convierte un enlace o URI de Spotify en tipo/identificador; null si no sirve
function leerSpotify(t){
  const m=/^\s*(?:https?:\/\/)?open\.spotify\.com\/(?:intl-[a-z]+\/)?(?:embed\/)?(playlist|album|artist|track|show)\/([A-Za-z0-9]{22})(?![A-Za-z0-9])/.exec(t)||/^\s*spotify:(playlist|album|artist|track|show):([A-Za-z0-9]{22})\s*$/.exec(t);
  return m?m[1]+'/'+m[2]:null;
}

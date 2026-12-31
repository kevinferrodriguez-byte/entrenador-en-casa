# Mi entrenador en casa

App web en español, pensada para celular, que arma una rutina semanal con un set ajustable 3 en 1 (mancuernas, barra y pesa rusa) y 8 discos de 2,5 kg.

- Rutina equilibrada: empuje, tirón, pierna, cadera y core
- Discos exactos por lado, solo con combinaciones posibles
- Versión más fácil, más difícil y cambio de ejercicio
- Calentamiento, estiramiento y temporizador de descanso
- Figura 3D animada con los músculos que trabaja cada ejercicio
- Color y énfasis de ejercicios según el perfil, siempre editables
- Sesión a pedido por grupo muscular
- Clases de pilates y barré en video (YouTube)
- Música con el reproductor de Spotify, preseleccionada o con tu propio enlace
- Racha con días de descanso protegidos, logros y récords personales
- Registro de peso, repeticiones y esfuerzo, con sugerencias de carga

## Ejecutar en tu computador

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

## Publicar la versión instalable (GitHub Pages)

1. En el repositorio: **Settings > Pages**.
2. En *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
3. En uno o dos minutos queda en `https://<usuario>.github.io/entrenador-en-casa/`.

Se instala desde el navegador y funciona sin internet, salvo videos y música. Los datos no se comparten con la versión de Streamlit: usa **Perfil > Copia de seguridad** para pasarlos.

## Publicar en Streamlit Community Cloud

1. Entra a https://share.streamlit.io con tu cuenta de GitHub.
2. Crea una app nueva y elige este repositorio y la rama `main`.
3. En archivo principal escribe `streamlit_app.py` y publica.

## Estructura

| Archivo | Contenido |
|---|---|
| `streamlit_app.py` | Une y muestra la app |
| `index.html` | Entrada para GitHub Pages |
| `app/sw.js`, `app/manifest.webmanifest` | Instalación y uso sin internet |
| `app/data.js` | Ejercicios, calentamiento y plantillas semanales |
| `app/logic.js` | Cargas, rutina y progresión |
| `app/clases.js` | Videos de pilates y barré, y colores |
| `app/musica.js` | Playlists de Spotify |
| `app/cuerpo.js` | Figura 3D y músculos de cada ejercicio (three.js) |
| `app/app.js` | Pantallas, temporizadores y guardado |
| `app/index.html` | Formulario y estilos |
| `tests/test_logica.js` | Pruebas: `node tests/test_logica.js` |

## Tus datos

El perfil y el historial se guardan solo en el navegador de cada persona. Si borras los datos del navegador, se pierden: usa **Perfil > Copia de seguridad**.

## Aviso

Guía general creada con inteligencia artificial. No reemplaza a un entrenador ni a un profesional de la salud.



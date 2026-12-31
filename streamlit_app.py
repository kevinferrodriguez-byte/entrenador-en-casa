"""Mi entrenador en casa: envuelve la app web (carpeta app/) en Streamlit."""
from pathlib import Path

import streamlit as st

APP = Path(__file__).parent / "app"


@st.cache_resource
def armar_pagina() -> str:
    """Une el HTML y sus scripts en un solo documento."""
    html = (APP / "index.html").read_text(encoding="utf-8")
    for nombre in ("data.js", "logic.js", "clases.js", "musica.js", "cuerpo.js", "app.js"):
        codigo = (APP / nombre).read_text(encoding="utf-8")
        html = html.replace(
            f'<script src="{nombre}"></script>', f"<script>\n{codigo}\n</script>"
        )
    return html


st.set_page_config(page_title="Mi entrenador en casa", page_icon="🏋️", layout="wide")

# La app ocupa toda la pantalla del celular
st.html(
    """<style>
    [data-testid="stHeader"], [data-testid="stToolbar"], footer {display: none !important}
    .stApp, [data-testid="stMain"] {background: #0a0c0a; overflow: hidden}
    .stMainBlockContainer, .block-container {padding: 0 !important; max-width: 100% !important}
    iframe {position: fixed; inset: 0; width: 100vw !important; height: 100vh !important;
            height: 100dvh !important; border: 0; z-index: 10}
    </style>"""
)
st.iframe(armar_pagina(), height=800)

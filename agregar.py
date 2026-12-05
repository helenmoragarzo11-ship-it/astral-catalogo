"""Agrega un diseño nuevo al catálogo de Astral (hace las imágenes y escribe la línea en data.js).

Uso (desde la carpeta catalogo/):
  python agregar.py FOTO_CAMISETA.png "Nombre del diseño" seccion [--plano DISENO_SOLO.png] [--nuevo] [--oscuro] [--precio "$49.000"] [--id mi-id]

  FOTO_CAMISETA : la camiseta puesta (mockup). Cuadrada de preferencia; si no, se centra sobre fondo crema.
  seccion       : frases | mesa | insignias | parejas | grinch | bebes  (o una que hayas creado en data.js)
  --plano       : el diseño solo, con fondo transparente (para el botón «Ver diseño solo»). Opcional.
  --nuevo       : le pone la etiqueta NUEVO y lo sube a «Lo nuevo».
  --oscuro      : el diseño solo es claro y se ve mejor sobre fondo oscuro.

Ejemplo:
  python agregar.py mockups/tamal.png "Me entamalo" mesa --plano disenos/tamal.png --nuevo

Necesita Pillow:  pip install pillow
"""
import argparse, re, sys, unicodedata
from pathlib import Path
from PIL import Image

AQUI = Path(__file__).resolve().parent
IMG = AQUI / "img"
CREMA = (239, 234, 224)


def slug(t):
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def cuadrar(im, lado):
    im = im.convert("RGBA")
    fondo = Image.new("RGBA", (lado, lado), CREMA + (255,))
    s = min(lado / im.width, lado / im.height)
    im = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.LANCZOS)
    fondo.alpha_composite(im, ((lado - im.width) // 2, (lado - im.height) // 2))
    return fondo.convert("RGB")


def main():
    for s in (sys.stdout, sys.stderr):  # la consola de Windows no siempre sabe de tildes
        try:
            s.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
    ap = argparse.ArgumentParser()
    ap.add_argument("foto")
    ap.add_argument("nombre")
    ap.add_argument("seccion")
    ap.add_argument("--plano")
    ap.add_argument("--nuevo", action="store_true")
    ap.add_argument("--oscuro", action="store_true")
    ap.add_argument("--precio")
    ap.add_argument("--id")
    a = ap.parse_args()

    datos = (AQUI / "data.js").read_text(encoding="utf-8")
    secciones = re.findall(r"\{\s*id:\s*'([a-z0-9-]+)',\s*titulo:", datos)
    if a.seccion not in secciones:
        sys.exit(f"La sección «{a.seccion}» no existe. Las que hay: {', '.join(secciones)}. "
                 "Para una nueva, agrégala primero en CATEGORIAS dentro de data.js.")
    ide = a.id or slug(a.nombre)
    if re.search(rf"P\('{re.escape(ide)}'", datos):
        sys.exit(f"Ya existe un diseño con el id «{ide}». Usa --id para otro nombre.")

    foto = Image.open(a.foto)
    cuadrar(foto, 1500).save(IMG / f"big-{ide}.webp", quality=86)
    cuadrar(foto, 900).save(IMG / f"tee-{ide}.webp", quality=86)
    if a.plano:
        p = Image.open(a.plano).convert("RGBA")
        bb = p.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
        if bb:
            p = p.crop(bb)
        p.thumbnail((720, 720), Image.LANCZOS)
        p.save(IMG / f"{ide}.webp", quality=88)

    ops = []
    if a.nuevo: ops.append("nuevo: true")
    if a.oscuro: ops.append("oscuro: true")
    if a.precio: ops.append(f"precio: '{a.precio}'")
    if not a.plano: ops.append("plano: null")
    nom = a.nombre.replace("\\", "\\\\").replace("'", "\\'")
    linea = f"  P('{ide}', '{nom}', '{a.seccion}'" + (", { " + ", ".join(ops) + " }" if ops else "") + "),\n"
    marca = "  /* ✦ AGREGAR NUEVOS DISEÑOS ARRIBA"
    if marca not in datos:
        sys.exit("No encontré la marca de «AGREGAR NUEVOS DISEÑOS» en data.js. Agrega la línea a mano:\n" + linea)
    (AQUI / "data.js").write_text(datos.replace(marca, linea + marca, 1), encoding="utf-8")
    print(f"Listo ✦ «{a.nombre}» quedó en la sección {a.seccion}. Abre index.html y refresca.")


if __name__ == "__main__":
    main()

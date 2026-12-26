"""Convierte los PNG de arte/salida en los WebP que usa la tienda (requiere Pillow)."""
import glob, os
from PIL import Image
for f in glob.glob('arte/salida/*.png'):
    n = os.path.basename(f)[:-4]
    im = Image.open(f)
    if n.endswith('-letras') or n.endswith('-grande'):
        im = im.crop(im.getbbox())
    im.thumbnail((1300, 1300))
    im.save(f'public/gorras/{n}.webp', quality=86, method=6)

# Asfalto en espejo vertical, para que se repita sin costura.
a = Image.open('arte/salida/asfalto.jpg').convert('RGB').crop((0, 0, 1440, 700))
t = Image.new('RGB', (1440, 1400))
t.paste(a, (0, 0))
t.paste(a.transpose(Image.Transpose.FLIP_TOP_BOTTOM), (0, 700))
t.save('public/arte/asfalto.webp', quality=45, method=6)

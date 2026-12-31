"""Fotoğrafları siteye hazırlar.

Kullanım:  python3 scripts/gorsel_hazirla.py KAYNAK.jpg ad [kırpma]
  ad      : public/assets/img/<ad>-<genişlik>.webp olarak kaydedilir
  kırpma  : isteğe bağlı oran, örn. 4:3 ya da 1:1 (ortadan kırpar)

Ne yapar:
  - Telefonun döndürme bilgisine göre fotoğrafı doğru yöne çevirir
  - Konum (GPS), cihaz ve tarih bilgilerini siler; dosyada yalnızca görüntü kalır
  - 800, 1200, 1600 ve 2000 piksel genişlikte WebP dosyaları üretir (kaynaktan büyük olanlar atlanır)
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

GENISLIKLER = [800, 1200, 1600, 2000]
HEDEF = Path(__file__).resolve().parent.parent / "public" / "assets" / "img"


def hazirla(kaynak, ad, oran=None):
    im = Image.open(kaynak)
    im = ImageOps.exif_transpose(im)          # doğru yön
    im = im.convert("RGB")                     # EXIF/GPS dahil bütün ek bilgiler düşer
    if oran:
        a, b = (float(x) for x in oran.split(":"))
        w, h = im.size
        if w / h > a / b:
            yeni = int(h * a / b); im = im.crop(((w - yeni) // 2, 0, (w - yeni) // 2 + yeni, h))
        else:
            yeni = int(w * b / a); im = im.crop((0, (h - yeni) // 2, w, (h - yeni) // 2 + yeni))
    uretilen = []
    for g in GENISLIKLER:
        if g > im.width and uretilen:
            break
        g2 = min(g, im.width)
        k = im.resize((g2, round(im.height * g2 / im.width)), Image.LANCZOS)
        yol = HEDEF / f"{ad}-{g}.webp"
        k.save(yol, "WEBP", quality=80, method=6)
        uretilen.append((g, yol.stat().st_size // 1024))
    print(ad, im.size, "->", ", ".join(f"{g}px {kb}KB" for g, kb in uretilen))
    return [g for g, _ in uretilen], im.size


if __name__ == "__main__":
    hazirla(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)

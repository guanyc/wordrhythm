#!/usr/bin/env python3
"""Strip the "WordRhythm" wordmark out of the 512 app icon and re-centre the
remaining mark (sound-bars cross + open book) inside the square.

Two passes:
1. the text band sits on a nearly flat blue field, so rows 330-400 are rebuilt
   from the clean rows above and below (per-column linear, feathered);
2. with the wordmark gone the mark sits 62px high, so everything is pushed down
   and the exposed top band is filled from a quadratic background model fitted
   to the untouched corners of the artwork.

Usage:
    python scripts/make-icon-notext.py
Outputs (out/brand/):
    icon-512-notext.png        clean square, text gone, mark centred
    icon-512-notext-asis.png   text gone, original framing (mark sits high)
    icon-notext-compare.png    original / as-is / re-centred
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out" / "brand"
SRC = OUT / "icon-512.png"

ICON_BBOX = (51, 51, 462, 461)   # 3px inside: drops the light AA rim
RADIUS_RATIO = 0.281
S = 512

BAND_TOP, BAND_BOT = 330, 400     # rows rebuilt (text ink lives in 341..390)
REF_A = (328, 338)                # clean rows above the text
REF_B = (400, 410)                # clean rows below the text
FEATHER = 4
SHIFT = 62                        # mark centre 194 -> 256


def rounded_mask(size, radius, ss=4) -> Image.Image:
    w, h = size
    m = Image.new("L", (w * ss, h * ss), 0)
    ImageDraw.Draw(m).rounded_rectangle(
        [0, 0, w * ss - 1, h * ss - 1], radius=radius * ss, fill=255)
    return m.resize((w, h), Image.LANCZOS)


def to_square(img: Image.Image) -> Image.Image:
    l, t, r, b = ICON_BBOX
    return img.crop((l, t, r, b)).resize((S, S), Image.LANCZOS).convert("RGB")


# --------------------------------------------------------------- 1. drop text
def strip_text(img: Image.Image) -> Image.Image:
    a = np.asarray(img).astype(np.float32)
    ref_a = a[REF_A[0]:REF_A[1]].mean(axis=0)
    ref_b = a[REF_B[0]:REF_B[1]].mean(axis=0)

    out = a.copy()
    span = BAND_BOT - BAND_TOP
    for y in range(BAND_TOP, BAND_BOT + 1):
        t = (y - BAND_TOP) / span
        fill = ref_a * (1 - t) + ref_b * t
        wgt = 1.0
        if y < BAND_TOP + FEATHER:
            wgt = (y - BAND_TOP) / FEATHER
        elif y > BAND_BOT - FEATHER:
            wgt = (BAND_BOT - y) / FEATHER
        out[y] = a[y] * (1 - wgt) + fill * wgt

    rng = np.random.default_rng(3)
    band = out[BAND_TOP:BAND_BOT + 1]
    band += rng.normal(0, 0.6, band.shape[:2])[..., None]
    out[BAND_TOP:BAND_BOT + 1] = band
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB")


# --------------------------------------------------- 2. background model + shift
def shape_mask(inset: int = 0) -> np.ndarray:
    m = rounded_mask((S, S), int(round(S * RADIUS_RATIO))).point(
        lambda v: 255 if v > 250 else 0)
    if inset:
        m = m.filter(ImageFilter.MinFilter(inset * 2 + 1))
    return np.asarray(m) > 250


def dewhite(a: np.ndarray, shape: np.ndarray) -> np.ndarray:
    """The artwork sits on a white key. Replace every pixel outside the rounded
    square with the colour of the nearest inside pixel, so shifting the image
    never drags white into the visible area."""
    out = a.copy()
    inner = shape_mask(3)
    idx = np.arange(S)
    for y in range(S):
        good = inner[y]
        if good.sum() < 8:
            continue
        bad = ~good
        if not bad.any():
            continue
        for c in range(3):
            vals = np.interp(idx, idx[good], a[y, good, c])
            out[y, bad, c] = vals[bad]
    return out


def recenter(img: Image.Image, shift: int = SHIFT) -> Image.Image:
    """Push the mark down by `shift`; the exposed top band is a mirrored copy of
    the rows just below it. The artwork's background is made of soft flat
    plateaus (it is not a clean gradient), so mirroring keeps their colours and
    shapes believable where a fitted gradient produced visible rectangles."""
    a = dewhite(np.asarray(img).astype(np.float32), shape_mask())
    # the artwork carries a light anti-aliased rim on its first/last rows; left
    # in place it turns into a hairline right at the mirror seam
    a[:4] = a[4]
    a[-4:] = a[-5]
    out = np.zeros_like(a)
    out[shift:] = a[:S - shift]
    for y in range(shift):
        out[y] = out[2 * shift - y]

    rng = np.random.default_rng(9)
    out[:shift] += rng.normal(0, 0.5, (shift, S))[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB")


if __name__ == "__main__":
    src = Image.open(SRC)
    # strip the wordmark in the source's own coordinate space, then crop
    clean = to_square(strip_text(src.convert("RGB")))
    clean.save(OUT / "icon-512-notext-flat.png")

    asis = clean.convert("RGBA")
    asis.putalpha(rounded_mask((S, S), int(round(S * RADIUS_RATIO))))
    asis.save(OUT / "icon-512-notext-asis.png")

    centred = recenter(clean).convert("RGBA")
    centred.putalpha(rounded_mask((S, S), int(round(S * RADIUS_RATIO))))
    centred.save(OUT / "icon-512-notext.png")

    # ready-made sizes for the X profile: 280 = the icon's size inside the
    # 1500x500 header, 560 = the same at 2x, 400 = X profile photo
    for px in (280, 400, 560):
        centred.resize((px, px), Image.LANCZOS).save(OUT / f"x-icon-{px}.png")

    before = src.convert("RGBA")
    before.putalpha(rounded_mask((S, S), int(round(S * RADIUS_RATIO))))
    pad = 26
    tiles = [before, asis, centred]
    cmp = Image.new("RGB", (S * len(tiles) + pad * (len(tiles) + 1), S + pad * 2),
                    (22, 26, 33))
    for i, t in enumerate(tiles):
        tile = Image.new("RGB", (S, S), (22, 26, 33))
        tile.paste(t, (0, 0), t)
        cmp.paste(tile, (pad + i * (S + pad), pad))
    cmp.save(OUT / "icon-notext-compare.png")
    print("saved", OUT)

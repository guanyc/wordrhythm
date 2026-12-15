#!/usr/bin/env python3
"""WordRhythm — X profile header, 1500x500, centred lockup.

Different composition from `make-x-header.py` (which is left text / right icon):
here the icon sits dead centre and enlarged, with a single line of type beneath
it — the layout that actually fills the 3:1 crop window X shows you on upload.

Uses `icon-512-notext.png` (wordmark already stripped from the artwork), so the
brand name appears exactly once, in the line below.

Usage:
    python scripts/make-x-header-centered.py
Outputs (out/brand/ + public/brand/):
    x-centered-1500x500.png            icon + "WordRhythm"
    x-centered-1500x500-tagline.png    icon + "Scripture for the rhythm of everyday life"
    x-centered-preview.png             desktop render + mobile-crop check
"""
from __future__ import annotations

import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / "public" / "brand"
OUT = ROOT / "out" / "brand"
SRC_ICON = OUT / "icon-512-notext.png"

W, H = 1500, 500

ICON_SIZE = 312
ICON_SIZE_SOLO = 380          # no type at all — the mark can take more room
GAP_ICON_TEXT = 34
# the whole lockup rides a touch above the geometric centre — a centred block
# of art always reads slightly low
LIFT = 6

WORDMARK_SIZE = 48
TAGLINE_SIZE = 34

TITLE_COLOR = (255, 255, 255)
TAGLINE_COLOR = (228, 238, 250)
TOP = (40, 104, 196)
BOTTOM = (18, 60, 140)
HALO = (150, 185, 245)

FONT = "/System/Library/Fonts/Helvetica.ttc"

WORDMARK = "WordRhythm"
TAGLINE = "Scripture for the rhythm of everyday life"


# ---------------------------------------------------------------- helpers
def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT, size)


def gradient(w: int, h: int, top, bottom) -> Image.Image:
    col = np.linspace(top, bottom, h).astype(np.uint8)
    arr = np.repeat(col[:, None, :], w, axis=1)
    return Image.fromarray(arr, "RGB")


def add_grain(img: Image.Image, amount: float = 0.9) -> Image.Image:
    arr = np.asarray(img).astype(np.float32)
    rng = np.random.default_rng(11)
    noise = rng.normal(0, amount, arr.shape[:2])[..., None]
    return Image.fromarray(np.clip(arr + noise, 0, 255).astype(np.uint8), "RGB")


def load_icon(px: int) -> Image.Image:
    """icon-512-notext.png is already cropped, rounded and transparent."""
    return Image.open(SRC_ICON).convert("RGBA").resize((px, px), Image.LANCZOS)


def halo_disc(radius: int, color, peak: int = 120, falloff: float = 1.6) -> Image.Image:
    R = radius
    ys, xs = np.mgrid[0:2 * R, 0:2 * R].astype(np.float32)
    d = np.sqrt((xs - R) ** 2 + (ys - R) ** 2)
    a = np.clip(1 - d / R, 0, 1) ** falloff * peak
    rgba = np.zeros((2 * R, 2 * R, 4), np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = color
    rgba[..., 3] = a.astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def outer_glow(icon: Image.Image, spread: int = 42, peak: int = 40,
               color=HALO, falloff: float = 1.15) -> Image.Image:
    """Glow that follows the icon's own rounded-square silhouette.

    A plain radial disc punches a circle behind a square mark, so the corners
    stay dark and the icon reads as a cut-out. Blurring the icon's alpha and
    subtracting the core keeps the light hugging the actual edge, which is what
    lifts the mark off a background this close to its own bottom colour.
    """
    pad = spread * 3
    w = icon.width + pad * 2
    m = Image.new("L", (w, w), 0)
    m.paste(icon.split()[3], (pad, pad))

    b = np.asarray(m.filter(ImageFilter.GaussianBlur(spread))).astype(np.float32) / 255.0
    c = np.asarray(m).astype(np.float32) / 255.0
    g = np.clip(b - c, 0, None)
    g = (g / max(float(g.max()), 1e-6)) ** falloff

    rgba = np.zeros((w, w, 4), np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = color
    rgba[..., 3] = np.clip(g * peak, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def drop_shadow(icon: Image.Image, blur: int = 26, alpha: float = 0.16,
                offset_y: int = 8) -> Image.Image:
    """Soft contact shadow from the icon's own alpha, L-mask + alpha_composite
    (pasting an RGBA image as its own mask overwrites the canvas alpha)."""
    pad = blur * 3
    canvas = Image.new("RGBA", (icon.width + pad * 2, icon.height + pad * 2), (0, 0, 0, 0))
    mask = icon.split()[3].point(lambda v: int(v * alpha))
    shadow = Image.new("RGBA", mask.size, (6, 22, 52, 255))
    shadow.putalpha(mask.filter(ImageFilter.GaussianBlur(blur)))
    canvas.alpha_composite(shadow, (pad, pad + offset_y))
    canvas.alpha_composite(icon, (pad, pad))
    return canvas


def fit_font(text: str, size: int, max_w: int) -> ImageFont.FreeTypeFont:
    while size > 12 and font(size).getbbox(text)[2] > max_w:
        size -= 1
    return font(size)


def build(line: str | None = None, size: int = WORDMARK_SIZE,
          color=TITLE_COLOR, icon_size: int = ICON_SIZE) -> Image.Image:
    canvas = add_grain(gradient(W, H, TOP, BOTTOM), 0.9).convert("RGBA")

    if line:
        f = fit_font(line, size, W - 160)
        bbox = f.getbbox(line)
        text_w, text_h = bbox[2] - bbox[0], bbox[3] - bbox[1]
        gap = GAP_ICON_TEXT
    else:
        f = bbox = None
        text_w = text_h = gap = 0

    block_h = icon_size + gap + text_h
    # a lockup with type reads low when geometrically centred, so it gets lifted;
    # a bare mark has no such bias and stays dead centre
    ink_top = (H - block_h) // 2 - (LIFT if line else 0)

    # ---- icon: glow, then the artwork
    cx = W // 2
    icon_cy = ink_top + icon_size // 2
    icon = load_icon(icon_size)
    glow = outer_glow(icon)
    canvas.alpha_composite(glow, (cx - glow.width // 2, icon_cy - glow.height // 2))
    canvas.alpha_composite(icon, (cx - icon_size // 2, ink_top))

    # ---- single line of type, optically centred on its ink box
    if line:
        draw = ImageDraw.Draw(canvas)
        tx = (W - text_w) // 2 - bbox[0]
        ty = ink_top + icon_size + gap - bbox[1]
        draw.text((tx, ty), line, font=f, fill=color)

    return canvas.convert("RGB")


def build_preview(header: Image.Image) -> Image.Image:
    PAD, SCALE = 44, 0.64
    dw, dh = int(W * SCALE), int(H * SCALE)
    crop_w = min(1000, W)
    cx0 = (W - crop_w) // 2
    mobile = header.crop((cx0, 0, cx0 + crop_w, H)).resize(
        (int(crop_w * SCALE), dh), Image.LANCZOS)

    pw = dw + PAD * 2
    ph = PAD + 30 + dh + 66 + 30 + mobile.height + PAD
    out = Image.new("RGB", (pw, ph), (20, 24, 31))
    d = ImageDraw.Draw(out)
    lbl = font(21)

    y = PAD
    d.text((PAD, y), "X header · 1500 × 500  (desktop / web)", font=lbl, fill=(146, 159, 176))
    y += 34
    out.paste(header.resize((dw, dh), Image.LANCZOS), (PAD, y))

    av = int(134 * SCALE)
    ax = PAD + int(18 * SCALE)
    ay = y + dh - int(72 * SCALE)
    d.ellipse([ax, ay, ax + av, ay + av], fill=(26, 31, 41), outline=(74, 85, 102), width=3)
    strip = load_icon(av - 8)
    out.paste(strip, (ax + 4, ay + 4), strip)

    y += dh + 66
    d.text((PAD, y), f"X mobile crop · centre {crop_w} × 500", font=lbl, fill=(146, 159, 176))
    y += 34
    out.paste(mobile, (PAD, y))
    d.rectangle([PAD, y, PAD + mobile.width - 1, y + mobile.height - 1],
                outline=(58, 68, 84), width=2)
    return out


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)

    variants = (
        (build(WORDMARK, WORDMARK_SIZE, TITLE_COLOR), "x-centered-1500x500.png"),
        (build(TAGLINE, TAGLINE_SIZE, TAGLINE_COLOR), "x-centered-1500x500-tagline.png"),
        (build(None, icon_size=ICON_SIZE_SOLO), "x-centered-1500x500-notext.png"),
    )
    for img, name in variants:
        img.save(OUT / name)
        if BRAND.exists():
            img.save(BRAND / name)

    build_preview(variants[0][0]).save(OUT / "x-centered-preview.png")

    fw = font(WORDMARK_SIZE)
    ft = font(TAGLINE_SIZE)
    block = ICON_SIZE + GAP_ICON_TEXT + fw.getbbox(WORDMARK)[3]
    print("wordmark w:", fw.getbbox(WORDMARK)[2], "| tagline w:", ft.getbbox(TAGLINE)[2])
    print("lockup h:", block, "| top margin:", (H - block) // 2 - LIFT,
          "| bottom margin:", H - ((H - block) // 2 - LIFT) - block)
    print("saved:", OUT)

#!/usr/bin/env python3
"""WordRhythm — X (Twitter) profile header, 1500x500, in the KJV feature-graphic style.

Same Azure-blue language as the Play feature graphics
(`KJV_CUV/cuv-screens/make_rvr_blue_feature_graphic.py`):
left wordmark + rule + tagline + subline, right the app icon with a soft halo.

Usage:
    python scripts/make-x-header.py
Outputs (out/brand/):
    x-header-1500x500.png        white wordmark (family default)
    x-header-1500x500-cyan.png   "Rhythm" in brand cyan
    x-header-preview.png         desktop + mobile-crop + avatar overlay check
"""
from __future__ import annotations

import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / "public" / "brand"
OUT = ROOT / "out" / "brand"
SRC_ICON = OUT / "icon-512-notext.png"   # wordmark stripped, mark centred

W, H = 1500, 500

# safe zone for X: phones crop the wide header toward the centre ~1000px,
# so the lockup keeps a 40px inner margin against that 250..1250 window
MARGIN_X = 290
ICON_TARGET = 280
ICON_RIGHT_EDGE = W - MARGIN_X

WORDMARK_SIZE = 100
WORDMARK_MAX_W = 640
TAGLINE_SIZE = 32
SUBLINE_SIZE = 26

TITLE_COLOR = (255, 255, 255)
CYAN = (84, 232, 219)
TAGLINE_COLOR = (234, 241, 251)
SUBLINE_COLOR = (169, 199, 242)
RULE_COLOR = (169, 199, 242)

TOP = (40, 104, 196)
BOTTOM = (18, 60, 140)
HALO = (150, 185, 245)

FONT = "/System/Library/Fonts/Helvetica.ttc"
ICON_BBOX = (48, 48, 465, 464)   # rounded-square artwork inside icon-512.png
ICON_RADIUS_RATIO = 0.281

WORDMARK = "WordRhythm"
TAGLINE = "Scripture for the rhythm of everyday life"
SUBLINE = "Read · Reflect · Listen · Grow"


# ---------------------------------------------------------------- helpers
def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT, size)


def gradient(w: int, h: int, top, bottom) -> Image.Image:
    col = np.linspace(top, bottom, h).astype(np.uint8)
    arr = np.repeat(col[:, None, :], w, axis=1)
    return Image.fromarray(arr, "RGB")


def add_grain(img: Image.Image, amount: float = 2.2) -> Image.Image:
    arr = np.asarray(img).astype(np.float32)
    rng = np.random.default_rng(11)
    noise = rng.normal(0, amount, arr.shape[:2])[..., None]
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, "RGB")


def rounded_mask(size, radius, ss=4) -> Image.Image:
    w, h = size
    m = Image.new("L", (w * ss, h * ss), 0)
    ImageDraw.Draw(m).rounded_rectangle(
        [0, 0, w * ss - 1, h * ss - 1], radius=radius * ss, fill=255)
    return m.resize((w, h), Image.LANCZOS)


def load_icon(px: int) -> Image.Image:
    """icon-512-notext.png is already cropped, rounded and transparent."""
    src = Image.open(SRC_ICON).convert("RGBA")
    return src.resize((px, px), Image.LANCZOS)


def halo_disc(radius: int, color, peak: int = 130, falloff: float = 1.6) -> Image.Image:
    R = radius
    ys, xs = np.mgrid[0:2 * R, 0:2 * R].astype(np.float32)
    d = np.sqrt((xs - R) ** 2 + (ys - R) ** 2)
    a = np.clip(1 - d / R, 0, 1) ** falloff * peak
    rgba = np.zeros((2 * R, 2 * R, 4), np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = color
    rgba[..., 3] = a.astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def draw_icon(canvas: Image.Image) -> tuple[int, int]:
    icon = load_icon(ICON_TARGET)
    cx = ICON_RIGHT_EDGE - ICON_TARGET // 2
    cy = H // 2
    R = int(ICON_TARGET * 0.70)
    canvas.alpha_composite(halo_disc(R, HALO), (cx - R, cy - R))
    canvas.alpha_composite(icon, (cx - ICON_TARGET // 2, cy - ICON_TARGET // 2))
    return cx, cy


def split_wordmark(canvas, x, y, color_head, color_tail):
    """Draw 'Word' + 'Rhythm' so the second half can carry the brand cyan."""
    f = font(WORDMARK_SIZE)
    d = ImageDraw.Draw(canvas)
    head, tail = "Word", "Rhythm"
    d.text((x, y), head, font=f, fill=color_head)
    d.text((x + f.getlength(head), y), tail, font=f, fill=color_tail)
    return f.getlength(WORDMARK), f.getbbox(head)[3]


def build(cyan_tail: bool) -> Image.Image:
    canvas = gradient(W, H, TOP, BOTTOM).convert("RGBA")
    canvas = add_grain(canvas.convert("RGB"), 0.9).convert("RGBA")
    draw_icon(canvas)
    draw = ImageDraw.Draw(canvas)

    wm_font = font(WORDMARK_SIZE)
    wm_w = wm_font.getbbox(WORDMARK)[2]
    assert wm_w <= WORDMARK_MAX_W, f"wordmark {wm_w}px too wide"

    # ---- vertical rhythm: centre the whole text block on the canvas
    wm_h = wm_font.getbbox(WORDMARK)[3]
    tag_font = font(TAGLINE_SIZE)
    sub_font = font(SUBLINE_SIZE)
    tag_h = tag_font.getbbox(TAGLINE)[3]
    sub_h = sub_font.getbbox(SUBLINE)[3]

    RULE_W, RULE_H = 132, 5
    GAP_WM_RULE = 17
    GAP_RULE_TAG = 24
    GAP_TAG_SUB = 17

    block_h = wm_h + GAP_WM_RULE + RULE_H + GAP_RULE_TAG + tag_h + GAP_TAG_SUB + sub_h
    ink_top = (H - block_h) // 2
    y = ink_top - wm_font.getbbox(WORDMARK)[1]

    # ---- wordmark
    if cyan_tail:
        split_wordmark(canvas, MARGIN_X, y, TITLE_COLOR, CYAN)
        draw = ImageDraw.Draw(canvas)
    else:
        draw.text((MARGIN_X, y), WORDMARK, font=wm_font, fill=TITLE_COLOR)

    # ---- rule
    rule_y = ink_top + wm_h + GAP_WM_RULE
    draw.rounded_rectangle(
        [MARGIN_X, rule_y, MARGIN_X + RULE_W, rule_y + RULE_H],
        radius=RULE_H // 2, fill=RULE_COLOR)

    # ---- tagline
    ty = rule_y + RULE_H + GAP_RULE_TAG - tag_font.getbbox(TAGLINE)[1]
    draw.text((MARGIN_X, ty), TAGLINE, font=tag_font, fill=TAGLINE_COLOR)

    # ---- subline
    sy = rule_y + RULE_H + GAP_RULE_TAG + tag_h + GAP_TAG_SUB - sub_font.getbbox(SUBLINE)[1]
    draw.text((MARGIN_X, sy), SUBLINE, font=sub_font, fill=SUBLINE_COLOR)

    return canvas.convert("RGB")


def build_preview(header: Image.Image) -> Image.Image:
    """Desktop render + X mobile crop, avatar drawn for overlap checking."""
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
    base = build(cyan_tail=False)
    cyan = build(cyan_tail=True)

    for img, name in ((base, "x-header-1500x500.png"),
                      (cyan, "x-header-1500x500-cyan.png")):
        img.save(OUT / name)
        if BRAND.exists():
            img.save(BRAND / name)

    prev = build_preview(base)
    prev.save(OUT / "x-header-preview.png")

    print("wordmark px:", font(WORDMARK_SIZE).getbbox(WORDMARK)[2])
    print("text right edge:", MARGIN_X + font(WORDMARK_SIZE).getbbox(WORDMARK)[2],
          "| tagline right:", MARGIN_X + font(TAGLINE_SIZE).getbbox(TAGLINE)[2],
          "| icon left:", ICON_RIGHT_EDGE - ICON_TARGET)
    print("saved:", OUT)

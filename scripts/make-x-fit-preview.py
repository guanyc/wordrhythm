#!/usr/bin/env python3
"""Show how the X header crop window (3:1) treats a square icon vs. a 1500x500.

Panel A reproduces the "white bars on both sides" you get when a square image is
uploaded; panel B shows the 1500x500 header filling the same window edge to edge.

Usage:
    python scripts/make-x-fit-preview.py
Output:
    out/brand/x-header-fit-check.png
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out" / "brand"
HEADER = OUT / "x-header-1500x500.png"
ICON = OUT / "x-icon-560.png"

PANEL_W, PANEL_H = 560, 187          # 3:1, same shape as X's crop window
PAD, GAP = 40, 44
AV = 64                              # avatar bubble, scaled down from X's 134

BG = (0, 0, 0)
INK = (231, 233, 234)
MUTED = (113, 118, 123)
ACCENT = (29, 155, 240)

CN = "/System/Library/Fonts/Hiragino Sans GB.ttc"
EN = "/System/Library/Fonts/Helvetica.ttc"


def cn_font(size, index=1):
    try:
        return ImageFont.truetype(CN, size, index=index)
    except OSError:
        return ImageFont.truetype(EN, size)


def en_font(size, index=1):
    return ImageFont.truetype(EN, size, index=index)


def rounded(img: Image.Image, radius: int) -> Image.Image:
    from PIL import ImageDraw as D
    m = Image.new("L", (img.width * 4, img.height * 4), 0)
    D.Draw(m).rounded_rectangle([0, 0, img.width * 4 - 1, img.height * 4 - 1],
                                radius=radius * 4, fill=255)
    out = img.convert("RGBA")
    out.putalpha(m.resize(img.size, Image.LANCZOS))
    return out


def avatar(size: int) -> Image.Image:
    ic = Image.open(ICON).convert("RGBA").resize((size, size), Image.LANCZOS)
    m = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(m).ellipse([0, 0, size * 4 - 1, size * 4 - 1], fill=255)
    ic.putalpha(m.resize((size, size), Image.LANCZOS))
    return ic


def panel_square_icon() -> Image.Image:
    """What X shows when a square image is dropped into the 3:1 window."""
    p = Image.new("RGB", (PANEL_W, PANEL_H), (255, 255, 255))
    side = PANEL_H
    ic = Image.open(ICON).convert("RGBA").resize((side, side), Image.LANCZOS)
    p.paste(ic, ((PANEL_W - side) // 2, 0), ic)
    return p


def panel_header() -> Image.Image:
    h = Image.open(HEADER).convert("RGB")
    return h.resize((PANEL_W, PANEL_H), Image.LANCZOS)


def build() -> Image.Image:
    CAP_H, GAP_AFTER = 32, 34
    BODY_H = AV // 2 + 30 + 22          # avatar overhang + name + handle
    block_h = CAP_H + PANEL_H + BODY_H + GAP_AFTER
    W = PAD * 2 + PANEL_W
    H = PAD + block_h * 2
    canvas = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(canvas)

    f_cap = cn_font(19, 1)
    f_note = cn_font(15, 1)
    f_name = en_font(17, 2)
    f_handle = en_font(14, 0)

    caps = [
        ("① 直接传方图标", "两侧留白（你截图里的样子）", False),
        ("② 传 1500×500", "3:1 完全吻合，满屏不裁切", True),
    ]

    y = PAD
    for title, note, is_header in caps:
        d.text((PAD, y), title, font=f_cap, fill=INK)
        d.text((PAD + f_cap.getlength(title) + 14, y + 3), note, font=f_note, fill=MUTED)
        y += CAP_H

        img = panel_header() if is_header else panel_square_icon()
        canvas.paste(img, (PAD, y))
        d.rectangle([PAD - 2, y - 2, PAD + PANEL_W + 1, y + PANEL_H + 1],
                    outline=ACCENT, width=2)

        ax, ay = PAD + 10, y + PANEL_H - AV // 2
        av = avatar(AV)
        d.ellipse([ax - 3, ay - 3, ax + AV + 3, ay + AV + 3], fill=BG)
        canvas.paste(av, (ax, ay), av)

        ty = ay + AV + 6
        d.text((PAD, ty), "WordRhythm", font=f_name, fill=INK)
        d.text((PAD, ty + 21), "@wordrhythm", font=f_handle, fill=MUTED)

        y += PANEL_H + BODY_H + GAP_AFTER

    canvas.save(OUT / "x-header-fit-check.png")
    return canvas


if __name__ == "__main__":
    im = build()
    print("saved", OUT / "x-header-fit-check.png", im.size)

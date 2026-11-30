import pathlib
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "img" / "og.png"
LOGO = ROOT / "img" / "logo.jpg"

W, H = 1200, 630
img = Image.new("RGB", (W, H), "#0B1220")
draw = ImageDraw.Draw(img)

# Subtle accent bar & card
draw.rectangle([0, 0, W, 10], fill="#38BDF8")
draw.rounded_rectangle([56, 56, W - 56, H - 56], radius=28, fill="#111B2E", outline="#253552", width=3)

if LOGO.exists():
    lg = Image.open(LOGO).convert("RGB").resize((140, 140))
    mask = Image.new("L", (140, 140), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, 140, 140], radius=24, fill=255)
    img.paste(lg, (104, 108), mask)

def font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/segoeui.ttf",
    ]
    for c in candidates:
        if pathlib.Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()

f_kicker = font(26, True)
f_title = font(56, True)
f_sub = font(30, False)
f_foot = font(24, True)

draw.text((274, 118), "GIASULAPTRINH.IO.VN", font=f_kicker, fill="#38BDF8")
draw.text((274, 162), "GIA SƯ LẬP TRÌNH", font=f_title, fill="#FFFFFF")
draw.text((104, 290), "Làm chủ C++ & Thuật toán — Ôn thi HSG Tin các cấp", font=f_sub, fill="#E2E8F0")
draw.text((104, 344), "29+ bài Wiki minh hoạ · 140+ bài chấm tự động 24/7", font=f_sub, fill="#94A3B8")
draw.text((104, 398), "Reels kiến thức · Trò chơi lập trình · Từ điển hàm C++", font=f_sub, fill="#94A3B8")

draw.rounded_rectangle([104, 476, 540, 536], radius=14, fill="#38BDF8")
draw.text((134, 491), "Xem demo & Test trình độ miễn phí", font=f_foot, fill="#0B1120")

img.save(OUT, format="PNG", optimize=True)
print("Saved", OUT, OUT.stat().st_size)

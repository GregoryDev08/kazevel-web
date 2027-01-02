import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OS_THEMES = r"c:\Users\gtipa\Documents\CarLauncher\KazevelOS\assets\themes"
CAR_PATH = r"c:\Users\gtipa\Documents\CarLauncher\KazevelOS\assets\kazevel_default.webp"
WEB_IMAGES = r"c:\Users\gtipa\Documents\CarLauncher\kazevel-web\public\images"
os.makedirs(WEB_IMAGES, exist_ok=True)

def load_font(size, bold=False):
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

def draw_headunit_screen(w=860, h=484, bg_name="bg_kazevel_dark.webp", light=False, title_tag="Kazevel OS"):
    bw, bh = 860, 484
    bg = Image.open(os.path.join(OS_THEMES, bg_name)).convert("RGB").resize((bw, bh), Image.Resampling.LANCZOS)
    canvas = bg.convert("RGBA")
    overlay = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)

    card_bg = (255, 255, 255, 226) if light else (14, 22, 36, 208)
    border = (203, 213, 225, 220) if light else (48, 66, 94, 200)
    fg = (15, 23, 42, 255) if light else (248, 250, 252, 255)
    muted = (71, 85, 105, 255) if light else (148, 163, 184, 255)
    accent = (2, 132, 199, 255) if light else (56, 189, 248, 255)
    emerald = (16, 185, 129, 255)

    # Top Liquid Glass Status Bar
    bar_w, bar_h = int(bw * 0.68), 34
    bx0 = (bw - bar_w) // 2
    by0 = 10
    d.rounded_rectangle([bx0, by0, bx0 + bar_w, by0 + bar_h], radius=17,
                        fill=(255, 255, 255, 215) if light else (24, 34, 52, 195),
                        outline=(15, 23, 42, 55) if light else (255, 255, 255, 110), width=1)
    d.rounded_rectangle([bx0 + 6, by0 + 5, bx0 + 42, by0 + bar_h - 5], radius=12,
                        fill=(15, 23, 42, 255) if light else (255, 255, 255, 245))
    d.text((bw // 2, by0 + 17), "19:24", fill=fg, font=load_font(15, True), anchor="mm")
    d.ellipse([bx0 + bar_w - 62, by0 + 13, bx0 + bar_w - 54, by0 + 21], fill=emerald)
    d.text((bx0 + bar_w - 30, by0 + 17), "GPS", fill=muted, font=load_font(10, True), anchor="mm")

    # Left Card: Map
    d.rounded_rectangle([18, 58, 272, 294], radius=16, fill=card_bg, outline=border, width=1)
    d.rounded_rectangle([26, 66, 264, 286], radius=12, fill=(224, 236, 246, 255) if light else (14, 24, 38, 255))
    for gx in range(56, 260, 44):
        d.line([(gx, 66), (gx - 10, 286)], fill=(196, 212, 228, 200) if light else (32, 48, 70, 200), width=2)
    for gy in range(96, 280, 42):
        d.line([(26, gy), (264, gy + 8)], fill=(196, 212, 228, 200) if light else (32, 48, 70, 200), width=2)
    route_pts = [(84, 256), (112, 210), (168, 178), (218, 108)]
    d.line(route_pts, fill=(2, 132, 199, 120), width=11)
    d.line(route_pts, fill=accent, width=5)
    d.polygon([(84, 244), (92, 264), (84, 258), (76, 264)], fill=(255, 255, 255, 255))
    d.ellipse([210, 100, 226, 116], fill=(239, 68, 68, 255), outline=(255, 255, 255, 255), width=2)
    d.rounded_rectangle([34, 74, 128, 98], radius=8, fill=(15, 23, 42, 210))
    d.text((81, 86), "Navegación", fill=(255, 255, 255, 255), font=load_font(11, True), anchor="mm")

    # Center Card: Vehicle
    d.rounded_rectangle([284, 58, 576, 412], radius=16, fill=card_bg, outline=border, width=1)
    d.text((302, 78), title_tag, fill=accent, font=load_font(13, True))
    d.text((558, 78), "21°C", fill=fg, font=load_font(13, True), anchor="ra")
    if os.path.exists(CAR_PATH):
        car = Image.open(CAR_PATH).convert("RGBA")
        cw = 264
        ch = int(car.height * cw / float(car.width))
        car = car.resize((cw, ch), Image.Resampling.LANCZOS)
        overlay.alpha_composite(car, (298, 215 - ch // 2 + 24))
    d.rounded_rectangle([365, 360, 495, 392], radius=12, fill=emerald)
    d.text((430, 376), "Modo Racing", fill=(255, 255, 255, 255), font=load_font(12, True), anchor="mm")

    # Right Card: Speedometer
    d.rounded_rectangle([588, 58, 842, 294], radius=16, fill=card_bg, outline=border, width=1)
    d.arc([638, 90, 792, 244], start=140, end=400, fill=(203, 213, 225, 190) if light else (51, 65, 85, 220), width=11)
    d.arc([638, 90, 792, 244], start=140, end=275, fill=accent, width=11)
    d.text((715, 162), "78", fill=fg, font=load_font(42, True), anchor="mm")
    d.text((715, 198), "km/h", fill=muted, font=load_font(13, True), anchor="mm")

    # Bottom Left: Media
    d.rounded_rectangle([18, 306, 272, 412], radius=16, fill=card_bg, outline=border, width=1)
    d.rounded_rectangle([32, 322, 86, 376], radius=10, fill=accent)
    d.text((100, 328), "Audio Bluetooth", fill=fg, font=load_font(14, True))
    d.text((100, 350), "Reproduciendo en ruta", fill=muted, font=load_font(11, False))
    d.rounded_rectangle([32, 388, 256, 394], radius=3, fill=(203, 213, 225, 180) if light else (51, 65, 85, 200))
    d.rounded_rectangle([32, 388, 152, 394], radius=3, fill=accent)

    # Bottom Right: Status
    d.rounded_rectangle([588, 306, 842, 412], radius=16, fill=card_bg, outline=border, width=1)
    d.text((606, 320), "ESTADO", fill=muted, font=load_font(11, True))
    d.text((606, 342), "Autonomía lista", fill=emerald, font=load_font(16, True))
    d.text((606, 372), "Viaje en curso · Seguimiento activo", fill=muted, font=load_font(11, False))

    # Unified Bottom Dock
    dock_w = 420
    dx0 = (bw - dock_w) // 2
    d.rounded_rectangle([dx0, 428, dx0 + dock_w, 472], radius=16, fill=card_bg, outline=border, width=1)
    items = ["Tel", "EQ", "Radio", "Música", "Apps", "Ajustes"]
    for i, lbl in enumerate(items):
        ix = dx0 + 38 + i * 68
        d.text((ix, 450), lbl, fill=fg, font=load_font(12, True), anchor="mm")

    d.rounded_rectangle([bw - 178, 430, bw - 98, 470], radius=14, fill=card_bg, outline=border, width=1)
    d.text((bw - 138, 450), "Celular", fill=fg, font=load_font(11, True), anchor="mm")
    d.rounded_rectangle([bw - 90, 430, bw - 18, 470], radius=14, fill=card_bg, outline=border, width=1)
    d.text((bw - 54, 450), "Garaje", fill=fg, font=load_font(11, True), anchor="mm")

    out = Image.alpha_composite(canvas, overlay).convert("RGB")
    if (w, h) != (bw, bh):
        out = out.resize((w, h), Image.Resampling.LANCZOS)
    return out

def frame_device(screen_rgb, bezel_pad=18, rad=26, bezel_col=(20, 26, 38)):
    sw, sh = screen_rgb.size
    fw, fh = sw + bezel_pad * 2, sh + bezel_pad * 2
    out = Image.new("RGBA", (fw, fh), (0, 0, 0, 0))
    d = ImageDraw.Draw(out)
    d.rounded_rectangle([0, 0, fw - 1, fh - 1], radius=rad, fill=bezel_col + (255,), outline=(100, 116, 139, 180), width=2)
    mask = Image.new("L", (sw, sh), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, sw - 1, sh - 1], radius=max(8, rad - bezel_pad // 2), fill=255)
    out.paste(screen_rgb.convert("RGBA"), (bezel_pad, bezel_pad), mask)
    return out

def main():
    # 1. Hero Ecosystem (1600x900)
    bg = Image.open(os.path.join(OS_THEMES, "bg_luxury_dark.webp")).convert("RGB").resize((1600, 900), Image.Resampling.LANCZOS)
    bg = bg.filter(ImageFilter.GaussianBlur(radius=3)).convert("RGBA")
    shade = Image.new("RGBA", (1600, 900), (6, 10, 18, 130))
    hero = Image.alpha_composite(bg, shade)

    hu = frame_device(draw_headunit_screen(920, 518, "bg_kazevel_dark.webp", False, "Kazevel OS"), 20, 28)
    hero.alpha_composite(hu, (110, 190))

    # Crisp smartphone beside head unit showing Kazevel Air controls
    pw, ph = 290, 580
    ph_scr = Image.new("RGB", (pw, ph), (10, 16, 27))
    pd = ImageDraw.Draw(ph_scr)
    pd.text((pw // 2, 54), "Kazevel Air", fill=(56, 189, 248), font=load_font(20, True), anchor="mm")
    pd.text((pw // 2, 82), "Conectado al vehículo", fill=(16, 185, 129), font=load_font(12, True), anchor="mm")
    tiles = [("Linterna", (245, 158, 11)), ("No Molestar", (99, 102, 241)),
             ("Buscar Cel", (239, 68, 68)), ("Timbre", (6, 182, 212)),
             ("Lectura Voz", (16, 185, 129)), ("Privacidad", (100, 116, 139))]
    for i, (lbl, col) in enumerate(tiles):
        r, c = i // 2, i % 2
        x0, y0 = 20 + c * 130, 128 + r * 126
        pd.rounded_rectangle([x0, y0, x0 + 118, y0 + 110], radius=16, fill=(21, 30, 46), outline=col, width=2)
        pd.ellipse([x0 + 16, y0 + 18, x0 + 28, y0 + 30], fill=col)
        pd.text((x0 + 16, y0 + 68), lbl, fill=(248, 250, 252), font=load_font(13, True))
    pd.rounded_rectangle([20, 514, pw - 20, 558], radius=14, fill=(14, 116, 144))
    pd.text((pw // 2, 536), "Viajes y Control", fill=(255, 255, 255), font=load_font(13, True), anchor="mm")
    phone = frame_device(ph_scr, 14, 34, (30, 41, 59))
    hero.alpha_composite(phone, (1140, 165))
    hero.convert("RGB").save(os.path.join(WEB_IMAGES, "hero_ecosystem.webp"), "WEBP", quality=86, method=6)

    # 2. In-Car Night & Day (1280x720)
    for light, fname, bg_n, tint_a in [
        (False, "in_car_night.webp", "bg_cyber_dark.webp", (4, 8, 16, 140)),
        (True, "in_car_day.webp", "bg_clean_light_light.webp", (235, 242, 248, 90)),
    ]:
        amb = Image.open(os.path.join(OS_THEMES, bg_n)).convert("RGB").resize((1280, 720), Image.Resampling.LANCZOS)
        amb = amb.filter(ImageFilter.GaussianBlur(radius=6)).convert("RGBA")
        amb = Image.alpha_composite(amb, Image.new("RGBA", (1280, 720), tint_a))
        dev = frame_device(draw_headunit_screen(980, 552, "bg_kazevel_light.webp" if light else "bg_kazevel_dark.webp", light, "Kazevel OS"),
                           22, 28, (226, 232, 240) if light else (17, 24, 39))
        amb.alpha_composite(dev, ((1280 - dev.width) // 2, (720 - dev.height) // 2))
        amb.convert("RGB").save(os.path.join(WEB_IMAGES, fname), "WEBP", quality=85, method=6)

    # 3. Multi-Device Showcase (1400x820)
    mb = Image.open(os.path.join(OS_THEMES, "bg_split_dark.webp")).convert("RGB").resize((1400, 820), Image.Resampling.LANCZOS).convert("RGBA")
    mb = Image.alpha_composite(mb, Image.new("RGBA", (1400, 820), (6, 10, 18, 120)))
    radio = frame_device(draw_headunit_screen(720, 405, "bg_kazevel_dark.webp", False, "Radio 9\""), 16, 24)
    tablet = frame_device(draw_headunit_screen(540, 304, "bg_luxury_light.webp", True, "Tablet"), 14, 22, (203, 213, 225))
    mb.alpha_composite(tablet, (790, 120))
    mb.alpha_composite(radio, (60, 220))
    small_ph = phone.resize((210, 415), Image.Resampling.LANCZOS)
    mb.alpha_composite(small_ph, (1080, 340))
    mb.convert("RGB").save(os.path.join(WEB_IMAGES, "multi_device_showcase.webp"), "WEBP", quality=85, method=6)

    print("GENERATED 4 crisp studio web showcases in kazevel-web/public/images/")

if __name__ == "__main__":
    main()

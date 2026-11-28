#!/usr/bin/env python3

from functools import lru_cache
from pathlib import Path
import math
import os
import subprocess
import wave

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFont, ImageOps
import imageio_ffmpeg


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
CAPTURES = ROOT / "build" / "showcase-captures"
OUT_DIR = PUBLIC / "assets" / "video"
VIDEO = OUT_DIR / "A-OS-Desktop-Showcase.mp4"
POSTER = OUT_DIR / "A-OS-Desktop-Showcase.jpg"
W, H, FPS = 1920, 1080, 30
TRANSITION_SECONDS = 0.46


def get_font(size, bold=False):
    windows = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
    options = [
        windows / ("segoeuivariable_static_display_semibold.ttf" if bold else "segoeuivariable_static_display.ttf"),
        windows / ("segoeuib.ttf" if bold else "segoeui.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    ]
    for path in options:
        if path.is_file():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


F18B = get_font(18, True)
F22 = get_font(22)
F24B = get_font(24, True)
F30 = get_font(30)
F36B = get_font(36, True)
F54B = get_font(54, True)
F68B = get_font(68, True)
F92B = get_font(92, True)
F116B = get_font(116, True)


def clamp(value, low=0.0, high=1.0):
    return max(low, min(high, value))


def smooth(value):
    value = clamp(value)
    return value * value * (3 - 2 * value)


def ease_out(value):
    value = clamp(value)
    return 1 - (1 - value) ** 4


def lerp(start, end, progress):
    return start + (end - start) * progress


def alpha(value):
    return round(clamp(value) * 255)


@lru_cache(maxsize=24)
def capture(name):
    path = CAPTURES / f"{name}.png"
    if not path.is_file():
        raise FileNotFoundError(f"Missing {path}. Run node scripts/capture-showcase.mjs first.")
    image = Image.open(path).convert("RGBA")
    if image.size != (W, H):
        image = image.resize((W, H), Image.Resampling.LANCZOS)
    return image


@lru_cache(maxsize=1)
def logo():
    image = Image.open(PUBLIC / "assets" / "icons" / "OS Logo.png").convert("RGBA")
    red, green, blue, _ = image.split()
    darkest = ImageChops.darker(ImageChops.darker(red, green), blue)
    image.putalpha(ImageOps.invert(darkest).point(lambda value: min(255, value * 6)))
    return image


@lru_cache(maxsize=1)
def pointer():
    image = Image.open(PUBLIC / "assets" / "cursors" / "cursor.png").convert("RGBA")
    image.thumbnail((46, 46), Image.Resampling.LANCZOS)
    return image


def fit_text(draw, text, max_width, preferred=68, minimum=42):
    for size in range(preferred, minimum - 1, -2):
        font = get_font(size, True)
        box = draw.textbbox((0, 0), text, font=font)
        if box[2] - box[0] <= max_width:
            return font
    return get_font(minimum, True)


def camera_view(image, scale, center):
    crop_w = W / scale
    crop_h = H / scale
    cx = clamp(center[0], crop_w / 2, W - crop_w / 2)
    cy = clamp(center[1], crop_h / 2, H - crop_h / 2)
    box = (
        round(cx - crop_w / 2),
        round(cy - crop_h / 2),
        round(cx + crop_w / 2),
        round(cy + crop_h / 2),
    )
    return image.crop(box).resize((W, H), Image.Resampling.LANCZOS)


def add_bottom_shade(frame, opacity=0.66, height=410):
    overlay = Image.new("RGBA", frame.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay, "RGBA")
    top = H - height
    for row in range(height):
        progress = row / max(1, height - 1)
        strength = smooth(progress) * opacity
        draw.line((0, top + row, W, top + row), fill=(2, 12, 18, alpha(strength)))
    frame.alpha_composite(overlay)


def add_pointer(frame, start, end, progress, click_at=0.62):
    move = smooth(progress)
    x = round(lerp(start[0], end[0], move))
    y = round(lerp(start[1], end[1], move))
    draw = ImageDraw.Draw(frame, "RGBA")
    click_delta = abs(progress - click_at)
    if click_delta < 0.13:
        ring = click_delta / 0.13
        radius = round(16 + ring * 28)
        draw.ellipse((x - radius, y - radius, x + radius, y + radius), outline=(87, 213, 238, alpha(1 - ring)), width=4)
    frame.alpha_composite(pointer(), (x, y))


def feature_caption(frame, scene, progress):
    enter = ease_out(progress / 0.20)
    leave = smooth((1 - progress) / 0.14)
    visible = min(enter, leave)
    if visible <= 0:
        return

    add_bottom_shade(frame)
    draw = ImageDraw.Draw(frame, "RGBA")
    side = scene.get("caption_side", "left")
    max_width = 860
    title = scene["title"]
    detail = scene["detail"]
    title_font = fit_text(draw, title, max_width, preferred=68)
    y = 786 + round((1 - enter) * 38)
    if side == "right":
        x = W - 88
        anchor = "ra"
        detail_anchor = "ra"
        pill_box = draw.textbbox((0, 0), scene["eyebrow"].upper(), font=F18B)
        pill_w = pill_box[2] - pill_box[0] + 28
        pill_x = x - pill_w
    else:
        x = 88
        anchor = "la"
        detail_anchor = "la"
        pill_box = draw.textbbox((0, 0), scene["eyebrow"].upper(), font=F18B)
        pill_w = pill_box[2] - pill_box[0] + 28
        pill_x = x

    draw.rounded_rectangle((pill_x, y - 42, pill_x + pill_w, y - 8), radius=7, fill=(232, 249, 253, alpha(0.96 * visible)))
    draw.text((pill_x + 14, y - 25), scene["eyebrow"].upper(), font=F18B, fill=(0, 102, 132, alpha(visible)), anchor="lm")
    draw.text((x + 3, y + 4), title, font=title_font, fill=(0, 10, 16, alpha(0.48 * visible)), anchor=anchor, stroke_width=5, stroke_fill=(0, 0, 0, alpha(0.32 * visible)))
    draw.text((x, y), title, font=title_font, fill=(255, 255, 255, alpha(visible)), anchor=anchor)
    draw.text((x, y + 82), detail, font=F24B, fill=(213, 230, 236, alpha(visible)), anchor=detail_anchor)


def brand_bars(frame, progress):
    draw = ImageDraw.Draw(frame, "RGBA")
    colors = [(10, 193, 185), (68, 142, 235), (57, 71, 191), (117, 63, 210)]
    width = round(lerp(0, 560, ease_out(progress)))
    start_x = W // 2 - 280
    for index, color in enumerate(colors):
        segment = width // 4
        left = start_x + index * 140
        draw.rectangle((left, 827, left + min(segment, 140), 835), fill=(*color, 255))


def intro_frame(t, duration):
    frame = Image.new("RGBA", (W, H), "#f5fafc")
    draw = ImageDraw.Draw(frame, "RGBA")
    enter = ease_out(t / 0.78)
    leave = smooth((duration - t) / 0.50)
    visible = min(enter, leave)

    panel = round(lerp(0, 530, ease_out(t / 0.92)))
    draw.rectangle((0, 0, panel, H), fill=(4, 35, 47, 255))
    draw.rectangle((W - panel // 2, 0, W, H), fill=(0, 151, 171, 255))

    icon = logo().copy()
    size = round(lerp(210, 268, enter))
    icon.thumbnail((size, size), Image.Resampling.LANCZOS)
    icon.putalpha(icon.getchannel("A").point(lambda value: round(value * visible)))
    frame.alpha_composite(icon, (W // 2 - icon.width // 2, round(lerp(270, 220, enter))))
    draw.text((W // 2, 606), "A-OS Desktop", font=F92B, fill=(8, 29, 41, alpha(visible)), anchor="mm")
    draw.text((W // 2, 698), "4.0", font=F54B, fill=(0, 133, 165, alpha(visible)), anchor="mm")
    draw.text((W // 2, 764), "A cleaner, more personal desktop.", font=F30, fill=(75, 103, 118, alpha(visible)), anchor="mm")
    brand_bars(frame, (t - 0.32) / 0.92)
    return frame


def statement_frame(scene, t):
    duration = scene["duration"]
    progress = clamp(t / duration)
    enter = ease_out(progress / 0.28)
    leave = smooth((1 - progress) / 0.22)
    visible = min(enter, leave)
    dark = scene.get("dark", False)
    background = "#052733" if dark else "#f4fafc"
    foreground = (244, 251, 253) if dark else (8, 35, 47)
    muted = (150, 204, 217) if dark else (77, 107, 120)
    frame = Image.new("RGBA", (W, H), background)
    draw = ImageDraw.Draw(frame, "RGBA")

    accent = round(lerp(0, W * 0.44, smooth((progress - 0.05) / 0.50)))
    draw.rectangle((0, 0, accent, 9), fill=(24, 188, 194, 255))
    draw.rectangle((W - accent * 0.58, H - 9, W, H), fill=(75, 105, 224, 255))

    x = round(lerp(160, 210, enter))
    draw.text((x, 318), "A-OS 4.0", font=F22, fill=(*muted, alpha(visible)), anchor="la")
    lines = scene["text"].split("\n")
    for index, line in enumerate(lines):
        draw.text((x, 410 + index * 126), line, font=F116B, fill=(*foreground, alpha(visible)), anchor="la")
    if scene.get("subtext"):
        draw.text((x + 4, 410 + len(lines) * 126 + 30), scene["subtext"], font=F30, fill=(*muted, alpha(visible)), anchor="la")
    return frame


def ui_frame(scene, t):
    progress = clamp(t / scene["duration"])
    camera_progress = smooth(progress)
    start_center = scene.get("start_center", (W / 2, H / 2))
    end_center = scene.get("end_center", start_center)
    center = (
        lerp(start_center[0], end_center[0], camera_progress),
        lerp(start_center[1], end_center[1], camera_progress),
    )
    scale = lerp(scene.get("start_scale", 1.0), scene.get("end_scale", 1.08), camera_progress)
    frame = camera_view(capture(scene["capture"]), scale, center)
    feature_caption(frame, scene, progress)
    if scene.get("cursor_start") and scene.get("cursor_end"):
        add_pointer(frame, scene["cursor_start"], scene["cursor_end"], clamp((progress - 0.08) / 0.72), scene.get("click_at", 0.62))
    return frame


def end_frame(t, duration):
    frame = Image.new("RGBA", (W, H), "#061d28")
    draw = ImageDraw.Draw(frame, "RGBA")
    enter = ease_out(t / 0.70)
    leave = smooth((duration - t) / 0.58)
    visible = min(enter, leave)
    draw.rectangle((0, H - 12, round(W * smooth(t / 1.2)), H), fill=(24, 188, 194, 255))
    icon = logo().copy()
    icon.thumbnail((206, 206), Image.Resampling.LANCZOS)
    icon.putalpha(icon.getchannel("A").point(lambda value: round(value * visible)))
    frame.alpha_composite(icon, (W // 2 - icon.width // 2, 180))
    draw.text((W // 2, 510), "Make it yours.", font=F92B, fill=(247, 252, 253, alpha(visible)), anchor="mm")
    draw.text((W // 2, 614), "A-OS Desktop 4.0", font=F36B, fill=(102, 218, 232, alpha(visible)), anchor="mm")
    draw.text((W // 2, 728), "aapps2025a-hue.github.io/A-OS-Desktop", font=F24B, fill=(183, 210, 220, alpha(visible)), anchor="mm")
    return frame


SCENES = [
    {"type": "intro", "duration": 3.1},
    {"type": "statement", "duration": 2.4, "dark": True, "text": "A desktop,\nredesigned around you.", "subtext": "Clearer. Calmer. More useful."},
    {"type": "ui", "capture": "01-desktop", "duration": 4.2, "eyebrow": "NEW WIDGETS", "title": "Useful at a glance.", "detail": "Live weather, time and actions in a cleaner layout.", "end_center": (1630, 260), "end_scale": 1.15},
    {"type": "ui", "capture": "02-search", "duration": 3.5, "eyebrow": "SYS SEARCH", "title": "Find it. Open it.", "detail": "Apps, files and actions appear exactly where you need them.", "end_center": (470, 750), "end_scale": 1.10, "cursor_start": (1000, 900), "cursor_end": (315, 1015)},
    {"type": "ui", "capture": "03-quick-settings", "duration": 3.5, "eyebrow": "QUICK SETTINGS", "title": "Your controls, closer.", "detail": "Move network, Bluetooth and battery controls into your order.", "caption_side": "right", "end_center": (1510, 760), "end_scale": 1.12, "cursor_start": (1160, 900), "cursor_end": (1510, 1016)},
    {"type": "statement", "duration": 2.2, "text": "Move it.\nShape it. Make it yours.", "subtext": "A taskbar that adapts to the way you work."},
    {"type": "ui", "capture": "06-taskbar-wide", "duration": 3.8, "eyebrow": "TASKBAR", "title": "Put everything in place.", "detail": "Drag apps and controls, resize the bar, and choose a layout.", "end_center": (960, 865), "end_scale": 1.12, "cursor_start": (1360, 910), "cursor_end": (840, 1016)},
    {"type": "ui", "capture": "07-windows", "duration": 3.8, "eyebrow": "REAL APPS", "title": "Work without losing context.", "detail": "Files and Settings stay movable, focused and familiar.", "end_center": (1120, 500), "end_scale": 1.08, "cursor_start": (1460, 900), "cursor_end": (1110, 430)},
    {"type": "ui", "capture": "08-store", "duration": 3.6, "eyebrow": "A-STORE", "title": "Discover what is next.", "detail": "Install and manage apps from one place.", "end_center": (1110, 540), "end_scale": 1.08, "cursor_start": (1490, 900), "cursor_end": (1120, 560)},
    {"type": "ui", "capture": "09-filedrop", "duration": 3.6, "eyebrow": "FILEDROP", "title": "Send files anywhere.", "detail": "Share between A-OS, Windows and Mac from the browser.", "end_center": (1050, 560), "end_scale": 1.09, "cursor_start": (1460, 900), "cursor_end": (1030, 610)},
    {"type": "ui", "capture": "05-openbox", "duration": 3.0, "eyebrow": "OPENBOX", "title": "Desktop commands, built in.", "detail": "Files, Terminal and session controls stay one click away.", "caption_side": "right", "end_center": (300, 220), "end_scale": 1.08, "cursor_start": (430, 180), "cursor_end": (95, 20)},
    {"type": "statement", "duration": 2.0, "dark": True, "text": "Fast. Familiar. Ready.", "subtext": "This is A-OS Desktop 4.0."},
    {"type": "end", "duration": 3.2},
]


def scene_frame(index, local):
    scene = SCENES[index]
    if scene["type"] == "intro":
        return intro_frame(local, scene["duration"])
    if scene["type"] == "statement":
        return statement_frame(scene, local)
    if scene["type"] == "end":
        return end_frame(local, scene["duration"])
    return ui_frame(scene, local)


def locate(position):
    elapsed = 0.0
    for index, scene in enumerate(SCENES):
        if position < elapsed + scene["duration"] or index == len(SCENES) - 1:
            return index, max(0.0, position - elapsed)
        elapsed += scene["duration"]
    raise RuntimeError("No showcase scene found.")


def render(position):
    index, local = locate(position)
    current = scene_frame(index, local)
    if index > 0 and local < TRANSITION_SECONDS:
        previous_scene = SCENES[index - 1]
        previous = scene_frame(index - 1, max(0.0, previous_scene["duration"] - TRANSITION_SECONDS + local))
        blend = smooth(local / TRANSITION_SECONDS)
        current = Image.blend(previous.convert("RGBA"), current.convert("RGBA"), blend)
        draw = ImageDraw.Draw(current, "RGBA")
        line_x = round(W * blend)
        draw.rectangle((line_x - 2, 0, line_x + 2, H), fill=(100, 224, 235, alpha(1 - abs(0.5 - blend) * 1.7)))
    return current


def make_audio(path, seconds):
    sample_rate = 48000
    bpm = 96.0
    beat = 60.0 / bpm
    chords = [
        (130.81, 164.81, 196.00, 246.94),
        (110.00, 146.83, 174.61, 220.00),
        (87.31, 130.81, 164.81, 196.00),
        (98.00, 146.83, 185.00, 220.00),
    ]
    scene_marks = []
    elapsed = 0.0
    for scene in SCENES:
        scene_marks.append(elapsed)
        elapsed += scene["duration"]

    with wave.open(str(path), "wb") as output:
        output.setparams((2, 2, sample_rate, 0, "NONE", "not compressed"))
        frames = bytearray()
        for index in range(int(seconds * sample_rate)):
            t = index / sample_rate
            chord_index = int(t / (beat * 4)) % len(chords)
            chord = chords[chord_index]
            fade = min(1.0, t / 1.5, (seconds - t) / 1.8)
            pad = sum(math.sin(2 * math.pi * frequency * t + order * 0.44) for order, frequency in enumerate(chord)) / len(chord)

            eighth = beat / 2
            step = int(t / eighth)
            step_phase = t % eighth
            note = chord[step % len(chord)] * 2
            pluck = math.sin(2 * math.pi * note * t) * math.exp(-step_phase * 9.0)

            beat_phase = t % beat
            kick_frequency = 72 - 26 * min(1.0, beat_phase / 0.16)
            kick = math.sin(2 * math.pi * kick_frequency * beat_phase) * math.exp(-beat_phase * 14)
            bass = math.sin(2 * math.pi * chord[0] * t) * (0.65 + 0.35 * math.cos(2 * math.pi * t / (beat * 2)))

            accent = 0.0
            for mark in scene_marks:
                delta = t - mark
                if 0 <= delta < 0.42:
                    accent += (math.sin(2 * math.pi * 740 * delta) + 0.45 * math.sin(2 * math.pi * 1110 * delta)) * math.exp(-delta * 12)

            core = pad * 0.070 + pluck * 0.035 + kick * 0.055 + bass * 0.030 + accent * 0.035
            shimmer = math.sin(2 * math.pi * chord[2] * 2 * t) * 0.008
            left = core + shimmer
            right = core - shimmer
            frames.extend(int(max(-1, min(1, left * fade)) * 32767).to_bytes(2, "little", signed=True))
            frames.extend(int(max(-1, min(1, right * fade)) * 32767).to_bytes(2, "little", signed=True))
        output.writeframes(frames)


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    missing = [scene["capture"] for scene in SCENES if scene["type"] == "ui" and not (CAPTURES / f"{scene['capture']}.png").is_file()]
    if missing:
        raise SystemExit("Missing real A-OS captures. Run: node scripts/capture-showcase.mjs")

    seconds = sum(scene["duration"] for scene in SCENES)
    total_frames = round(seconds * FPS)
    silent = OUT_DIR / ".showcase-video.mp4"
    audio = OUT_DIR / ".showcase-audio.wav"
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    command = [
        ffmpeg, "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(silent)
    ]
    encoder = subprocess.Popen(command, stdin=subprocess.PIPE)
    poster_saved = False
    for number in range(total_frames):
        position = number / FPS
        frame = render(position)
        fade = min(1.0, position / 0.32, (seconds - position) / 0.62)
        if fade < 1:
            frame = ImageEnhance.Brightness(frame).enhance(max(0.0, fade))
        if not poster_saved and position >= 7.6:
            frame.convert("RGB").save(POSTER, quality=95, subsampling=0, optimize=True)
            poster_saved = True
        encoder.stdin.write(frame.convert("RGB").tobytes())
        if number % (FPS * 5) == 0:
            print(f"Rendered {position:.0f}/{seconds:.0f}s", flush=True)
    encoder.stdin.close()
    if encoder.wait() != 0:
        raise SystemExit("Video encoder failed.")

    make_audio(audio, seconds)
    subprocess.run([
        ffmpeg, "-y", "-i", str(silent), "-i", str(audio), "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-shortest", "-movflags", "+faststart", str(VIDEO)
    ], check=True)
    silent.unlink(missing_ok=True)
    audio.unlink(missing_ok=True)
    print(f"Rendered {seconds:.1f} seconds at {W}x{H}")
    print(VIDEO)
    print(POSTER)


if __name__ == "__main__":
    main()

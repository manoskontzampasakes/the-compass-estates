import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

/**
 * Build logo assets from assets/logo-source.png (official artwork).
 * Removes white background and generates dark/light PNG variants + icons.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "assets/logo-source.png");
if (!existsSync(src)) {
  console.error("Missing assets/logo-source.png");
  process.exit(1);
}

const py = `
from PIL import Image
import numpy as np
from pathlib import Path

src = Image.open(${JSON.stringify(src)}).convert("RGBA")
arr = np.array(src).astype(np.float32)
r, g, b = arr[:,:,0], arr[:,:,1], arr[:,:,2]
lum = 0.299*r + 0.587*g + 0.114*b
is_red = (r > 140) & (r > g + 40) & (r > b + 40) & (g < 120)
is_dark = (lum < 90) & ~is_red
is_bg = (r > 235) & (g > 235) & (b > 235) & ~is_red
soft = (r > 200) & (g > 200) & (b > 200) & ~is_bg & ~is_red & ~is_dark

alpha = np.full_like(r, 255.0)
alpha[is_bg] = 0
alpha[soft] = np.clip((255 - lum[soft]) / 55.0 * 255.0, 0, 255)
out = arr.copy(); out[:,:,3] = alpha

mask = out[:,:,3] > 10
ys, xs = np.where(mask)
pad = 8
cropped = out[max(0,ys.min()-pad):ys.max()+pad+1, max(0,xs.min()-pad):xs.max()+pad+1].astype(np.uint8)
logo_dark = Image.fromarray(cropped, "RGBA")

# Light variant: dark↔white, keep red
la = cropped.astype(np.float32)
lr, lg, lb, aa = la[:,:,0], la[:,:,1], la[:,:,2], la[:,:,3]
llum = 0.299*lr + 0.587*lg + 0.114*lb
l_red = (lr > 140) & (lr > lg + 40) & (lr > lb + 40) & (lg < 120) & (aa > 10)
l_dark = (llum < 90) & ~l_red & (aa > 10)
l_white = (llum > 200) & ~l_red & (aa > 10)
light = la.copy()
light[l_dark, 0:3] = 255
light[l_white, 0] = 27; light[l_white, 1] = 31; light[l_white, 2] = 36
logo_light = Image.fromarray(light.astype(np.uint8), "RGBA")

def save_w(im, path, width):
  h = int(im.height * width / im.width)
  im.resize((width, h), Image.Resampling.LANCZOS).save(path, "PNG", optimize=True)
  print("wrote", path, width, "x", h)

Path("public/images").mkdir(parents=True, exist_ok=True)
save_w(logo_dark, "public/images/logo.png", 1400)
save_w(logo_light, "public/images/logo-light.png", 1400)

# Mark: crop through last red column + small pad
full = np.array(Image.open("public/images/logo.png").convert("RGBA"))
fr, fg, fb, fa = [full[:,:,i].astype(int) for i in range(4)]
is_red2 = (fr>140)&(fr>fg+40)&(fr>fb+40)&(fg<120)&(fa>20)
rx = np.where(is_red2.any(axis=0))[0]
mark_end = int(rx.max() + 14)
mark = Image.open("public/images/logo.png").convert("RGBA").crop((0,0,mark_end,full.shape[0]))
ma = np.array(mark); m = ma[:,:,3] > 10
ys, xs = np.where(m)
mark = mark.crop((max(0,xs.min()-2), max(0,ys.min()-2), min(mark.width,xs.max()+3), min(mark.height,ys.max()+3)))
mark.save("public/images/logo-mark.png")

side = max(mark.size) + 48
icon = Image.new("RGBA", (side, side), (0,0,0,0))
icon.paste(mark, ((side-mark.width)//2, (side-mark.height)//2), mark)
icon.resize((512,512), Image.Resampling.LANCZOS).save("public/icon.png")
icon.resize((512,512), Image.Resampling.LANCZOS).save("src/app/icon.png")
icon.resize((180,180), Image.Resampling.LANCZOS).save("public/apple-touch-icon.png")

# Lightweight SVG shells (PNG is the source of truth for raster fidelity)
for name in ("logo", "logo-light", "logo-mark"):
  png = Image.open(f"public/images/{name}.png")
  writeFile = open(f"public/images/{name}.svg", "w")
  writeFile.write(f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="{png.width}" height="{png.height}" viewBox="0 0 {png.width} {png.height}">
  <image href="{name}.png" width="{png.width}" height="{png.height}"/>
</svg>
''')
  writeFile.close()
  print("wrote public/images/%s.svg" % name)
print("done")
`;

execFileSync("python3", ["-c", py], { cwd: root, stdio: "inherit" });

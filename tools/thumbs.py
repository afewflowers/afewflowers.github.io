"""產生相簿用的小縮圖：thumbs/work-<id>.webp（寬 600px）。
新增作品照片後執行一次：python tools/thumbs.py
"""
import glob
import os

from PIL import Image, ImageOps

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, "thumbs")
os.makedirs(out, exist_ok=True)

for path in sorted(glob.glob(os.path.join(root, "work-*.webp"))):
    target = os.path.join(out, os.path.basename(path))
    if os.path.exists(target) and os.path.getmtime(target) >= os.path.getmtime(path):
        continue
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    im.thumbnail((600, 900), Image.LANCZOS)
    im.save(target, quality=78, method=6)
    print(os.path.basename(path), im.size, os.path.getsize(target))

"""Run once from this folder: python download_assets.py"""
from pathlib import Path
from urllib.request import urlretrieve

BASE = "https://www.figma.com/api/mcp/asset/a61e38b4-0a2b-4202-b68c-f9ad8eba142e/"
FILES = {
    "827b6.svg": "facebook.svg", "ba4c3.svg": "linkedin.svg",
    "bc24d.svg": "twitter.svg", "51ce6.svg": "instagram.svg",
    "9ca0c.png": "avatar.png", "f4db8.png": "work-dashboard.png",
    "46e4b.png": "work-portrait.png", "61483.png": "work-type.png",
    "81e0a.svg": "avatar-shadow.svg", "9301f.svg": "divider.svg",
}

folder = Path(__file__).parent / "assets"
folder.mkdir(exist_ok=True)
for source, name in FILES.items():
    urlretrieve(BASE + source, folder / name)
    print("Saved - index.py:18", name)
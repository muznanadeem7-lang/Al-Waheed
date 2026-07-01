# AL WAHEED STORES — Website Handoff Package (client's original notes)

This folder has everything needed to start building your website with Claude Code.

## What's inside

```
ALWAHEED_STORES_HANDOFF/
├── ALWAHEED_STORES_BUILD_BRIEF.md   → The main document. Hand this to Claude Code as your starting prompt.
├── brand/
│   └── logo.png                      → Your logo
├── data/                             → 14 Excel files — your full product catalog (~28,600 products)
│   ├── ameena_skincare_aronium_MERGED.xlsx
│   ├── ameena_face_makeup_aronium_MERGED.xlsx
│   ├── ameena_eye_makeup_aronium_MERGED.xlsx
│   ├── ameena_lips_aronium_MERGED.xlsx
│   ├── ameena_nails_aronium_MERGED.xlsx
│   ├── ameena_tools_brushes_FINAL.xlsx
│   ├── ameena_bags_organizers_aronium_MERGED.xlsx
│   ├── ameena_hair_care_aronium_MERGED.xlsx
│   ├── ameena_personal_care_aronium_MERGED.xlsx
│   ├── ameena_baby_care_aronium_MERGED.xlsx
│   ├── ameena_perfumes_aronium_MERGED.xlsx
│   ├── ameena_kbeauty_aronium_MERGED.xlsx
│   ├── ameena_hair_electronics_aronium_MERGED.xlsx
│   └── ameena_unilever_FINAL.xlsx
└── image-tools/                      → 13 tools to download product images (run these BEFORE starting the build)
    ├── ameena_skincare_image_downloader.html
    ├── ameena_face_makeup_image_downloader.html
    └── ... (one per category)
```

## Before you start the build — 2 things to do

### 1. Run the image downloader tools (image-tools folder)

Each `.html` file in `image-tools/` needs to be:
1. Opened directly in Chrome or Edge (double-click it — don't open it through Claude)
2. Click "Start Download" and let it run (the big categories — Face Makeup, Lips, Skincare — will take a while)
3. Click "Download ZIP" when done
4. Unzip the result into a new folder, e.g. `images/skincare/`, `images/face-makeup/`, etc. — one folder per category

Do this for all 13. You'll end up with a folder of images per category, each file named to match a SKU exactly (e.g. `BRSH-0001.jpg`).

### 2. Fill in any missing info in the Excel files

A few things are intentionally left blank for you:
- `Cost` and `Quantity` columns — blank across most files (fill from your own purchase records / stock counts)
- The `Price` column in `ameena_unilever_FINAL.xlsx` is highlighted yellow — those need real prices filled in (the original sheet had a placeholder price copied on every row, which I removed rather than import wrong numbers)

You don't have to finish this before starting the build — Claude Code can build the whole site with the current data and you can update prices/stock later. But it's worth doing before the site actually goes live.

## Starting the build

1. Install **Claude Code** (Anthropic's coding tool — available as a terminal app, VS Code/JetBrains extension, or desktop app)
2. Create a new project folder on your computer, and put this entire `ALWAHEED_STORES_HANDOFF` folder inside it (plus your `images/` folder from step 1 above)
3. Open Claude Code pointed at that project folder
4. Your first message to it should be something like:

   > Read ALWAHEED_STORES_BUILD_BRIEF.md in this folder, along with the Excel files in /data and the logo in /brand. Follow the brief exactly. Start with Phase 1.

5. Let it work through the phases. It will likely take multiple sessions — that's expected and the brief tells it to check in with you at each phase boundary rather than trying to do everything in one shot.

## If anything comes up

If you hit an error, want to change something in the design, need the Undergarments category added once that Excel sheet is ready, or just want to think through a decision — come back to this conversation. I have the full history of how this catalog was built and can help adjust the brief or troubleshoot.

---

**Note (added by the developer taking over this project):** the Excel files and product images referenced above have not yet been received. Phase 1 (scaffold) is proceeding without them per the agreed plan; Phase 2 (data import) is blocked until they arrive.

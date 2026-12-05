---
name: xiaojun-desktop-pet
description: Install, run and extend "中国大胸女友桌宠" (XiaoJun Desktop Pet) - an Electron always-on-top transparent desktop companion for Windows that plays alpha-channel VP9 action clips. Use when a user asks to install/run this desktop pet, add a new action clip, or fork it into their own character.
---

# XiaoJun Desktop Pet (中国大胸女友桌宠)

A Windows desktop companion built on Electron: a frameless transparent window, always on top, click-through by default, playing VP9 video with a real alpha channel. Actions are data, not code - dropping a new webm into `assets/` plus one registration line adds a new behavior.

## When to use

- The user wants a desktop pet / companion running locally on Windows.
- The user wants to add, replace or remix an action (walk, crawl, eat, wave, sit...).
- The user wants to fork this into their own character with their own footage.

## Install and run

```bash
git clone https://github.com/hongjunyi225/chinese-girlfriend-desktop-pet.git
cd chinese-girlfriend-desktop-pet
npm run fetch:assets   # downloads assets/*.webm from the mirror
npm install            # China: npm config set registry https://registry.npmmirror.com
npm start              # or double-click 启动小珺.vbs for a silent launch
```

Electron is the only dependency. Node 18+ is enough.

## Runtime contract

- Window: 300x540 transparent, `skipTaskbar`, `alwaysOnTop('screen-saver')`, `setIgnoreMouseEvents(true, {forward:true})`.
- Positions itself above the taskbar, then moves horizontally by IPC (`pet:walk`) and reports `{edge}` so the renderer can flip direction.
- Tray menu is the only control surface: action switch, click-through toggle, position lock, recall to corner, quit. `Ctrl+Alt+J` toggles click-through, `Ctrl+Alt+K` feeds the sausage action.
- Interaction loop lives in `renderer.js#scheduleNext`: every 2.6-6 s it picks a random action; after four actions it has a 45% chance to trigger `eat`. Double-clicking the pet also triggers `eat`.

## Adding an action (the workflow you need)

1. Produce a 9:16 portrait clip, 576x1024 (or 1080x1920), 24 fps, subject on a real background.
2. Matte it and encode an alpha webm:
   ```bash
   python docs/make_alpha_gpu.py --src path/to/new.mp4 --clip newname
   ```
   The script uses BRIA RMBG-1.4 (`rmbg14.onnx`) through onnxruntime; CUDA EP runs ~0.08 s per frame, CPU ~1.2 s. Output: `newname_alpha.webm` with `alpha_mode=1`, `yuva420p`, VP9.
3. Copy it to `assets/newname.webm`.
4. Register it in two places:
   - `index.html`: `<video class="clip" id="v-newname" src="assets/newname.webm" muted playsinline></video>`
   - `renderer.js` `clips`: `newname: { el: document.getElementById('v-newname'), loop: false, speed: 0 }` - `speed` is horizontal pixels/second, `0` keeps her in place, add `rate` to reuse footage faster.
5. Add the name to the random list in `scheduleNext` and, if it should be user-triggerable, to the tray menu in `main.js`.

Rules that keep it looking right: keep 9:16 and 24 fps; keep the alpha channel (`alpha_mode=1`) or the desktop will show a rectangle; never bake a background into the webm.

## Forking into your own character

Everything visual is `assets/*.webm` plus `tray.png`. Swap those, keep the file names, and the state machine keeps working. If you want a different personality, edit `scheduleNext` weights and the tip strings in `renderer.js`.

## Constraints

- Windows-first (uses `skipTaskbar`, work-area math, `.vbs` launcher). macOS/Linux need small changes in `main.js`.
- The pet is an AI-generated character; footage is MIT-licensed for reuse, but do not present it as a real person.
- Keep the desktop pet non-explicit: the shipped clips are walking, crawling, eye-rolling and eating.

# 中国大胸女友桌宠 · XiaoJun Desktop Pet

> 一个放在 Windows 桌面上的 AI 女友桌宠。透明无边框、永远置顶、鼠标穿透，会走路、跑路、翻白眼、爬行、吃香肠，还会自己找事做。
>
> A Chinese AI girlfriend living on your Windows desktop — transparent, always-on-top, click-through. She walks, runs, rolls her eyes, crawls, snacks on a sausage, and keeps herself busy.
>
> 中国のデスクトップに住む AI 彼女。透過・最前面・マウス透過。歩く、走る、白目をむく、這う、ソーセージを食べる。
>
> Windows 바탕화면에 사는 AI 여자친구. 투명・항상 위・마우스 통과. 걷고, 뛰고, 눈을 흘기고, 기고, 소시지를 먹습니다.

![idle](https://aka.doubaocdn.com/s/ayboBZU5Kb)

**演示视频 Demo / デモ / 데모** → [demo.mp4](https://aka.doubaocdn.com/s/2liIX1WIPr)（六段动作连播 39 秒 / 6 actions, 39s）

---

## 中文

### 她是什么

不是网页，不是 GIF，是一个真正的桌面程序：Electron 透明窗口 + 带 alpha 通道的 VP9 视频，所以她能贴着你的窗口边缘走，不会有一块白底糊在桌面上。

- 透明无边框、无任务栏图标、屏幕最上层
- 默认鼠标穿透，不挡你干活；`Ctrl+Alt+J` 一键开/关穿透
- 托盘菜单换动作、锁定位置、叫回屏幕右下角
- 闲置 2.6～6 秒自己决定下一步：走路、跑路、翻白眼、爬行、侧身爬
- 走几步就自己吃根香肠，双击她还能手动喂一根（`Ctrl+Alt+K` 也行）
- 走到屏幕边缘自动转身

### 现在会的动作

| 动作 | 说明 | 素材 |
|---|---|---|
| 待机 idle | 站着轻微晃动 | `assets/idle.webm` |
| 走路 walk | 慢速横移，碰边转身 | `assets/walk.webm` |
| 跑路 run | 复用 walk 素材 1.7 倍速 | `assets/walk.webm` |
| 翻白眼 face | 傲娇特写，播完回待机 | `assets/face.webm` |
| 爬行 crawl | 贴地往前爬 | `assets/crawl.webm` |
| 侧身爬 side | 侧面角度爬行 | `assets/side.webm` |
| 吃香肠 eat | 空闲时会自己吃，双击/快捷键可手动喂 | `assets/eat.webm` |

**动作会持续更新**，每加一条就是一次 PR。

### 安装

```bash
git clone https://github.com/hongjunyi225/chinese-girlfriend-desktop-pet.git
cd chinese-girlfriend-desktop-pet
npm run fetch:assets   # 拉取动作素材（仓库不含二进制）
npm install            # 国内建议：npm config set registry https://registry.npmmirror.com
npm start
```

想要双击就能开：`启动小珺.vbs`（Windows，静默启动，不弹黑框）。

### 自己做新动作

仓库里的 `assets/*.webm` 已经是成品，想加新动作只要三步：

1. 拍/生成一段 9:16 竖版人物动作视频（建议 576×1024 或 1080×1920，24fps）
2. 抠像 + 编码成带 alpha 的 VP9 webm（见 `docs/make_alpha_gpu.py`，用 BRIA RMBG-1.4，GPU 单帧 0.08 秒）
3. 放进 `assets/`，在 `index.html` 加一行 `<video>`，在 `renderer.js` 的 `clips` 表里登记，写清 `loop` 和移动速度

### 一起共创

- 想要新动作（打招呼、坐下、睡午觉、被摸头、端咖啡……）→ 开 Issue 说清楚动作和镜头
- 已经做好了素材 → 直接提 PR，带上 webm 和 `clips` 登记改动
- 换了长相/服装/场景的版本 → 欢迎做成 Fork，README 里互相链接

MIT 协议，素材与代码都可以自由使用、修改、二次分发。

---

## English

### What this is

A real desktop app, not a webpage or a GIF: an Electron transparent window playing VP9 video with a real alpha channel, so she walks along your window edges with no white box stuck to the desktop.

- Frameless, transparent, hidden from taskbar, always on top
- Mouse click-through by default — she never blocks your work; `Ctrl+Alt+J` toggles it
- Tray menu: switch action, lock position, send her back to the corner
- Every 2.6–6 s she picks her next move: walk, run, eye-roll, crawl, side-crawl
- After a few moves she snacks on a sausage; double-click her to feed her manually (`Ctrl+Alt+K` also works)
- Turns around automatically at screen edges

### Current actions

idle · walk · run (1.7× walk) · eye-roll · crawl · side-crawl · eat sausage

**More actions ship continuously** — each one is a PR.

### Install

```bash
git clone https://github.com/hongjunyi225/chinese-girlfriend-desktop-pet.git
cd chinese-girlfriend-desktop-pet
npm run fetch:assets
npm install
npm start
```

### Contribute

- Request an action in Issues (wave, sit, nap, head-pat, coffee…)
- Already made the footage? Open a PR with the webm plus the `clips` registration
- New look / outfit / scene? Fork it and link back

MIT licensed — code and footage are free to use, remix and redistribute.

---

## 日本語

### これは何

WebページでもGIFでもなく、本物のデスクトップアプリです。Electron の透過ウィンドウ + 本物のアルファチャンネル付き VP9 動画なので、白い四角がデスクトップに貼り付くことはありません。

- フレームなし・透過・タスクバー非表示・常に最前面
- 既定でマウス透過、作業の邪魔をしません（`Ctrl+Alt+J` で切替）
- トレイメニューでアクション切替・位置固定・右下へ呼び戻し
- 2.6〜6 秒ごとに自分で次の行動を決めます：歩く・走る・白目・這う・横向きに這う
- 数回動いたあとにソーセージを食べます。ダブルクリックで手動であげられます（`Ctrl+Alt+K` も可）
- 画面端で自動的に向きを変えます

### 現在のアクション

待機・歩く・走る（歩きの1.7倍）・白目・這う・横向き這う・ソーセージ

**アクションは継続的に追加されます**（1つ＝1 PR）。

### インストール

```bash
git clone https://github.com/hongjunyi225/chinese-girlfriend-desktop-pet.git
cd chinese-girlfriend-desktop-pet
npm run fetch:assets
npm install
npm start
```

### コントリビュート

- 欲しいアクションは Issue で（手を振る・座る・昼寝・頭なで・コーヒー…）
- 素材ができたら webm と `clips` 登録を添えて PR
- 別の顔・服・シーンは Fork して相互リンク歓迎

MIT ライセンス。コードも素材も自由に利用・改変・再配布できます。

---

## 한국어

### 무엇인가요

웹페이지도 GIF도 아닌 진짜 데스크톱 앱입니다. Electron 투명 창 + 실제 알파 채널이 있는 VP9 영상이라, 바탕화면에 흰 사각형이 붙지 않습니다.

- 테두리 없음·투명·작업표시줄 숨김·항상 위
- 기본은 마우스 통과 — 작업을 방해하지 않습니다 (`Ctrl+Alt+J`로 전환)
- 트레이 메뉴: 동작 전환·위치 고정·오른쪽 아래로 소환
- 2.6~6초마다 스스로 다음 행동을 정합니다: 걷기·뛰기·눈 흘기기·기기·옆으로 기기
- 몇 번 움직인 뒤 소시지를 먹습니다. 더블클릭하면 직접 먹여줄 수 있습니다 (`Ctrl+Alt+K`도 가능)
- 화면 끝에서 자동으로 방향을 바꿉니다

### 현재 동작

대기·걷기·뛰기(걷기의 1.7배)·눈 흘기기·기기·옆으로 기기·소시지

**동작은 계속 추가됩니다** — 하나가 곧 하나의 PR입니다.

### 설치

```bash
git clone https://github.com/hongjunyi225/chinese-girlfriend-desktop-pet.git
cd chinese-girlfriend-desktop-pet
npm run fetch:assets
npm install
npm start
```

### 기여

- 원하는 동작은 Issue로 (손 흔들기·앉기·낮잠·머리 쓰다듬기·커피…)
- 소재가 준비되면 webm과 `clips` 등록을 함께 PR로
- 다른 얼굴·의상·장면은 Fork 후 상호 링크 환영

MIT 라이선스. 코드와 소재 모두 자유롭게 사용·수정·재배포할 수 있습니다.

---

## 截图 / Screenshots

| 走路 Walk | 翻白眼 Eye-roll |
|---|---|
| ![walk](https://aka.doubaocdn.com/s/vhRSkpangy) | ![face](https://aka.doubaocdn.com/s/YYkf56Dwfs) |

| 吃香肠 Eat | 爬行 Crawl |
|---|---|
| ![eat](https://aka.doubaocdn.com/s/y5CdplljB0) | ![crawl](https://aka.doubaocdn.com/s/prgUkXNuIU) |

| 侧身爬 Side | 待机 Idle |
|---|---|
| ![side](https://aka.doubaocdn.com/s/1W2xH48I9U) | ![idle](https://aka.doubaocdn.com/s/ayboBZU5Kb) |

## 目录结构 / Layout

```
main.js              Electron 主进程：窗口、托盘、穿透、位置移动
preload.js           contextBridge 暴露 petApi
renderer.js          状态机：随机动作、走位、翻转、吃香肠互动
index.html           多层 video 叠放
assets/*.webm        VP9 + alpha 动作素材（576×1024, 24fps）
tools/fetch-assets.ps1  下载素材到 assets/
docs/make_alpha_gpu.py  抠像 + 编码脚本（RMBG-1.4 / onnxruntime GPU）
SKILL.md             给 AI agent 的安装与二次开发说明
```

## Roadmap

- [x] 待机 / 走路 / 跑路 / 翻白眼 / 爬行 / 侧身爬 / 吃香肠
- [ ] 打招呼挥手、坐下、睡午觉
- [ ] 摸头互动（鼠标悬停反应）
- [ ] 多角色皮肤切换
- [ ] 开机自启开关（托盘内）

## License

MIT © 2026 hongjunyi225

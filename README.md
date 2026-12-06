# CatPet — 貓咪桌面寵物

一隻常駐在螢幕右下角的 Windows 桌面寵物，靈感來自《貓咪大戰爭》的貓咪。使用 Electron 製作，角色以 SVG 手繪重現。

## 功能

- 待機時規律上下輕晃、定時連續眨兩下眼
- 以對話框說出預錄台詞（定時自動說；點貓可跳出對話框，點對話框換下一句）
- 前景視窗為最大化 / 全螢幕時：先上下晃一下再縮到螢幕下方；回到一般視窗時從底下竄出
- 透明區域點擊穿透，不擋住後方視窗
- 系統匣選單：說句話 / 結束

## 執行

需要 [Node.js](https://nodejs.org/) 與 Windows 10/11。

```bash
npm install
npm start
```

## 自訂

編輯 `lines.json`：

| 欄位 | 說明 |
| --- | --- |
| `lines` | 預錄台詞，`\n` 代表換行 |
| `intervalSec` | 自動說話的間隔範圍（秒） |
| `scale` | 整體縮放比例 |

## 運作方式

- `main.js`：透明、無邊框、置頂的 Electron 視窗；啟動 `fullscreen-watch.ps1` 並轉送其狀態
- `fullscreen-watch.ps1`：常駐 PowerShell，偵測前景視窗是否最大化 / 全螢幕（排除工作列等系統視窗，並做防抖）
- `index.html`：SVG 角色、眨眼、晃動、對話框與縮下去 / 竄出的動畫

## 版權聲明

本專案程式碼以 MIT 授權釋出。

「貓咪大戰爭」（The Battle Cats）及其角色為 PONOS Corp. 所有。本專案為非官方的同人作品，與 PONOS 無關，角色造型的權利不在 MIT 授權範圍內。請勿用於商業用途。若權利人要求，將移除相關內容。

靈感來源：[KuroCat](https://github.com/qianyiai/KuroCat)（透明置頂視窗的桌寵做法）。

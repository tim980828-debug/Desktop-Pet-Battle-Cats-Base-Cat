# Desktop Pet 貓咪大戰爭 基地貓咪桌寵

一隻常駐在螢幕右下角的 Windows 桌面寵物：《貓咪大戰爭》基地裡那隻探出頭的白色貓咪，會規律地輕輕晃動、定時眨眼，並用對話框說出預錄的話。當你開啟最大化視窗或全螢幕時，它會自己縮到螢幕下方；回到桌面時再竄出來。

![示範動畫](docs/demo.gif)

## 實機畫面

| 待機 | 說話 | 眨眼 |
| :---: | :---: | :---: |
| ![待機](docs/idle.png) | ![說話](docs/bubble.png) | ![眨眼](docs/blink.png) |

| 開全螢幕：縮下去 | 回到桌面：竄出來 |
| :---: | :---: |
| ![縮下去](docs/sink.gif) | ![竄出來](docs/pop.gif) |

> 以上畫面是直接擷取桌寵視窗本身，背景為示意。

## 安裝（三步驟，不需要裝任何開發工具）

1. 到 [**Releases 頁面**](../../releases/latest) 下載 `DesktopPet-Setup-x.x.x.exe`。
2. 雙擊執行。這是一鍵安裝，不用選路徑、不需要系統管理員權限，裝完會自動啟動並在桌面與開始功能表建立捷徑。
3. 貓咪出現在螢幕右下角就完成了。

**如果出現「Windows 已保護您的電腦」：** 安裝檔沒有付費的程式碼簽章，所以 SmartScreen 會提醒。點「**其他資訊**」→「**仍要執行**」即可。程式碼完全公開，你也可以自行檢查或從原始碼執行（見下方）。

**需求：** Windows 10 / 11（64 位元）。

## 用 Scoop 安裝（不會跳 Windows 保護提示）

如果你有 [Scoop](https://scoop.sh/)，用指令安裝，下載的檔案不會帶「來自網路」標記，通常不會出現 SmartScreen 警告：

```powershell
scoop bucket add desktop-pet https://github.com/tim980828-debug/Desktop-Pet-Battle-Cats-Base-Cat
scoop install desktop-pet
```

- 安裝後會在開始功能表建立捷徑，也可以直接在終端機輸入 `DesktopPet` 啟動。
- 更新：`scoop update desktop-pet`；解除安裝：`scoop uninstall desktop-pet`（請先從系統匣結束貓咪）。
- 這種方式裝的是免安裝版（zip），不會出現在「已安裝的應用程式」，也不能與安裝版同時使用。

## 使用方式

| 操作 | 效果 |
| --- | --- |
| 什麼都不做 | 貓咪輕輕上下晃動、定時眨眼，每隔一陣子自己說話 |
| 點貓咪 | 對話框沒顯示時，跳出一句話 |
| 點對話框（或對話框顯示時點貓） | 跳一下，換成下一句 |
| 開啟最大化 / 全螢幕視窗 | 先上下晃一下，再縮到螢幕下方 |
| 回到桌面或一般視窗 | 從底下竄出來 |
| 系統匣（右下角小圖示）→ 右鍵 | 「說句話」、「結束」 |

貓咪的透明區域不會擋住後面的視窗，滑鼠可以直接穿過。

## 解除安裝

「設定」→「應用程式」→「已安裝的應用程式」，找到 **Desktop Pet 貓咪大戰爭 基地貓咪桌寵** 並解除安裝。

## 開機自動啟動（選用）

按 `Win + R` 輸入 `shell:startup`，把桌面上的捷徑複製進開啟的資料夾即可。

## 自訂台詞

安裝版的台詞在程式資料夾內的 `resources\app.asar` 中，不方便直接改；想自訂請用原始碼執行，編輯 `lines.json`：

| 欄位 | 說明 |
| --- | --- |
| `lines` | 預錄台詞，`\n` 代表換行 |
| `intervalSec` | 自動說話的間隔範圍（秒） |
| `scale` | 整體縮放比例 |

## 從原始碼執行 / 自行打包

需要 [Node.js](https://nodejs.org/)。

```bash
npm install
npm start          # 直接執行
npm run dist       # 打包安裝檔，輸出在 dist/
npm run capture -- <資料夾>   # 逐格擷取桌寵畫面（用來製作上面的示範圖）
```

## 運作方式

- `main.js`：透明、無邊框、置頂的 Electron 視窗；啟動 `fullscreen-watch.ps1` 並轉送其狀態
- `fullscreen-watch.ps1`：常駐 PowerShell，偵測前景視窗是否最大化 / 全螢幕（排除工作列等系統視窗，並做防抖）
- `index.html`：以 SVG 重繪的貓咪、眨眼、晃動、對話框，以及縮下去 / 竄出的動畫

## 版權聲明

本專案程式碼以 [MIT](LICENSE) 授權釋出。

「貓咪大戰爭」（The Battle Cats）及其角色為 PONOS Corp. 所有。本專案為非官方的同人作品，與 PONOS 無關，角色造型的權利不在 MIT 授權範圍內，請勿用於商業用途。若權利人要求，將移除相關內容。

桌寵「透明置頂視窗」的做法參考自 [KuroCat](https://github.com/qianyiai/KuroCat)。

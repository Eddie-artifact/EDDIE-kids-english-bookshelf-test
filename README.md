# English Story Shelf 英文故事書櫃（v3：自動書單）

家用英文伴讀繪本。故事改編自公有領域寓言，文字與插圖為原創。
## 新增一本書（只要上傳書檔）
1. `books/<書名>.js` 上傳到 `books/` 資料夾（例 `books/cinderella.js`），按 Commit。
2. （有影片才放，可之後再補）`videos/<同名>.mp4` 上傳到 `videos/`（例 `videos/cinderella.mp4`），25 MB 以下。

上傳書檔後，GitHub Actions（`.github/workflows/update-catalog.yml`）會在 1–2 分鐘內自動重寫 `books/catalog.js`（**依上架時間排序**，舊的在前）並重建網頁。書櫃會自動偵測同名影片，有才顯示「看影片」按鈕。**不用改任何共用檔，也不用手動改 catalog.js。**

檔名規則：小寫英文、數字和連字號（例 `tortoise-hare.js`），書和影片同名。

## 第一次設定（只做一次）
GitHub repo → Settings → Actions → General → Workflow permissions → 選 **Read and write permissions** → Save。


## 檔案
| 檔案 | 用途 | 新增書時要改嗎 |
|---|---|---|
| `index.html` | 書櫃首頁（含讀完幾本、單字遊戲入口） | 不用 |
| `words.html` | 單字遊戲（聽音選字＋拼字）、我的單字（收藏）、給爸媽查單字；題目自動取自讀過的書的重點字（`k:1`） | 不用 |
| `reader.html` | 閱讀器（網址 `reader.html?book=tiger-fox`） | 不用 |
| `app.js` | 共用引擎：讀書單、影片偵測、中文輔助、朗讀、字卡、測驗 | 不用 |
| `books/catalog.js` | 書單，GitHub Actions 自動產生 | 不用（不要手動改） |
| `.github/workflows/update-catalog.yml` | 自動更新書單的設定 | 不用 |
| `art.js` | 共用繪圖庫（老虎、狐狸、小豬、大野狼、房子…） | 不用（新角色寫在書檔的 `art`） |
| `pics.js` | 共用單字圖示 | 不用（新圖示寫在書檔的 `pics`） |
| `styles.css` | 樣式 | 不用 |
| `books/<書名>.js` | 一本書的資料 | 新增 |
| `videos/<書名>.mp4` | 說故事影片 | 選擇性新增 |

## 書本資料格式（books/<書名>.js）
- 基本：`id`、`title`、`titleZh`、`tags`、`cover`、`cast`、`pages[]`（`art`、`e`、`c`、`z`、`ze`）、`dict`、`quiz`、`plan`
- **自帶角色**（選用）：`art: { turtle: (x, y, s = 1, f = 1) => '<g>…SVG…</g>' }`，插圖裡用 `A.turtle(…)`，跟共用的 `A.fox(…)` 一樣用法
- **自帶圖示**（選用）：`pics: { turtle: '🐢', race: '🏁' }`，會蓋過共用的同名圖示
- 文字分段：`[["n","旁白"],["t","角色台詞"]]`，角色代號定義在 `cast`
- 中文兩份：`z` 對應 Challenge（`c`），`ze` 對應 Easy（`e`），逐句對應、不加寫；沒有 `ze` 時兩種模式都顯示 `z`
- `dict`：每個出現的字都要有 `{ipa, en, zh}`；`k:1` 的字會列入單字卡（每個都要有圖示）
- `quiz`：`[題目, 中文, [[英,中],...], 正解 index]`；`plan`：`[天, 做法]` × 5

## 從舊版升級（只做一次）
1. 先完成上面的「第一次設定」。
2. 上傳這次的整包網站，包含 `.github/` 資料夾（覆蓋 `index.html`、`reader.html`、`app.js`、`styles.css`、`books/catalog.js` 等）。
3. 在 GitHub 刪掉不再用的舊檔：`books/tiger-fox.html`（若有）、`books/001.js`、`books/002.js`、`videos/001.mp4`（若上次有上傳過編號版）。
4. 平板若還是舊畫面，網址後面加 `?v=日期` 重新開啟。

## 注意
- 這個 repo 是公開的：不要放孩子的姓名、照片，也不要放原書的拍照檔。

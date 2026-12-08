# 今天喝什麼？DRINKDAY 手搖飲推薦系統

這是一個純前端靜態網站，使用 HTML、CSS、JavaScript 製作，不需要安裝程式或 API 金鑰。

## 本機預覽
1. 解壓縮 `today-drink-site.zip`。
2. 開啟資料夾。
3. 用瀏覽器開啟 `index.html`。

## 發布到 GitHub Pages
1. 登入 GitHub，建立一個新的 Repository（儲存庫）。
2. Repository 名稱可用 `today-drink`。
3. 可見度選 **Public**，再按 Create repository。
4. 在新儲存庫頁面按 **Add file → Upload files**。
5. 把 `index.html`、`style.css`、`script.js` 三個檔案拖曳上傳（也可以連同 README.md 一起上傳）。
   - 注意：要上傳檔案本身，不要只上傳外層 ZIP。
6. 按 **Commit changes**。
7. 打開儲存庫的 **Settings → Pages**。
8. 在 **Build and deployment** 區塊，Source 選 **Deploy from a branch**。
9. Branch 選 `main`，資料夾選 `/ (root)`，按 **Save**。
10. 等待一兩分鐘，重新整理 Pages 頁面，就會看到網站網址，通常長這樣：
    `https://你的GitHub帳號.github.io/today-drink/`

## 修改網站內容
- `index.html`：網站文字與頁面區塊。
- `style.css`：顏色、字體、排版與手機版樣式。
- `script.js`：飲料品項、價格與推薦邏輯。

## 注意
- 目前飲料品項、價格為課堂展示用的示範資料，非即時店家菜單。
- 推薦功能是依照使用者選項進行條件篩選與配對，並非連接大型語言模型的即時 AI。

# 流亡者手札 · 巫妖開荒指南

[GitHub Pages](https://chunchen1001.github.io/leaf-reader/) ｜ [攻略來源](https://chunchen1001.github.io/leaf-reader/#sources)

Angular 21 繁中單頁網站，包含女巫起手、六章主線、終局、裝備、技能與核心天賦路線。進度只保存在目前瀏覽器的 localStorage。使用雜湊網址，重新整理不需要伺服器改寫。

## 開發

使用 Node.js 24 與 npm。執行 `npm ci`、`npm test`、`npm run build`。可用 `npm start` 建置並以 Python 3 在 4200 埠預覽。GitHub Pages 使用 main 根目錄，修改後請一起提交編譯產物 guide.js。

- src/data.ts 管理章節、分歧、獎勵和來源
- src/guide.ts 管理技能、天賦及裝備
- tree.json 取自 [GGG 公開天賦表](https://github.com/grindinggear/poe2-skilltree-export) 的一般及巫妖節點。src/author.ts 保存六階段配置及額外屬性。
- src/main.ts 與 src/guide.html 管理導覽、搜尋、進度及天賦更新
- style.css 和 art/ 管理版面及原創示意圖

首次開啟天賦頁時，透過 GitHub REST API 查詢 GGG 最新公開 data.json 的提交，再讀取該版本原始資料更新詞條參考，地圖採用隨站發布的資料。顯示的英文節點說明來自 GGG。若連線受限或資料結構改變，仍可讀取內建繁中攻略。無須 API 金鑰。文字攻略、路線及版本日期需人工校對。

非官方玩家攻略，與 Grinding Gear Games 無隸屬關係。

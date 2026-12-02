# 《浮世江湖》高自由度 2D 全回合制 RPG 設計規格書 (GDD)

---

## 1. 遊戲定位與核心哲學

* **類型**：2D 俯視角（Top-Down）、**三層空間多尺度架構**（世界地圖宏觀佈局 $\rightarrow$ 區域地圖小時時序探索 $\rightarrow$ 戰術小地圖死鬥博弈）。
* **平台目標**：Web 首發（瀏覽器即玩，HTML5 / WebGL / WebGPU），後續可無縫包裝跨平台（Electron / Tauri）。
* **核心哲學**：
  * **三層空間多尺度分工**：
    * **世界地圖（World Map，最大 128x128 區塊）**：掌管天下九州大勢、地理板塊接壤、門派領地疆界與大型天候生態圈。世界地圖上的每一格皆對應一張專屬區域地圖，**且嚴格禁止重複使用相同區域地圖（排他性唯一約束）**，確保天下山水千姿百態。
    * **區域地圖區塊（Overworld Chunk，16x16）**：專注於宏觀江湖旅行、時序推演（小時/十二時辰制）、情報打聽、門派勢力巡邏、懸賞接取與隨機奇遇。
    * **戰術小地圖（Tactical Arena，16x16）**：遇敵時依據當前地形（密林、客棧、水泊、荒野）動態生成微觀網格戰場，專注於招式預判、元素化學反應與擊退物理。
  * **環境即武器**：戰術場景內所有介質、地形、障礙具備物理/化學反應屬性。
  * **世界有記憶**：NPC 具備獨立記憶、動態人情網絡與死後生態位替補（權力真空）。
  * **確定性博弈**：全回合制，摒棄純數值堆疊，強化時間差、擊退、預判與代價決策。

---

## 2. 時間與行動核心系統 (Energy/Tick & World Clock System)

### 2.1 雙層時間流速體系

遊戲劃分為「區域地圖宏觀旅行時間」與「戰術微觀時間片」：

1. **區域地圖小時與時辰制 (World Clock)**：

   * 宏觀時間以**小時 (Hour)** 與 **十二時辰**（子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥）為基本刻度。
   * **地塊小時消耗 (Overworld Terrain Time Cost)**：
     * **平原官道 (Plains)**：耗費 1 小時（大道平坦，暢行無阻）。
     * **崎嶇荒丘 (Hills)**：耗費 2 小時（碎石坡道，需繞行擇路）。
     * **黑風密林 (Forest)**：耗費 3 小時（草木繁茂，辨識路徑困難）。
     * **城鎮/客棧 (Town/Inn)**：耗費 1 小時。
     * **客棧投宿打尖 (Rest)**：耗費 8 小時（推進至翌日時辰，回滿氣血）。
   * **晝夜光照與夜行提燈 (Day/Night & Lantern System)**：
     * **白晝 (06:00 ~ 16:00)**：麗日晴空，無遮罩。
     * **黃昏 (16:00 ~ 20:00)**：夕陽與晚霞琥珀色濾鏡。
     * **深夜 (20:00 ~ 05:00)**：月黑風高，觸發提燈光環（Radial Gradient Spotlight），僅照亮玩家周遭 2~3 格範圍，遠處隱蔽於迷霧黑暗中。
2. **戰術小地圖能源輪循制 (Energy/Tick Loop)**：

   * 進入戰鬥後時間切換為動作能量輪循制（單次行動門檻 100 能量，能量槽上限 **250**），由 Speed 決定累積頻率。
   * 戰術地格依區域地圖地貌 (`envTypeId`) 動態生成；遠程攻擊受堅實岩壁 (`WALL`) 阻擋無法穿透，且敵我相鄰（曼哈頓距離 $\le 1$）時禁用遠距外功。
   * 玩家可於調息按鈕下方直接使用背包內可用道具（藥品、強化石、奇物），每次耗能 **50** 並推進戰術時間。

### 2.2 跨區塊漫遊與 3×3 世界邊界雷達 (Seamless Transition & Boundary Radar)

1. **區域地圖相鄰跨區漫遊 (Chunk Transition)**：
   * 當俠客在區域地圖（16×16）移動抵達邊界時（如 $x=15$ 再向東、$y=15$ 再向南）：
     * 系統自動計算相鄰世界區塊坐標 $(targetChunkX, targetChunkY)$。
     * 若世界地圖 [world_default.json](file:///d:/Repositories/game-jianghu/maps/world_default.json) 中已配置該相鄰區域地圖，無縫執行跨界漫遊，消耗 1 小時旅途時序，出現在新區域地圖之對應對側邊緣（如東出西進、南出北進），並即時載入該分境之 Tiled 地形與遊蕩生態。
     * 若相鄰區塊未開闢或超出世界極限邊界（$<0$ 或 $\ge 128$），觸發阻絕警告並播放雷達紅光閃爍，杜絕穿模。
2. **世界地圖 3×3 邊界略縮雷達 (Mini-World Boundary Radar)**：
   * 懸浮於遊戲畫布右上角，動態以當前玩家所在的區塊為中心繪製 9 個格子：
     * **中心格**：金色高亮顯示當前區塊坐標與名號。
     * **相鄰格**：顯示該分境風貌圖示（🌲中原、⛰️蜀道、❄️雪域、〰毒沼、▲荒漠）與坐標，綠色代表可直接跨越通行。
     * **未拓荒原 / 極限邊界**：以虛線灰格（未拓）或暗紅實框（界）明確標示，狀態列即時提示「邊界阻絕（如北、西無路）」，供玩家即時確認是否已抵達世界疆界。

---

## 3. 模組化架構準備 (Modular Architecture & Asset Pipeline)

為未來更換美術圖片、自訂地圖與社群 Mod 預留標準 JSON 介面：

### 3.1 圖形與素材註冊表 (`AssetRegistry`)

* 支援外部 PNG / WebP 貼圖動態注入。
* 未載入圖片時，無縫回退至 Canvas 向量幾何與高品質中文字體渲染：

```javascript
AssetRegistry.registerImage('tile_forest', 'assets/tiles/forest.png');
AssetRegistry.draw(ctx, 'tile_forest', px, py, width, height, fallbackCanvasDrawFn);
```

### 3.2 業界標準 Tiled 宣告式地圖格式 (.tmj / .json)

* 全面採用 2D 遊戲領域工業級標準 **Tiled Map Editor 格式**：
  * **區域地圖標準檔案**：[maps/overworld_default.tmj](file:///d:/Repositories/game-jianghu/maps/overworld_default.tmj)
    * `Terrain_Layer` (tilelayer)：1-indexed GID 映射地表類型（平原、崇山、密林、荒丘）。
    * `POIs_and_Entities` (objectgroup)：客棧 (INN)、城鎮 (TOWN) 與遊蕩怪生成點 (SPAWNER) 坐標與自訂屬性 (`hourCost`, `services`, `respawnHours`)。
  * **戰術地圖標準檔案**：[maps/arena_forest_ambush.tmj](file:///d:/Repositories/game-jianghu/maps/arena_forest_ambush.tmj)
    * `Terrain_Layer` (tilelayer)：青石 (100E)、泥濘 (160E)、深水 (200E)、碎石 (130E)、掩體岩壁。
    * `Chemical_Surfaces` 與 `Tactical_Spawns` (objectgroup)：火油桶位置、雙方出生陣位。

### 3.3 本地視覺化地圖編輯器 (`editor.html` - 直存直取專案版)

專案自帶無需配置任何第三方服務的專屬地圖編輯工具 [editor.html](file:///d:/Repositories/game-jianghu/editor.html)：

* **專案地圖選單 (Project Map Selector)**：下拉選單直接檢視並切換專案 `maps/` 目錄內現有的所有 `.tmj` / `.json` 地圖，切換即時載入編輯。
* **一鍵新增地圖 (New Map Modal)**：自訂地圖檔名（如 `arena_cave.tmj` 或 `overworld_south.tmj`）與地圖類型（區域地圖 / 戰術圖），自動生成標準初始版型並直接納入專案。
* **江湖情報與城鎮任務配置 (Map Meta & Quest Pipeline)**：
  * **地圖簡介 (Description)**：自訂區域背景故事、地理險阻與風土傳聞。
  * **危險難度設定 (Difficulty)**：1~5 星級別評定（初入江湖、略有凶險、風雲變幻、凶險萬分、九死一生）。
  * **特殊地圖設定 (Special Map Types & Faction)**：標註特殊地圖類型（門派總壇、綠林匪寨、繁華城鎮、隱世秘境、荒野客棧）及其所屬勢力（如少林派、黑風寨、五毒教）。
  * **可能出現任務池 (Possible Quests)**：設定該分境可觸發的懸賞任務（如緝拿匪首、探尋信物、商隊押鏢），作為城鎮客棧告示牌隨機懸賞的資料來源。
  * **可能掉落寶物 (Possible Loot)**：定義戰鬥或探索可能搜獲的神兵利刃、靈丹妙藥與秘笈殘卷。
* **直接保存至專案 (Direct Disk Persistence)**：
  * 點擊「💾 直接保存至專案」或快捷鍵 <kbd>Ctrl+S</kbd>，直接將地圖數據與自訂 properties 屬性寫入專案磁碟的 `maps/` 資料夾，免去手動下載搬移流程。
  * **雙引擎持久化支援**：本地開發伺服器模式（REST API）與瀏覽器原生 File System Access API 模式。
* **多功能繪圖工具組**：單格筆刷 (Brush)、區域填充 (Bucket Flood Fill)、地格吸管 (Eyedropper)、重設清空。
* **調色盤直覺選色**：整合各類地貌、移動消耗 (小時 / 能量) 與對應圖示。

### 3.4 宏觀世界地圖編輯器 (`world_editor.html` - 最大 128x128 網格)

專案提供掌管神州浩土宏觀佈局的專用編輯器 [world_editor.html](file:///d:/Repositories/game-jianghu/world_editor.html)：

* **規格與規模**：支援最大 $128 \times 128$ 個區域地圖區塊（即最多容納 $16,384$ 張獨立區域地圖），預設規格為 $16 \times 16$ 區塊。
* **嚴格唯一性排他約束 (Non-duplication Guarantee)**：
  * 世界地圖上的每一個區塊代表一張專屬區域地圖。
  * 挑選專案現有區域地圖時，編輯器演算法自動排除所有已被其他區塊佔用的檔案，嚴格杜絕重複指派。
* **程序化隨機區域地圖生成 (Procedural Biome Generator)**：
  * 當專案現有區域地圖不足或需開闢新疆土時，可一鍵隨機生成五大地貌風格的區域地圖：
    * **中原草莽 (Plains)**：綠茵遍野、官道縱橫、散落客棧與茶棚。
    * **蜀道崇山 (Mountain)**：棧道險峰、高聳石壁阻絕、官道穿鑿峽谷。
    * **苗疆毒沼 (Swamp)**：迷離泥沼、毒草密林、水泊遍布。
    * **漠北荒原 (Desert)**：戈壁沙丘、碎石狂風、孤立驛站。
    * **長白雪域 (Snow)**：積雪寒峰、霜凍徑道、極寒冰湖。
  * 點擊「隨機生成新圖並指派入格」後，演算法直接產生相容 Tiled 1.10 的標準 16x16 JSON 結構，並即時寫入專案 `maps/` 目錄，自動完成格位綁定。
* **視口虛擬化 (Viewport Culling) 與相機漫遊**：
  * 在 128x128 ($16,384$ 格) 超大海量網格下，僅動態繪製視口可見區塊（Culling），縮放比例越小時自動過濾小字標籤，保持極限 60 FPS 流暢度。
  * 支援滑鼠滾輪自由縮放 (12% ~ 400%)、滑鼠中鍵或空白鍵拖曳平移 (Pan/Zoom)。
* **雙向無縫跳轉編輯**：
  * 點選任意已指派區塊，右側檢測器即時渲染 16x16 迷你地貌縮圖。
  * 點擊「進入此區域地圖編輯」一鍵跳轉至 [editor.html](file:///d:/Repositories/game-jianghu/editor.html)，帶入該地圖檔名並直接進行細節微雕。
* **一鍵自動重新生成舖滿世界區域地圖 ([src/core/WorldGenerator.js](file:///d:/Repositories/game-jianghu/src/core/WorldGenerator.js))**：
  * 支援在生成前自訂 **5 類地貌類型比例**（中原草莽、蜀道崇山、苗疆毒沼、戈壁荒原、長白雪域）與 **★1~★5 難度比例**，透過最大餘額法精準配比。
  * 提供四種世界舖滿演算法：**難度由低到高以中心向外展開 (`CENTER_OUTWARD`)**、**中心向外 + 生態板塊自然連片 (`CENTER_OUTWARD_CLUSTERED`)**、**全隨機 (`RANDOM`)**、**外圍安全向中心遞增 (`EDGE_INWARD`)**。
  * 執行時預設清空全部既有區域地圖並嚴格保證檔名與地形矩陣皆不重複，且強制保留四方邊界中央跨區通道暢通。
  * 畫布支援「🎨 地貌視圖」與「🔥 難度熱力圖」雙模式即時切換檢視。
* **直存直取世界設定檔**：
  * 快捷鍵 <kbd>Ctrl+S</kbd> 或點擊保存，直接將世界架構持久化至專案 [maps/world_default.json](file:///d:/Repositories/game-jianghu/maps/world_default.json)。

### 3.5 本地極速開發伺服器 (`server.js`)

專案提供零依賴原生 Node.js 開發伺服器 [server.js](file:///d:/Repositories/game-jianghu/server.js)：

* 執行 `npm start` 即可同時啟動：
  * 遊戲本體：`http://localhost:3000/index.html`
  * 單地圖視覺化編輯器：`http://localhost:3000/editor.html`
  * 宏觀世界地圖編輯器：`http://localhost:3000/world_editor.html`
  * 全域物品 / 武學心法 / 角色總管：`item_manager.html` / `martial_manager.html` / `character_manager.html`
  * 專案 REST API：`GET/POST /api/maps/*`、`POST /api/maps/batch`（批次寫入與舊生成圖清理）、`/api/items/*`、`/api/martials/*`、`/api/characters/*` 與 `/api/saves/*`。

### 3.6 官方 Tiled 桌面版編輯器相容

* 開發者若偏好 C++/Qt 桌面版大型工具，亦可直接使用官方開源 [Tiled Map Editor](https://www.mapeditor.org/) 開啟並編輯 `maps/` 目錄下的所有 `.tmj` 地圖。

### 3.7 全域物品與三族裝備總管 (`item_manager.html`)

* **固定六大類 × 六大品階**：涵蓋 `MELEE_WEAPON`、`RANGED_WEAPON`、`ARMOR`、`MEDICINE`、`ENHANCEMENT`、`SPECIAL` 與 凡品～神兵絕品 6 階品質。
* **種族專用武器防具 (`equipRace`)**：區分 `HUMAN`（人類專用）、`BEAST`（野獸敵人裝備）、`MONSTER`（魔物敵人裝備）與 `ALL`（通用消耗品與奇寶）。
* **一鍵生成隨機物品 ([src/core/ItemGenerator.js](file:///d:/Repositories/game-jianghu/src/core/ItemGenerator.js))**：可針對 6 種品質品階個別設定隨機生成數量，預設**人類可用每品質 5 種**、**野獸與魔物專用武器防具每品質各 2 種**，支援種族篩選與直接寫入專案。

### 3.8 武學與心法全域總管 (`martial_manager.html`)

* **門派與雙修架構 ([src/core/MartialGenerator.js](file:///d:/Repositories/game-jianghu/src/core/MartialGenerator.js))**：涵蓋少林、武當、華山、丐幫、峨嵋、逍遙、江湖散人 **7 大門派**，分為**外功武學 (`MARTIAL`)** 與**內功心法 (`CULTIVATION`)**，最高皆為 20 級，各附 1~20 級成長矩陣。
* **修練與裝備上限**：外功於戰鬥出招累積經驗、內功於戰勝結算累積經驗，各最多同時裝備 3 部。
* **一鍵生成隨機武學心法**：為各門派 × 各武學分類 × 各品質品階預設隨機生成 1 項（共 84 部），皆具門派特色與專屬搭配裝備／寶品類型加成（`gearSynergy`）。

### 3.9 角色實體、種族形態與進化總管 (`character_manager.html`)

* **世界觀與命名參考**：整體角色、勢力、地名與任務設定參考 [story/神龙大侠传.txt](file:///d:/Repositories/game-jianghu/story/%E7%A5%9E%E9%BE%99%E5%A4%A7%E4%BE%A0%E4%BC%A0.txt) 與 [story/巫山传.txt](file:///d:/Repositories/game-jianghu/story/%E5%B7%AB%E5%B1%B1%E4%BC%A0.txt) 之南宋江湖體系（繁體中文）。
* **三大種族與相異攻擊模式 ([src/core/CharacterGenerator.js](file:///d:/Repositories/game-jianghu/src/core/CharacterGenerator.js))**：固定 `HUMAN`（人類）、`BEAST`（野獸）、`MONSTER`（魔物），各具專屬戰術行為模式（連招、風箏、反制、撲擊、撕裂、咆哮、腐蝕、吸血、魔煞爆震）。
* **一鍵生成隨機角色**：清空既有角色後，可自訂三種族各自的形態層級數（預設 5 階），每階具備連續且**嚴格不重疊**的等級區間，並依統一戰力預算確保同等級三族屬性平衡。
* **主角形態進化瓶頸**：主角從人類最低形態（Lv.1）起步，達當前形態等級上限時觸發瓶頸並於當前區域地圖出現特殊突破魔物，擊敗後方可破繭進化至下一形態。

### 3.10 遊戲啟動首頁與獨立存檔沙盒 (`index.html`)

* **啟動首頁 (`#home-screen`)**：提供「踏入江湖（新篇章）」、「故劍重溫（讀取存檔）」與「乾坤推演（世界編輯器入口）」三大入口。
* **開局設定打包固化**：啟動新江湖故事時，深拷貝當前的世界地圖、起始及探索區域地圖、物品庫、武學心法庫與角色庫打包為獨立存檔（`saves/story_<timestamp>.json` 與 LocalStorage）。
* **遊戲中編輯器隔離**：進入故事後頂部移除所有編輯器開啟按鈕，改為故事篇名、保存進度與返回首頁控制，確保單局存檔設定不受外部編輯器變動影響。

### 3.11 任務與隨機事件總管 (`quest_manager.html` + `src/core/QuestEventGenerator.js`)

* **劇情與設定參考**：任務事件內容全面參考 [story/神龙大侠传.txt](file:///d:/Repositories/game-jianghu/story/%E7%A5%9E%E9%BE%99%E5%A4%A7%E4%BE%A0%E4%BC%A0.txt) 與 [story/巫山传.txt](file:///d:/Repositories/game-jianghu/story/%E5%B7%AB%E5%B1%B1%E4%BC%A0.txt)（繁體中文），區分兩大機制：
  * **江湖任務 (`QUEST`)**：需由主角於客棧或官府主動揭榜，並可自由選擇「接取」或「婉拒」；完成任務基本必得**經驗值 (`exp`) 與金錢 (`gold`)**，少數稀有任務額外獎勵**物品 (`itemId`)**。
  * **隨機事件 (`EVENT`)**：漫遊區域地圖時依地形與機率自動觸發，涵蓋 **撿到錢財 (`TREASURE`)**、**觀景/奇石頓悟增加經驗值 (`EPIPHANY`)**、**險惡地形失足受傷 (`HAZARD`)** 與 **江湖善緣奇遇 (`ENCOUNTER`)**。
* **一鍵生成與後端持久化**：[quest_manager.html](file:///d:/Repositories/game-jianghu/quest_manager.html) 支援一鍵生成指定數量的任務與隨機事件並保存至 `data/quests.json`，開局時一併打包固化入故事存檔。

### 2.2 核心排程器實作 (TypeScript)

```typescript
export interface Entity {
  id: string;
  isPlayer: boolean;
  speed: number;       // 速度基準 (預設 100)
  energy: number;      // 當前能量庫存
  actionQueue: Action[];
}

export interface Action {
  cost: number;        // 消耗能量 (普通移動 100, 輕功 60, 重擊 150)
  execute: () => ActionResult;
}

export class TimeScheduler {
  private entities: Entity[] = [];

  public advanceToNextActor(): Entity {
    while (true) {
      // 1. 找出可行動的實體
      const readyEntity = this.entities.find(e => e.energy >= 100);
      if (readyEntity) {
        return readyEntity;
      }

      // 2. 全場累積能量
      for (const entity of this.entities) {
        entity.energy += entity.speed;
      }

      // 3. 環境與持續狀態結算 (Tick 級)
      this.tickEnvironment();
    }
  }

  private tickEnvironment(): void {
    // 結算地面燃燒、毒霧飄散、流血、冰融化等元胞自動機邏輯
  }
}
```

---

## 3. 元素與氣勁化學引擎 (Cellular Tag System)

地圖網格（Tile）與實體均綁定介質與物理標籤，形成湧現式交互：

```
[液體/表面]           [氣勁/外力]            [產生結果]
水面 (Water)      +  玄冥勁 (Cold)       -> 冰面 (Slippery, 易擊倒, 破裂穿刺)
酒/油 (Oil)       +  烈陽勁/火把 (Fire)   -> 爆燃火海 (持續燃燒, 消耗氧氣)
火海 (Fire)       +  掌風/氣浪 (Force)   -> 扇形擴散 (將火焰推向木牆/草堆)
毒池 (Poison)     +  烈陽勁 (Fire)       -> 毒煙爆炸 (轉化為範圍性有毒煙霧)
```

---

## 4. 模組化武學與人物裝備系統 (Character & Equipment System)

### 4.1 六維指標與核心修為

* **氣血 (HP) / 真氣 (Qi)**：基礎生命與內力池。
* **臂力 (Strength)**：影響外功物理傷害、格擋減傷率與破甲。
* **身法 (Agility)**：直接影響行動速度基準（Speed）與閃避率。
* **根骨 (Constitution)**：影響氣血上限與經脈抗壓韌性。
* **悟性 (Comprehension)**：影響招式領悟速度與施展武學時的真氣損耗。
* **福緣 (Luck)**：影響奇遇觸發概率與戰利品爆率。
* **江湖聲望 (Reputation)**：影響城鎮 NPC 態度、懸賞報酬與黑市門檻。
* **經脈負荷 (Strain)**：經脈透支（Overdraw）將累積負荷，超過閾值造成永久殘疾或內傷。

### 4.2 身上穿戴行頭與分窗儀表板 (Equipment Slots & Inventory)

* **人物屬性與裝備分離視窗**：人物屬性視窗顯示門派歸屬、形態階梯、經驗值與自由潛能點分配，以及當前修練裝備之武功／心法；裝備視窗左側為裝備欄、右側為背包內容，支援即時裝卸裝備與使用丹藥。
* **主手兵刃 (Weapon)**：如【寒鐵青鋒劍】（上品），提供攻擊力、招式速度與特殊元素詞條（15% 觸發霜凍）。
* **貼身防具 (Armor)**：如【流雲夜行袍】（良品），提供防禦力與區域地圖夜行隱匿加成。
* **腰佩靈寶 (Accessory)**：如【白玉長生珮】（寶器），提供生命上限與區域地圖行進真氣自回。
* **綜合戰鬥數值引擎**：人物實戰攻擊、防禦與閃避率由「自身屬性 + 武器 + 防具 + 裝備武學 + 裝備心法 + 異常狀態（暈眩、中毒、奮起、受傷）」即時綜合計算。
* **快捷檢視操作**：任何時刻按下快捷鍵 <kbd>C</kbd> 或點擊頂部狀態欄按鈕，即可瞬間喚出人物屬性／裝備背包儀表板。

---

## 5. 模組化自創武學引擎 (Composable Skill System)

捨棄固定技能樹，玩家透過蒐集/領悟四個模組拼裝招式：

$$
\text{自創招式} = \text{起手式 (Frame/Cost)} + \text{運勁軌跡 (Trajectory)} + \text{氣勁屬性 (Qi Affinity)} + \text{收招變異 (Modifier)}
$$

```typescript
export interface MartialMove {
  id: string;
  name: string;
  stance: {
    energyCost: number;       // 能量消耗
    recoveryVulnerability: number; // 破綻倍率 (次回合受擊增傷)
  };
  trajectory: {
    shape: 'LINE' | 'CONE' | 'CIRCLE' | 'SECTOR';
    range: number;
    pierce: boolean;
    knockback: number;        // 擊退格數
  };
  qiAffinity: {
    element: 'YIN' | 'YANG' | 'POISON' | 'PURE';
    damageRatio: number;
    tileReaction?: string;    // 例如 "FREEZE_TERRAIN"
  };
  meridianStrain: {
    targetMeridian: 'LUNG' | 'HEART' | 'LIVER'; // 經脈負荷
    strainValue: number;      // 超載將導致內傷殘疾
  };
}
```

---

## 5. 動態人情圖譜與流言傳播 (Social Graph & Gossip)

NPC 具備獨立認知資料庫，非單純好感度數值。

### 5.1 情感維度與記憶

* `trust` (-100 ~ 100): 信任程度（影響交易折扣、密信交付）。
* `fear` (0 ~ 100): 恐懼程度（影響求饒、逃跑、報官意願）。
* `grudge` (-100 ~ 100): 恩怨值（決定是否暗殺、尋仇或生死相救）。
* `witnessedEvents`: 記錄目擊事件（殺人、偷竊、栽贓）。

### 5.2 流言封包 (Rumor Packet)

* 事件發生時，生成封包沿著「目擊者 $\rightarrow$ 客棧/茶館 $\rightarrow$ 往來商隊」擴散。
* 流言傳播會失真，NPC 依據立場加入偏見（例如：將正派弟子的劫掠美化成義舉）。

---

## 6. 權力真空與江湖生態 (Power Vacuum)

* **所有 NPC 皆可被殺死**：包含掌門、官差、神醫。
* **連鎖反應機制**：
  * 掌門死亡 $\rightarrow$ 觸發門派奪位內訌 $\rightarrow$ 外部仇敵藉機進攻 $\rightarrow$ 該門派秘笈流落黑市。
  * 鏢局全滅 $\rightarrow$ 區域商路中斷 $\rightarrow$ 城鎮物價上漲 $\rightarrow$ 盜匪轉向打劫村莊。

---

## 7. 高自由度回合制戰鬥機制

### 7.1 多種類型地格與移動力消耗 (Terrain Movement Cost)

戰術網格不再只有通行/不通行，而是具備動態能量代價（Cost）：

* **青石地面 (Floor)**: 基準 100 能量。
* **碎石陡坡 (Rubble)**: 130 能量（崎嶇地形，輕微降速）。
* **泥濘沼澤 (Mud)**: 160 能量（黏滯深陷，大幅消耗移動力）。
* **深水淺灘 (Water)**: 200 能量（嚴重阻礙移動，但可被冰系武學凍結）。
* **結冰地面 (Ice Surface)**: 40 能量（摩擦力驟降，疾行或滑行）。
* **堅石障礙 (Wall/Rock)**: 9999 能量（不可穿越，受擊退撞擊會承受震傷與暈眩）。

### 7.2 智能 A* 尋路演算法 (A-Star Pathfinding)

* 敵手 AI 不再採用簡單差值朝向，而是使用具備權重啟發式的 A* 演算法：

  $$
  f(n) = g(n) + h(n)
  $$

  * $g(n)$：真實地形移動消耗累加（會主動繞開高消耗的泥濘/深水與障礙岩壁）。
  * $h(n)$：曼哈頓距離 $\times$ 基礎消耗。
* 若敵手能量不足以支付眼前的高阻力地格（如 200 能量之深水），將自動在原地多輪蓄能再強渡，或選擇繞行青石路。

### 7.3 步數借支與經脈透支 (Energy Overdraw)

* 當回合可按 <kbd>Space</kbd> 強行借支 100 能量（能量總上限為 **250**），用以在單輪內連續施展 2～3 次招式或使用道具。
* 代價：下回合陷入「脫力」狀態，無法行動且承受高暴擊風險。

### 7.4 確定性預判虛影、擊退碰撞與戰術表現 (Telegraphing & Combat Feedback)

* 烈陽掌擊退敵人撞擊岩壁：額外受到 15 點撞擊震傷並**暈眩 1 回合**；撞擊其他實體則雙方平分衝擊傷害。
* **遠距招式限制**：遠距外功彈道無法穿透堅實岩壁 (`WALL`)；當敵人位於相鄰格（曼哈頓距離 $\le 1$）時，遠距外功按鈕自動設為 `disabled` 並禁止出招。
* **戰鬥道具快捷使用**：戰術面板調息按鈕下方提供「隨身可用道具」清單，可於自身回合耗費 **50 能量** 即時服藥療傷回氣。
* **外功招式與受擊視覺回饋**：戰術小地圖施展已裝備之外功武學時，於目標處顯示該武學圖示並漸進淡出；敵我受擊時均顯示上飄淡出的傷害數字，並觸發受擊方圖案震動／閃紅打擊感。

### 7.5 重傷敗北懲罰與天下錢莊通存機制 (Defeat Penalty & Universal Bank)

* **氣血歸零懲罰 (`handlePlayerDefeat`)**：
  1. **送回最近城鎮**：戰鬥中氣血歸零時，強制送回當前區域地圖距離最近的「城鎮市集」（若該分境無城鎮則回退最近客棧或安全點），並恢復氣血、清除異常狀態。
  2. **身上碎銀歸零**：玩家隨身攜帶的碎銀 (`player.gold`) 全數歸零作為懲罰。
  3. **背包及裝備隨機掉落**：從隨身背包與已穿戴裝備中隨機掉落 1 項，掉落機率與主角等級呈正相關：
     $$P(\text{drop}) = \min(0.85,\; 0.15 + (\text{level} - 1) \times 0.035)$$
* **天下錢莊（全部城鎮通用）**：
  * 所有城鎮市集皆提供碎銀存提服務 (`player.bankGold`)，跨區域所有城鎮互通流通。
  * 已存入錢莊之碎銀在重傷敗北時**不會被沒收**。

### 7.6 主線故事與小說文字素材庫 (`StoryCorpus`)

* 取材自《神龍大俠傳》與《巫山傳》整理為結構化雙線文字素材庫（[StoryCorpus.js](file:///d:/Repositories/game-jianghu/src/core/StoryCorpus.js) / [story_corpus.json](file:///d:/Repositories/game-jianghu/data/story_corpus.json)）：
  * **8 章主線故事**：由序章《天目劫火與七十二洞天》至終章《徂徠血戰與劍吼西風》，隨戰鬥勝利與造訪據點自動推進章回、發放獎勵，並將進度持久化於故事存檔 (`player.mainStory`)。
  * **隨機素材池**：包含 16 則客棧說書傳聞 (`STORY_RUMORS`)、12 則漫遊環境見聞 (`STORY_EXPLORE_FLAVORS`)、遇敵開場白 (`STORY_ENCOUNTER_INTROS`)、20 筆主動支線任務 (`BOUNTY` / `ESCORT` / `EXPLORE` / `DELIVERY`) 與 20 筆地形隨機事件 (`TREASURE` / `EPIPHANY` / `HAZARD` / `ENCOUNTER`)。

### 7.7 據點商業、門派互動與介面規範

* **據點商業差異化**：
  * **龍門客棧** (`id=4`)：僅販售 **3 項**藥品道具，並提供打尖投宿（耗費 8 小時、10 兩碎銀回滿氣血）、說書打聽與懸賞接取。
  * **城鎮市集** (`id=3`)：依區域難度（1～5 星）從當前故事物品庫動態挑選 **6 項**對應品階物品（必含 1 種回血藥品），並提供天下錢莊存提服務。
* **門派分舵與總舵**：
  * **門派總舵** (`id=7`)：各門派於世界地圖批次生成時僅出現 1 次，可在此拜師入門成為正式弟子，解鎖高階武學心法。
  * **門派分舵** (`id=6`)：於世界地圖出現比例預設 5%，未入門者僅可學習該門派初階武功與心法。
* **無原生彈窗規範**：全遊戲與所有編輯器工具頁面全面停用瀏覽器原生 `alert()`，統一採用遊戲內自訂模態視窗 (`#modal-game-notice`) 與 Toast 錯誤提示 (`showToast`)。

---

## 8. Web 技術架構選型 (Pixi.js WebGL Engine)

| 模組                 | 選用技術                                  | 技術重點                                                                                                                               |
| :------------------- | :---------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| **渲染管線**   | **Pixi.js v7 (WebGL/WebGPU)**       | 完整的 SceneGraph 場景樹、批次 Sprite/幾何繪製，具備視網膜 High-DPI 適配 (`autoDensity: true`, `resolution: devicePixelRatio`)。   |
| **場景圖架構** | **分層 Container 系統**             | `overworldContainer`（地形網格層、據點標籤層、實體層、大氣光照遮罩層）與 `battleContainer`（戰術網格層、地表化學層、戰鬥實體層）。 |
| **動畫系統**   | **Pixi.js Ticker Loop**             | 每幀執行補間插值（Lerp Animation），角色與敵方在網格間移動時呈現滑順過渡，不再是瞬間跳格。                                             |
| **持久化存檔** | **SQLite-WASM + OPFS**              | 原生檔案系統存取，執行標準 SQL 關聯查詢處理 NPC 複雜人際網與世界狀態。                                                                 |
| **UI 介面**    | **HTML/CSS Overlay**                | 遊戲主畫面用 WebGL Canvas，背包、對話框、修煉介面以 DOM 覆蓋，兼顧排版與可維護性。                                                     |
| **戰報日誌**   | **倒序先進先出佇列 (Reverse FIFO)** | 訊息採「由新到舊 (最新在頂部)」呈現，自動保持最多 200 筆緩衝，移除過期最舊記錄。                                                       |

---

## 9. 異步聯網機制 (Asynchronous Online Features)

1. **骨灰塚與執念化身 (Bones File)**：
   * 玩家死亡後，其遺體、裝備與自創招式上傳至伺服器。
   * 其他玩家探索時可能遇到該「瘋癲劍客/怨靈」，擊敗可獲取其原創秘笈。
2. **江湖大事記同步 (Central Rumor Feed)**：
   * 各玩家存檔中的重大滅門/刺殺事件以匿名形式同步至中央伺服器。
   * 各存檔的客棧說書人會講述其他玩家的世界大事，塑造「千人同演江湖」氛圍。

---

## 10. 後續微調與待辦清單 (Roadmap)

- [ ] **Phase 1: 最小原型 (PoC)**
  - 實作 `TimeScheduler` 與 2D 基礎網格。
  - 串接 Pixi.js 渲染基礎移動與 FOV 陰影視野。
- [ ] **Phase 2: 化學與交互層**
  - 實作火、水、油、冰之元胞自動機邏輯與連鎖反應。
- [ ] **Phase 3: 武學拼裝系統**
  - 招式資料結構建立與網格範圍判定演算法。
- [ ] **Phase 4: NPC AI 與 SQLite 存檔**
  - 建立基於 SQLite-WASM 的關聯資料表與 Utility AI 決策樹。

---

## 11. 自動化測試與品質保證 (`eng/tests/run_all_tests.js`)

執行 `node eng/tests/run_all_tests.js` 可一次驗證以下 **14 套自動化測試**：

1. **WorldClock 時鐘與時辰系統** (`test_world_clock.js`)
2. **A* 智能尋路演算法** (`test_pathfinder.js`)
3. **跨區漫遊與世界邊界狀態機** (`test_chunk_transition.js`)
4. **地圖 Schema 與 Tiled 規範校驗** (`test_map_schema.js`)
5. **移動速度動態補間與防抖鎖定** (`test_movement_dynamics.js`)
6. **全域物品資料 Schema 與三族專屬裝備校驗** (`test_item_schema.js`)
7. **全域武學與心法 20 級成長矩陣與門派加成校驗** (`test_martial_schema.js`)
8. **人物經驗升級、自由潛能點與綜合戰鬥數值引擎** (`test_combat_stats_system.js`)
9. **角色實體、三大種族、非重疊形態與三族平衡** (`test_character_schema.js`)
10. **主角形態進化、等級瓶頸與突破魔物系統** (`test_character_evolution.js`)
11. **故事首頁、獨立存檔打包封裝與設定資料隔離** (`test_story_save_system.js`)
12. **世界地圖一鍵舖滿隨機區域地圖、比例與難度展開引擎** (`test_world_generator.js`)
13. **任務與隨機事件總管、接取獎勵與險地奇遇引擎** (`test_quest_event_schema.js`)
14. **區域地圖與四大設定總管引用一致性與同步引擎** (`test_map_sync.js`)

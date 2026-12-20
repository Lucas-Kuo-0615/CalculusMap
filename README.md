# Calculus Map

**Calculus Map** 是一個以 Stewart《Calculus: Early Transcendentals》單變數微積分教材脈絡為參考的視覺化自學知識地圖。網站以繁體中文講解，重要數學術語附英文，透過概念說明、推導與證明、圖形、例題和練習題，協助學習者逐步建立微積分觀念。

- **Live site:** https://lucas-kuo-0615.github.io/CalculusMap/
- **Repository:** https://github.com/Lucas-Kuo-0615/CalculusMap
- **Current focus:** Chapter 3 — Differentiation Rules；Section 3.1 作為教材品質與互動設計的樣板。

> 本專案是獨立的學習輔助工具，與 James Stewart 或 Cengage Learning 並無隸屬或官方合作關係。教材說明、例題與解答應以原創文字撰寫；課本僅作為章節脈絡與知識範圍的參考，不應大量複製受著作權保護的內容。

---

## 1. Project Goals｜專案目標

1. **以自學為核心：** 內容必須讓沒有老師在旁講解的學生也能理解，不應只列公式或摘要。
2. **依照教材脈絡教學：** 先建立直覺與定義，再說明性質、推導、應用和例題。
3. **數學正確且可驗證：** 公式、定義域、假設、圖形與解答都必須經過檢查。
4. **讓學生主動思考：** 例題先呈現題目，提示與完整解答由學生自行展開。
5. **維持一致的閱讀體驗：** 新增內容應延續既有視覺風格、間距、字體、互動模式與響應式設計。
6. **逐步擴充，不捏造內容：** 尚未完成的章節或工具應明確標示規劃中，不可假裝功能已經實作。

## 2. Current Website Structure｜網站架構

### Main navigation

- **Home：** 專案入口與簡介。
- **Chapter：** 章節導覽。Chapter 3 提供 Section 3.1–3.11 的導覽入口。
- **Playground：** 規劃中的互動數學工具入口；尚未完成的工具必須清楚標示為 Planned，不可宣稱可用。

### Learning page

教材頁以章節與 Section 為單位。Section 3.1 目前作為完整教材樣板，包含：

- 分段 Subheadings 與學習內容
- 概念解說與必要的數學背景
- 公式、推導與證明
- 有數學意義的圖形與視覺解釋
- Worked Examples（題目、提示、完整解答）
- Section Review
- Practice Problems（難度、分層提示、答案）

Section 3.1 的 Subheading 編號如下：

| 編號 | Subheading |
|---|---|
| 01 | Constant Functions |
| 02 | Power Functions |
| 03 | Tangent and Normal Lines |
| 04 | New Derivatives from Old |
| 05 | Exponential Functions |
| 06 | Section Review |
| 07 | Practice Problems |

其他 Section 的內容應依照實際教材脈絡逐步建立。尚未完成的頁面目前可能只有導覽或概念原型，不代表完整教材已完成。

---

## 3. Design Style｜視覺設計風格

整體方向是 **清晰、理性、安靜、易閱讀的數學學習介面**。避免過度裝飾、過度飽和的色彩、過大的留白，以及會干擾數學閱讀的視覺元素。

### Color palette

| 用途 | 色彩 |
|---|---|
| Primary blue | `#4975D0` |
| Main text | `#26364E` |
| Heading / secondary text | `#344660` |
| Body secondary text | `#65758E` |
| Page background | `#F7F8FC` |
| Card background | `#FFFFFF` |
| Border / divider | `#E3E8F2` |
| Formula text | `#304A78` |

**使用原則：**
- 藍色是主要強調色，用於章節編號、互動控制、重點與數學視覺標記。
- 正文以深藍灰色為主，避免整頁使用高飽和藍色。
- 卡片以白色為主，透過細邊框、圓角與輕微底色區分層級。
- 顏色除了美觀，也必須保有足夠對比；不可只靠顏色傳達重要狀態。

### Typography

- **Inter：** 英文介面與一般拉丁字母。
- **Noto Sans TC：** 繁體中文標題與內文。
- **DM Mono：** 章節編號、導覽標籤及小型技術資訊。
- **KaTeX：** 數學公式。

文字層級應清楚：頁面標題、Section 標題、小標題、正文、註解各自有一致的字級與字重。正文以易讀為優先，不可為了塞入更多內容而縮得過小。

### Layout and spacing

- 使用清楚的內容容器、卡片與分段層級。
- 以細邊框和適度圓角建立結構，不使用大量陰影或裝飾。
- 正文行距要足以閱讀；數學推導與例題則應保持緊湊、連續。
- 同一組公式應視為一個整體，避免每條公式之間出現過大的垂直間距。
- 不可用大量空白取代內容層次；也不可將所有內容擠成沒有段落的長牆。
- 手機版必須保持可讀，公式可以橫向捲動，不可因容器寬度而被截斷。

### Components

新增 UI 優先沿用目前的視覺語言：

- 白底、細邊框、圓角卡片
- 藍色章節編號與小型標籤
- 低干擾的展開／收合按鈕
- 具教學意義的公式區塊、證明區塊與圖形區塊
- 清楚的 hover、active、disabled 狀態

不要任意引入另一套色彩、字體、圓角或按鈕風格。若需要新增共用元件，應先確認能否沿用現有元件與 CSS class。

---

## 4. Content & Teaching Standards｜教材撰寫規範

### Language and terminology

- 主要說明使用**繁體中文**。
- 重要數學術語第一次出現時，中文後面附上英文，例如：冪次法則（Power Rule）。
- 數學符號、變數與術語應前後一致。
- 文字要像教材老師在逐步解釋，不可只寫結論、公式或過度濃縮的「天書式」段落。
- 不要假設學生已經知道尚未教過的定理；若必須使用先備知識，先簡短解釋或明確標示。

### Required teaching flow

每個完整 Section 應依照該節實際內容安排，不必為了湊格式而加入不相關段落；但重要知識不可省略。通常應涵蓋：

1. **Learning Objectives：** 學完本節應能理解與完成什麼。
2. **Concept Introduction：** 用直覺、例子或圖形引入概念。
3. **Detailed Explanation：** 逐步解釋定義、性質、條件與使用方式。
4. **Derivation & Proof：** 對重要公式提供完整推導或證明，交代每一步的理由。
5. **Important Formulas：** 整理公式與適用條件。
6. **Graphs & Visual Interpretation：** 圖形必須能幫助理解數學關係。
7. **Worked Examples：** 題目、提示與完整解答。
8. **Applications：** 有意義時連結物理、工程、經濟或其他實際情境。
9. **Common Mistakes：** 說明常見錯誤、容易混淆的觀念與檢查方式。
10. **Practice Problems：** 提供由易到難的練習，並附提示與答案。
11. **Section Summary：** 幫助學生整理本節知識架構。

### Explanation and proof quality

- 證明不能只貼出一串等式；必須說明使用了哪個定義、定理或代數性質。
- 重要推導要交代起點、轉換理由、極限或條件，以及最後結論。
- 若公式只在特定定義域或假設下成立，必須明確寫出條件。
- 區分「例子顯示規律」與「一般性證明」；不能用有限個例子代替證明。
- 不可提前使用尚未教過的微分法則而不作說明。
- 物理應用必須確認變數意義、單位與時間／空間範圍。

### Worked Examples

- 例題預設先顯示**題目**，不要一進頁面就把完整解答攤開。
- 提示與完整解答應可分別展開，讓學生先嘗試再查看。
- 解答應分步書寫，說明每一步為什麼這樣做。
- 難題可提供多層提示，由方向提示逐步深入到關鍵步驟。
- 題目、提示、解答的數學符號與變數必須一致。
- 例題編號應連續且唯一；搬移例題時應移動原內容，不要留下重複副本。

### Practice Problems

目前 Section 3.1 的練習題資料位於 `public/data/practice-3.1.json`，由頁面載入。新增或修改練習題時：

- 維持 JSON 結構與既有欄位：`section`、`title`、`problems`；每題包含 `id`、`difficulty`、`question`、`hints`、`answer`。
- `difficulty` 使用 `easy`、`medium`、`hard`。
- 題目、提示與答案中的數學公式使用 LaTeX。
- 題目要有足夠資訊且敘述明確；答案必須能由題目條件推導。
- 難題應提供有幫助的分層提示；不要只寫「使用某某法則」而沒有方向。
- 新增題目後，檢查 JSON 是否有效、資料是否能成功載入，以及公式是否正常顯示。

---

## 5. Mathematics & LaTeX Rules｜數學與公式規範

**所有數學公式都必須使用 LaTeX 顯示。** 不要在一般段落中以純文字拼寫複雜公式，也不要使用 Unicode 上下標取代正式數學排版。

### Canonical LaTeX format for practice JSON (required)

所有練習題資料（包括 Section 3.1 與 Section 3.2）統一由共用的 `PracticeText31` 元件解析。為了相容既有題庫，渲染器支援以下兩種數學分隔符；新增內容請遵守這套格式：

| 用途 | 寫法 | 顯示方式 |
|---|---|---|
| 行內公式 | `$...# Calculus Map

**Calculus Map** 是一個以 Stewart《Calculus: Early Transcendentals》單變數微積分教材脈絡為參考的視覺化自學知識地圖。網站以繁體中文講解，重要數學術語附英文，透過概念說明、推導與證明、圖形、例題和練習題，協助學習者逐步建立微積分觀念。

- **Live site:** https://lucas-kuo-0615.github.io/CalculusMap/
- **Repository:** https://github.com/Lucas-Kuo-0615/CalculusMap
- **Current focus:** Chapter 3 — Differentiation Rules；Section 3.1 作為教材品質與互動設計的樣板。

> 本專案是獨立的學習輔助工具，與 James Stewart 或 Cengage Learning 並無隸屬或官方合作關係。教材說明、例題與解答應以原創文字撰寫；課本僅作為章節脈絡與知識範圍的參考，不應大量複製受著作權保護的內容。

---

## 1. Project Goals｜專案目標

1. **以自學為核心：** 內容必須讓沒有老師在旁講解的學生也能理解，不應只列公式或摘要。
2. **依照教材脈絡教學：** 先建立直覺與定義，再說明性質、推導、應用和例題。
3. **數學正確且可驗證：** 公式、定義域、假設、圖形與解答都必須經過檢查。
4. **讓學生主動思考：** 例題先呈現題目，提示與完整解答由學生自行展開。
5. **維持一致的閱讀體驗：** 新增內容應延續既有視覺風格、間距、字體、互動模式與響應式設計。
6. **逐步擴充，不捏造內容：** 尚未完成的章節或工具應明確標示規劃中，不可假裝功能已經實作。

## 2. Current Website Structure｜網站架構

### Main navigation

- **Home：** 專案入口與簡介。
- **Chapter：** 章節導覽。Chapter 3 提供 Section 3.1–3.11 的導覽入口。
- **Playground：** 規劃中的互動數學工具入口；尚未完成的工具必須清楚標示為 Planned，不可宣稱可用。

### Learning page

教材頁以章節與 Section 為單位。Section 3.1 目前作為完整教材樣板，包含：

- 分段 Subheadings 與學習內容
- 概念解說與必要的數學背景
- 公式、推導與證明
- 有數學意義的圖形與視覺解釋
- Worked Examples（題目、提示、完整解答）
- Section Review
- Practice Problems（難度、分層提示、答案）

Section 3.1 的 Subheading 編號如下：

| 編號 | Subheading |
|---|---|
| 01 | Constant Functions |
| 02 | Power Functions |
| 03 | Tangent and Normal Lines |
| 04 | New Derivatives from Old |
| 05 | Exponential Functions |
| 06 | Section Review |
| 07 | Practice Problems |

其他 Section 的內容應依照實際教材脈絡逐步建立。尚未完成的頁面目前可能只有導覽或概念原型，不代表完整教材已完成。

---

## 3. Design Style｜視覺設計風格

整體方向是 **清晰、理性、安靜、易閱讀的數學學習介面**。避免過度裝飾、過度飽和的色彩、過大的留白，以及會干擾數學閱讀的視覺元素。

### Color palette

| 用途 | 色彩 |
|---|---|
| Primary blue | `#4975D0` |
| Main text | `#26364E` |
| Heading / secondary text | `#344660` |
| Body secondary text | `#65758E` |
| Page background | `#F7F8FC` |
| Card background | `#FFFFFF` |
| Border / divider | `#E3E8F2` |
| Formula text | `#304A78` |

**使用原則：**
- 藍色是主要強調色，用於章節編號、互動控制、重點與數學視覺標記。
- 正文以深藍灰色為主，避免整頁使用高飽和藍色。
- 卡片以白色為主，透過細邊框、圓角與輕微底色區分層級。
- 顏色除了美觀，也必須保有足夠對比；不可只靠顏色傳達重要狀態。

### Typography

- **Inter：** 英文介面與一般拉丁字母。
- **Noto Sans TC：** 繁體中文標題與內文。
- **DM Mono：** 章節編號、導覽標籤及小型技術資訊。
- **KaTeX：** 數學公式。

文字層級應清楚：頁面標題、Section 標題、小標題、正文、註解各自有一致的字級與字重。正文以易讀為優先，不可為了塞入更多內容而縮得過小。

### Layout and spacing

- 使用清楚的內容容器、卡片與分段層級。
- 以細邊框和適度圓角建立結構，不使用大量陰影或裝飾。
- 正文行距要足以閱讀；數學推導與例題則應保持緊湊、連續。
- 同一組公式應視為一個整體，避免每條公式之間出現過大的垂直間距。
- 不可用大量空白取代內容層次；也不可將所有內容擠成沒有段落的長牆。
- 手機版必須保持可讀，公式可以橫向捲動，不可因容器寬度而被截斷。

### Components

新增 UI 優先沿用目前的視覺語言：

- 白底、細邊框、圓角卡片
- 藍色章節編號與小型標籤
- 低干擾的展開／收合按鈕
- 具教學意義的公式區塊、證明區塊與圖形區塊
- 清楚的 hover、active、disabled 狀態

不要任意引入另一套色彩、字體、圓角或按鈕風格。若需要新增共用元件，應先確認能否沿用現有元件與 CSS class。

---

## 4. Content & Teaching Standards｜教材撰寫規範

### Language and terminology

- 主要說明使用**繁體中文**。
- 重要數學術語第一次出現時，中文後面附上英文，例如：冪次法則（Power Rule）。
- 數學符號、變數與術語應前後一致。
- 文字要像教材老師在逐步解釋，不可只寫結論、公式或過度濃縮的「天書式」段落。
- 不要假設學生已經知道尚未教過的定理；若必須使用先備知識，先簡短解釋或明確標示。

### Required teaching flow

每個完整 Section 應依照該節實際內容安排，不必為了湊格式而加入不相關段落；但重要知識不可省略。通常應涵蓋：

1. **Learning Objectives：** 學完本節應能理解與完成什麼。
2. **Concept Introduction：** 用直覺、例子或圖形引入概念。
3. **Detailed Explanation：** 逐步解釋定義、性質、條件與使用方式。
4. **Derivation & Proof：** 對重要公式提供完整推導或證明，交代每一步的理由。
5. **Important Formulas：** 整理公式與適用條件。
6. **Graphs & Visual Interpretation：** 圖形必須能幫助理解數學關係。
7. **Worked Examples：** 題目、提示與完整解答。
8. **Applications：** 有意義時連結物理、工程、經濟或其他實際情境。
9. **Common Mistakes：** 說明常見錯誤、容易混淆的觀念與檢查方式。
10. **Practice Problems：** 提供由易到難的練習，並附提示與答案。
11. **Section Summary：** 幫助學生整理本節知識架構。

### Explanation and proof quality

- 證明不能只貼出一串等式；必須說明使用了哪個定義、定理或代數性質。
- 重要推導要交代起點、轉換理由、極限或條件，以及最後結論。
- 若公式只在特定定義域或假設下成立，必須明確寫出條件。
- 區分「例子顯示規律」與「一般性證明」；不能用有限個例子代替證明。
- 不可提前使用尚未教過的微分法則而不作說明。
- 物理應用必須確認變數意義、單位與時間／空間範圍。

### Worked Examples

- 例題預設先顯示**題目**，不要一進頁面就把完整解答攤開。
- 提示與完整解答應可分別展開，讓學生先嘗試再查看。
- 解答應分步書寫，說明每一步為什麼這樣做。
- 難題可提供多層提示，由方向提示逐步深入到關鍵步驟。
- 題目、提示、解答的數學符號與變數必須一致。
- 例題編號應連續且唯一；搬移例題時應移動原內容，不要留下重複副本。

### Practice Problems

目前 Section 3.1 的練習題資料位於 `public/data/practice-3.1.json`，由頁面載入。新增或修改練習題時：

- 維持 JSON 結構與既有欄位：`section`、`title`、`problems`；每題包含 `id`、`difficulty`、`question`、`hints`、`answer`。
- `difficulty` 使用 `easy`、`medium`、`hard`。
- 題目、提示與答案中的數學公式使用 LaTeX。
- 題目要有足夠資訊且敘述明確；答案必須能由題目條件推導。
- 難題應提供有幫助的分層提示；不要只寫「使用某某法則」而沒有方向。
- 新增題目後，檢查 JSON 是否有效、資料是否能成功載入，以及公式是否正常顯示。

---

## 5. Mathematics & LaTeX Rules｜數學與公式規範

**所有數學公式都必須使用 LaTeX 顯示。** 不要在一般段落中以純文字拼寫複雜公式，也不要使用 Unicode 上下標取代正式數學排版。

 | 公式嵌在句子中 |
| 獨立公式 | `$...$` | 獨立置中顯示 |

**範例（JSON 字串內容）：**

```json
{
  "question": "求函數 $f(x)=x^2$ 的導數。",
  "answer": "$f'(x)=2x$"
}
```

規則：

1. 行內數學只能使用一對單一美元符號 `$...# Calculus Map

**Calculus Map** 是一個以 Stewart《Calculus: Early Transcendentals》單變數微積分教材脈絡為參考的視覺化自學知識地圖。網站以繁體中文講解，重要數學術語附英文，透過概念說明、推導與證明、圖形、例題和練習題，協助學習者逐步建立微積分觀念。

- **Live site:** https://lucas-kuo-0615.github.io/CalculusMap/
- **Repository:** https://github.com/Lucas-Kuo-0615/CalculusMap
- **Current focus:** Chapter 3 — Differentiation Rules；Section 3.1 作為教材品質與互動設計的樣板。

> 本專案是獨立的學習輔助工具，與 James Stewart 或 Cengage Learning 並無隸屬或官方合作關係。教材說明、例題與解答應以原創文字撰寫；課本僅作為章節脈絡與知識範圍的參考，不應大量複製受著作權保護的內容。

---

## 1. Project Goals｜專案目標

1. **以自學為核心：** 內容必須讓沒有老師在旁講解的學生也能理解，不應只列公式或摘要。
2. **依照教材脈絡教學：** 先建立直覺與定義，再說明性質、推導、應用和例題。
3. **數學正確且可驗證：** 公式、定義域、假設、圖形與解答都必須經過檢查。
4. **讓學生主動思考：** 例題先呈現題目，提示與完整解答由學生自行展開。
5. **維持一致的閱讀體驗：** 新增內容應延續既有視覺風格、間距、字體、互動模式與響應式設計。
6. **逐步擴充，不捏造內容：** 尚未完成的章節或工具應明確標示規劃中，不可假裝功能已經實作。

## 2. Current Website Structure｜網站架構

### Main navigation

- **Home：** 專案入口與簡介。
- **Chapter：** 章節導覽。Chapter 3 提供 Section 3.1–3.11 的導覽入口。
- **Playground：** 規劃中的互動數學工具入口；尚未完成的工具必須清楚標示為 Planned，不可宣稱可用。

### Learning page

教材頁以章節與 Section 為單位。Section 3.1 目前作為完整教材樣板，包含：

- 分段 Subheadings 與學習內容
- 概念解說與必要的數學背景
- 公式、推導與證明
- 有數學意義的圖形與視覺解釋
- Worked Examples（題目、提示、完整解答）
- Section Review
- Practice Problems（難度、分層提示、答案）

Section 3.1 的 Subheading 編號如下：

| 編號 | Subheading |
|---|---|
| 01 | Constant Functions |
| 02 | Power Functions |
| 03 | Tangent and Normal Lines |
| 04 | New Derivatives from Old |
| 05 | Exponential Functions |
| 06 | Section Review |
| 07 | Practice Problems |

其他 Section 的內容應依照實際教材脈絡逐步建立。尚未完成的頁面目前可能只有導覽或概念原型，不代表完整教材已完成。

---

## 3. Design Style｜視覺設計風格

整體方向是 **清晰、理性、安靜、易閱讀的數學學習介面**。避免過度裝飾、過度飽和的色彩、過大的留白，以及會干擾數學閱讀的視覺元素。

### Color palette

| 用途 | 色彩 |
|---|---|
| Primary blue | `#4975D0` |
| Main text | `#26364E` |
| Heading / secondary text | `#344660` |
| Body secondary text | `#65758E` |
| Page background | `#F7F8FC` |
| Card background | `#FFFFFF` |
| Border / divider | `#E3E8F2` |
| Formula text | `#304A78` |

**使用原則：**
- 藍色是主要強調色，用於章節編號、互動控制、重點與數學視覺標記。
- 正文以深藍灰色為主，避免整頁使用高飽和藍色。
- 卡片以白色為主，透過細邊框、圓角與輕微底色區分層級。
- 顏色除了美觀，也必須保有足夠對比；不可只靠顏色傳達重要狀態。

### Typography

- **Inter：** 英文介面與一般拉丁字母。
- **Noto Sans TC：** 繁體中文標題與內文。
- **DM Mono：** 章節編號、導覽標籤及小型技術資訊。
- **KaTeX：** 數學公式。

文字層級應清楚：頁面標題、Section 標題、小標題、正文、註解各自有一致的字級與字重。正文以易讀為優先，不可為了塞入更多內容而縮得過小。

### Layout and spacing

- 使用清楚的內容容器、卡片與分段層級。
- 以細邊框和適度圓角建立結構，不使用大量陰影或裝飾。
- 正文行距要足以閱讀；數學推導與例題則應保持緊湊、連續。
- 同一組公式應視為一個整體，避免每條公式之間出現過大的垂直間距。
- 不可用大量空白取代內容層次；也不可將所有內容擠成沒有段落的長牆。
- 手機版必須保持可讀，公式可以橫向捲動，不可因容器寬度而被截斷。

### Components

新增 UI 優先沿用目前的視覺語言：

- 白底、細邊框、圓角卡片
- 藍色章節編號與小型標籤
- 低干擾的展開／收合按鈕
- 具教學意義的公式區塊、證明區塊與圖形區塊
- 清楚的 hover、active、disabled 狀態

不要任意引入另一套色彩、字體、圓角或按鈕風格。若需要新增共用元件，應先確認能否沿用現有元件與 CSS class。

---

## 4. Content & Teaching Standards｜教材撰寫規範

### Language and terminology

- 主要說明使用**繁體中文**。
- 重要數學術語第一次出現時，中文後面附上英文，例如：冪次法則（Power Rule）。
- 數學符號、變數與術語應前後一致。
- 文字要像教材老師在逐步解釋，不可只寫結論、公式或過度濃縮的「天書式」段落。
- 不要假設學生已經知道尚未教過的定理；若必須使用先備知識，先簡短解釋或明確標示。

### Required teaching flow

每個完整 Section 應依照該節實際內容安排，不必為了湊格式而加入不相關段落；但重要知識不可省略。通常應涵蓋：

1. **Learning Objectives：** 學完本節應能理解與完成什麼。
2. **Concept Introduction：** 用直覺、例子或圖形引入概念。
3. **Detailed Explanation：** 逐步解釋定義、性質、條件與使用方式。
4. **Derivation & Proof：** 對重要公式提供完整推導或證明，交代每一步的理由。
5. **Important Formulas：** 整理公式與適用條件。
6. **Graphs & Visual Interpretation：** 圖形必須能幫助理解數學關係。
7. **Worked Examples：** 題目、提示與完整解答。
8. **Applications：** 有意義時連結物理、工程、經濟或其他實際情境。
9. **Common Mistakes：** 說明常見錯誤、容易混淆的觀念與檢查方式。
10. **Practice Problems：** 提供由易到難的練習，並附提示與答案。
11. **Section Summary：** 幫助學生整理本節知識架構。

### Explanation and proof quality

- 證明不能只貼出一串等式；必須說明使用了哪個定義、定理或代數性質。
- 重要推導要交代起點、轉換理由、極限或條件，以及最後結論。
- 若公式只在特定定義域或假設下成立，必須明確寫出條件。
- 區分「例子顯示規律」與「一般性證明」；不能用有限個例子代替證明。
- 不可提前使用尚未教過的微分法則而不作說明。
- 物理應用必須確認變數意義、單位與時間／空間範圍。

### Worked Examples

- 例題預設先顯示**題目**，不要一進頁面就把完整解答攤開。
- 提示與完整解答應可分別展開，讓學生先嘗試再查看。
- 解答應分步書寫，說明每一步為什麼這樣做。
- 難題可提供多層提示，由方向提示逐步深入到關鍵步驟。
- 題目、提示、解答的數學符號與變數必須一致。
- 例題編號應連續且唯一；搬移例題時應移動原內容，不要留下重複副本。

### Practice Problems

目前 Section 3.1 的練習題資料位於 `public/data/practice-3.1.json`，由頁面載入。新增或修改練習題時：

- 維持 JSON 結構與既有欄位：`section`、`title`、`problems`；每題包含 `id`、`difficulty`、`question`、`hints`、`answer`。
- `difficulty` 使用 `easy`、`medium`、`hard`。
- 題目、提示與答案中的數學公式使用 LaTeX。
- 題目要有足夠資訊且敘述明確；答案必須能由題目條件推導。
- 難題應提供有幫助的分層提示；不要只寫「使用某某法則」而沒有方向。
- 新增題目後，檢查 JSON 是否有效、資料是否能成功載入，以及公式是否正常顯示。

---

## 5. Mathematics & LaTeX Rules｜數學與公式規範

**所有數學公式都必須使用 LaTeX 顯示。** 不要在一般段落中以純文字拼寫複雜公式，也不要使用 Unicode 上下標取代正式數學排版。

；獨立公式使用兩個美元符號 `$...$`，且整行只放公式。
2. 不可把 `$...$` 當成單一美元符號公式處理，也不可將外層美元符號傳入 KaTeX。共用渲染器必須先辨識雙美元符號，再辨識單美元符號。
3. JSON 中的 LaTeX 反斜線必須跳脫。例如 LaTeX 的 `\frac` 在 JSON 原始檔中必須寫成 `\\frac`；`\neq` 必須寫成 `\\neq`。
4. JSON 的換行使用 JSON newline escape（原始檔中的 `\\n`），不要把 LaTeX 命令的反斜線誤當成換行。避免使用以 `\n` 開頭的 LaTeX 命令；需要不等於時使用 `\\neq`。
5. 不要在數學區塊內再包一層美元符號；例如錯誤的 `$$x^2$# Calculus Map

**Calculus Map** 是一個以 Stewart《Calculus: Early Transcendentals》單變數微積分教材脈絡為參考的視覺化自學知識地圖。網站以繁體中文講解，重要數學術語附英文，透過概念說明、推導與證明、圖形、例題和練習題，協助學習者逐步建立微積分觀念。

- **Live site:** https://lucas-kuo-0615.github.io/CalculusMap/
- **Repository:** https://github.com/Lucas-Kuo-0615/CalculusMap
- **Current focus:** Chapter 3 — Differentiation Rules；Section 3.1 作為教材品質與互動設計的樣板。

> 本專案是獨立的學習輔助工具，與 James Stewart 或 Cengage Learning 並無隸屬或官方合作關係。教材說明、例題與解答應以原創文字撰寫；課本僅作為章節脈絡與知識範圍的參考，不應大量複製受著作權保護的內容。

---

## 1. Project Goals｜專案目標

1. **以自學為核心：** 內容必須讓沒有老師在旁講解的學生也能理解，不應只列公式或摘要。
2. **依照教材脈絡教學：** 先建立直覺與定義，再說明性質、推導、應用和例題。
3. **數學正確且可驗證：** 公式、定義域、假設、圖形與解答都必須經過檢查。
4. **讓學生主動思考：** 例題先呈現題目，提示與完整解答由學生自行展開。
5. **維持一致的閱讀體驗：** 新增內容應延續既有視覺風格、間距、字體、互動模式與響應式設計。
6. **逐步擴充，不捏造內容：** 尚未完成的章節或工具應明確標示規劃中，不可假裝功能已經實作。

## 2. Current Website Structure｜網站架構

### Main navigation

- **Home：** 專案入口與簡介。
- **Chapter：** 章節導覽。Chapter 3 提供 Section 3.1–3.11 的導覽入口。
- **Playground：** 規劃中的互動數學工具入口；尚未完成的工具必須清楚標示為 Planned，不可宣稱可用。

### Learning page

教材頁以章節與 Section 為單位。Section 3.1 目前作為完整教材樣板，包含：

- 分段 Subheadings 與學習內容
- 概念解說與必要的數學背景
- 公式、推導與證明
- 有數學意義的圖形與視覺解釋
- Worked Examples（題目、提示、完整解答）
- Section Review
- Practice Problems（難度、分層提示、答案）

Section 3.1 的 Subheading 編號如下：

| 編號 | Subheading |
|---|---|
| 01 | Constant Functions |
| 02 | Power Functions |
| 03 | Tangent and Normal Lines |
| 04 | New Derivatives from Old |
| 05 | Exponential Functions |
| 06 | Section Review |
| 07 | Practice Problems |

其他 Section 的內容應依照實際教材脈絡逐步建立。尚未完成的頁面目前可能只有導覽或概念原型，不代表完整教材已完成。

---

## 3. Design Style｜視覺設計風格

整體方向是 **清晰、理性、安靜、易閱讀的數學學習介面**。避免過度裝飾、過度飽和的色彩、過大的留白，以及會干擾數學閱讀的視覺元素。

### Color palette

| 用途 | 色彩 |
|---|---|
| Primary blue | `#4975D0` |
| Main text | `#26364E` |
| Heading / secondary text | `#344660` |
| Body secondary text | `#65758E` |
| Page background | `#F7F8FC` |
| Card background | `#FFFFFF` |
| Border / divider | `#E3E8F2` |
| Formula text | `#304A78` |

**使用原則：**
- 藍色是主要強調色，用於章節編號、互動控制、重點與數學視覺標記。
- 正文以深藍灰色為主，避免整頁使用高飽和藍色。
- 卡片以白色為主，透過細邊框、圓角與輕微底色區分層級。
- 顏色除了美觀，也必須保有足夠對比；不可只靠顏色傳達重要狀態。

### Typography

- **Inter：** 英文介面與一般拉丁字母。
- **Noto Sans TC：** 繁體中文標題與內文。
- **DM Mono：** 章節編號、導覽標籤及小型技術資訊。
- **KaTeX：** 數學公式。

文字層級應清楚：頁面標題、Section 標題、小標題、正文、註解各自有一致的字級與字重。正文以易讀為優先，不可為了塞入更多內容而縮得過小。

### Layout and spacing

- 使用清楚的內容容器、卡片與分段層級。
- 以細邊框和適度圓角建立結構，不使用大量陰影或裝飾。
- 正文行距要足以閱讀；數學推導與例題則應保持緊湊、連續。
- 同一組公式應視為一個整體，避免每條公式之間出現過大的垂直間距。
- 不可用大量空白取代內容層次；也不可將所有內容擠成沒有段落的長牆。
- 手機版必須保持可讀，公式可以橫向捲動，不可因容器寬度而被截斷。

### Components

新增 UI 優先沿用目前的視覺語言：

- 白底、細邊框、圓角卡片
- 藍色章節編號與小型標籤
- 低干擾的展開／收合按鈕
- 具教學意義的公式區塊、證明區塊與圖形區塊
- 清楚的 hover、active、disabled 狀態

不要任意引入另一套色彩、字體、圓角或按鈕風格。若需要新增共用元件，應先確認能否沿用現有元件與 CSS class。

---

## 4. Content & Teaching Standards｜教材撰寫規範

### Language and terminology

- 主要說明使用**繁體中文**。
- 重要數學術語第一次出現時，中文後面附上英文，例如：冪次法則（Power Rule）。
- 數學符號、變數與術語應前後一致。
- 文字要像教材老師在逐步解釋，不可只寫結論、公式或過度濃縮的「天書式」段落。
- 不要假設學生已經知道尚未教過的定理；若必須使用先備知識，先簡短解釋或明確標示。

### Required teaching flow

每個完整 Section 應依照該節實際內容安排，不必為了湊格式而加入不相關段落；但重要知識不可省略。通常應涵蓋：

1. **Learning Objectives：** 學完本節應能理解與完成什麼。
2. **Concept Introduction：** 用直覺、例子或圖形引入概念。
3. **Detailed Explanation：** 逐步解釋定義、性質、條件與使用方式。
4. **Derivation & Proof：** 對重要公式提供完整推導或證明，交代每一步的理由。
5. **Important Formulas：** 整理公式與適用條件。
6. **Graphs & Visual Interpretation：** 圖形必須能幫助理解數學關係。
7. **Worked Examples：** 題目、提示與完整解答。
8. **Applications：** 有意義時連結物理、工程、經濟或其他實際情境。
9. **Common Mistakes：** 說明常見錯誤、容易混淆的觀念與檢查方式。
10. **Practice Problems：** 提供由易到難的練習，並附提示與答案。
11. **Section Summary：** 幫助學生整理本節知識架構。

### Explanation and proof quality

- 證明不能只貼出一串等式；必須說明使用了哪個定義、定理或代數性質。
- 重要推導要交代起點、轉換理由、極限或條件，以及最後結論。
- 若公式只在特定定義域或假設下成立，必須明確寫出條件。
- 區分「例子顯示規律」與「一般性證明」；不能用有限個例子代替證明。
- 不可提前使用尚未教過的微分法則而不作說明。
- 物理應用必須確認變數意義、單位與時間／空間範圍。

### Worked Examples

- 例題預設先顯示**題目**，不要一進頁面就把完整解答攤開。
- 提示與完整解答應可分別展開，讓學生先嘗試再查看。
- 解答應分步書寫，說明每一步為什麼這樣做。
- 難題可提供多層提示，由方向提示逐步深入到關鍵步驟。
- 題目、提示、解答的數學符號與變數必須一致。
- 例題編號應連續且唯一；搬移例題時應移動原內容，不要留下重複副本。

### Practice Problems

目前 Section 3.1 的練習題資料位於 `public/data/practice-3.1.json`，由頁面載入。新增或修改練習題時：

- 維持 JSON 結構與既有欄位：`section`、`title`、`problems`；每題包含 `id`、`difficulty`、`question`、`hints`、`answer`。
- `difficulty` 使用 `easy`、`medium`、`hard`。
- 題目、提示與答案中的數學公式使用 LaTeX。
- 題目要有足夠資訊且敘述明確；答案必須能由題目條件推導。
- 難題應提供有幫助的分層提示；不要只寫「使用某某法則」而沒有方向。
- 新增題目後，檢查 JSON 是否有效、資料是否能成功載入，以及公式是否正常顯示。

---

## 5. Mathematics & LaTeX Rules｜數學與公式規範

**所有數學公式都必須使用 LaTeX 顯示。** 不要在一般段落中以純文字拼寫複雜公式，也不要使用 Unicode 上下標取代正式數學排版。

 或把 `$x^2# Calculus Map

**Calculus Map** 是一個以 Stewart《Calculus: Early Transcendentals》單變數微積分教材脈絡為參考的視覺化自學知識地圖。網站以繁體中文講解，重要數學術語附英文，透過概念說明、推導與證明、圖形、例題和練習題，協助學習者逐步建立微積分觀念。

- **Live site:** https://lucas-kuo-0615.github.io/CalculusMap/
- **Repository:** https://github.com/Lucas-Kuo-0615/CalculusMap
- **Current focus:** Chapter 3 — Differentiation Rules；Section 3.1 作為教材品質與互動設計的樣板。

> 本專案是獨立的學習輔助工具，與 James Stewart 或 Cengage Learning 並無隸屬或官方合作關係。教材說明、例題與解答應以原創文字撰寫；課本僅作為章節脈絡與知識範圍的參考，不應大量複製受著作權保護的內容。

---

## 1. Project Goals｜專案目標

1. **以自學為核心：** 內容必須讓沒有老師在旁講解的學生也能理解，不應只列公式或摘要。
2. **依照教材脈絡教學：** 先建立直覺與定義，再說明性質、推導、應用和例題。
3. **數學正確且可驗證：** 公式、定義域、假設、圖形與解答都必須經過檢查。
4. **讓學生主動思考：** 例題先呈現題目，提示與完整解答由學生自行展開。
5. **維持一致的閱讀體驗：** 新增內容應延續既有視覺風格、間距、字體、互動模式與響應式設計。
6. **逐步擴充，不捏造內容：** 尚未完成的章節或工具應明確標示規劃中，不可假裝功能已經實作。

## 2. Current Website Structure｜網站架構

### Main navigation

- **Home：** 專案入口與簡介。
- **Chapter：** 章節導覽。Chapter 3 提供 Section 3.1–3.11 的導覽入口。
- **Playground：** 規劃中的互動數學工具入口；尚未完成的工具必須清楚標示為 Planned，不可宣稱可用。

### Learning page

教材頁以章節與 Section 為單位。Section 3.1 目前作為完整教材樣板，包含：

- 分段 Subheadings 與學習內容
- 概念解說與必要的數學背景
- 公式、推導與證明
- 有數學意義的圖形與視覺解釋
- Worked Examples（題目、提示、完整解答）
- Section Review
- Practice Problems（難度、分層提示、答案）

Section 3.1 的 Subheading 編號如下：

| 編號 | Subheading |
|---|---|
| 01 | Constant Functions |
| 02 | Power Functions |
| 03 | Tangent and Normal Lines |
| 04 | New Derivatives from Old |
| 05 | Exponential Functions |
| 06 | Section Review |
| 07 | Practice Problems |

其他 Section 的內容應依照實際教材脈絡逐步建立。尚未完成的頁面目前可能只有導覽或概念原型，不代表完整教材已完成。

---

## 3. Design Style｜視覺設計風格

整體方向是 **清晰、理性、安靜、易閱讀的數學學習介面**。避免過度裝飾、過度飽和的色彩、過大的留白，以及會干擾數學閱讀的視覺元素。

### Color palette

| 用途 | 色彩 |
|---|---|
| Primary blue | `#4975D0` |
| Main text | `#26364E` |
| Heading / secondary text | `#344660` |
| Body secondary text | `#65758E` |
| Page background | `#F7F8FC` |
| Card background | `#FFFFFF` |
| Border / divider | `#E3E8F2` |
| Formula text | `#304A78` |

**使用原則：**
- 藍色是主要強調色，用於章節編號、互動控制、重點與數學視覺標記。
- 正文以深藍灰色為主，避免整頁使用高飽和藍色。
- 卡片以白色為主，透過細邊框、圓角與輕微底色區分層級。
- 顏色除了美觀，也必須保有足夠對比；不可只靠顏色傳達重要狀態。

### Typography

- **Inter：** 英文介面與一般拉丁字母。
- **Noto Sans TC：** 繁體中文標題與內文。
- **DM Mono：** 章節編號、導覽標籤及小型技術資訊。
- **KaTeX：** 數學公式。

文字層級應清楚：頁面標題、Section 標題、小標題、正文、註解各自有一致的字級與字重。正文以易讀為優先，不可為了塞入更多內容而縮得過小。

### Layout and spacing

- 使用清楚的內容容器、卡片與分段層級。
- 以細邊框和適度圓角建立結構，不使用大量陰影或裝飾。
- 正文行距要足以閱讀；數學推導與例題則應保持緊湊、連續。
- 同一組公式應視為一個整體，避免每條公式之間出現過大的垂直間距。
- 不可用大量空白取代內容層次；也不可將所有內容擠成沒有段落的長牆。
- 手機版必須保持可讀，公式可以橫向捲動，不可因容器寬度而被截斷。

### Components

新增 UI 優先沿用目前的視覺語言：

- 白底、細邊框、圓角卡片
- 藍色章節編號與小型標籤
- 低干擾的展開／收合按鈕
- 具教學意義的公式區塊、證明區塊與圖形區塊
- 清楚的 hover、active、disabled 狀態

不要任意引入另一套色彩、字體、圓角或按鈕風格。若需要新增共用元件，應先確認能否沿用現有元件與 CSS class。

---

## 4. Content & Teaching Standards｜教材撰寫規範

### Language and terminology

- 主要說明使用**繁體中文**。
- 重要數學術語第一次出現時，中文後面附上英文，例如：冪次法則（Power Rule）。
- 數學符號、變數與術語應前後一致。
- 文字要像教材老師在逐步解釋，不可只寫結論、公式或過度濃縮的「天書式」段落。
- 不要假設學生已經知道尚未教過的定理；若必須使用先備知識，先簡短解釋或明確標示。

### Required teaching flow

每個完整 Section 應依照該節實際內容安排，不必為了湊格式而加入不相關段落；但重要知識不可省略。通常應涵蓋：

1. **Learning Objectives：** 學完本節應能理解與完成什麼。
2. **Concept Introduction：** 用直覺、例子或圖形引入概念。
3. **Detailed Explanation：** 逐步解釋定義、性質、條件與使用方式。
4. **Derivation & Proof：** 對重要公式提供完整推導或證明，交代每一步的理由。
5. **Important Formulas：** 整理公式與適用條件。
6. **Graphs & Visual Interpretation：** 圖形必須能幫助理解數學關係。
7. **Worked Examples：** 題目、提示與完整解答。
8. **Applications：** 有意義時連結物理、工程、經濟或其他實際情境。
9. **Common Mistakes：** 說明常見錯誤、容易混淆的觀念與檢查方式。
10. **Practice Problems：** 提供由易到難的練習，並附提示與答案。
11. **Section Summary：** 幫助學生整理本節知識架構。

### Explanation and proof quality

- 證明不能只貼出一串等式；必須說明使用了哪個定義、定理或代數性質。
- 重要推導要交代起點、轉換理由、極限或條件，以及最後結論。
- 若公式只在特定定義域或假設下成立，必須明確寫出條件。
- 區分「例子顯示規律」與「一般性證明」；不能用有限個例子代替證明。
- 不可提前使用尚未教過的微分法則而不作說明。
- 物理應用必須確認變數意義、單位與時間／空間範圍。

### Worked Examples

- 例題預設先顯示**題目**，不要一進頁面就把完整解答攤開。
- 提示與完整解答應可分別展開，讓學生先嘗試再查看。
- 解答應分步書寫，說明每一步為什麼這樣做。
- 難題可提供多層提示，由方向提示逐步深入到關鍵步驟。
- 題目、提示、解答的數學符號與變數必須一致。
- 例題編號應連續且唯一；搬移例題時應移動原內容，不要留下重複副本。

### Practice Problems

目前 Section 3.1 的練習題資料位於 `public/data/practice-3.1.json`，由頁面載入。新增或修改練習題時：

- 維持 JSON 結構與既有欄位：`section`、`title`、`problems`；每題包含 `id`、`difficulty`、`question`、`hints`、`answer`。
- `difficulty` 使用 `easy`、`medium`、`hard`。
- 題目、提示與答案中的數學公式使用 LaTeX。
- 題目要有足夠資訊且敘述明確；答案必須能由題目條件推導。
- 難題應提供有幫助的分層提示；不要只寫「使用某某法則」而沒有方向。
- 新增題目後，檢查 JSON 是否有效、資料是否能成功載入，以及公式是否正常顯示。

---

## 5. Mathematics & LaTeX Rules｜數學與公式規範

**所有數學公式都必須使用 LaTeX 顯示。** 不要在一般段落中以純文字拼寫複雜公式，也不要使用 Unicode 上下標取代正式數學排版。

 放進另一個 `$...# Calculus Map

**Calculus Map** 是一個以 Stewart《Calculus: Early Transcendentals》單變數微積分教材脈絡為參考的視覺化自學知識地圖。網站以繁體中文講解，重要數學術語附英文，透過概念說明、推導與證明、圖形、例題和練習題，協助學習者逐步建立微積分觀念。

- **Live site:** https://lucas-kuo-0615.github.io/CalculusMap/
- **Repository:** https://github.com/Lucas-Kuo-0615/CalculusMap
- **Current focus:** Chapter 3 — Differentiation Rules；Section 3.1 作為教材品質與互動設計的樣板。

> 本專案是獨立的學習輔助工具，與 James Stewart 或 Cengage Learning 並無隸屬或官方合作關係。教材說明、例題與解答應以原創文字撰寫；課本僅作為章節脈絡與知識範圍的參考，不應大量複製受著作權保護的內容。

---

## 1. Project Goals｜專案目標

1. **以自學為核心：** 內容必須讓沒有老師在旁講解的學生也能理解，不應只列公式或摘要。
2. **依照教材脈絡教學：** 先建立直覺與定義，再說明性質、推導、應用和例題。
3. **數學正確且可驗證：** 公式、定義域、假設、圖形與解答都必須經過檢查。
4. **讓學生主動思考：** 例題先呈現題目，提示與完整解答由學生自行展開。
5. **維持一致的閱讀體驗：** 新增內容應延續既有視覺風格、間距、字體、互動模式與響應式設計。
6. **逐步擴充，不捏造內容：** 尚未完成的章節或工具應明確標示規劃中，不可假裝功能已經實作。

## 2. Current Website Structure｜網站架構

### Main navigation

- **Home：** 專案入口與簡介。
- **Chapter：** 章節導覽。Chapter 3 提供 Section 3.1–3.11 的導覽入口。
- **Playground：** 規劃中的互動數學工具入口；尚未完成的工具必須清楚標示為 Planned，不可宣稱可用。

### Learning page

教材頁以章節與 Section 為單位。Section 3.1 目前作為完整教材樣板，包含：

- 分段 Subheadings 與學習內容
- 概念解說與必要的數學背景
- 公式、推導與證明
- 有數學意義的圖形與視覺解釋
- Worked Examples（題目、提示、完整解答）
- Section Review
- Practice Problems（難度、分層提示、答案）

Section 3.1 的 Subheading 編號如下：

| 編號 | Subheading |
|---|---|
| 01 | Constant Functions |
| 02 | Power Functions |
| 03 | Tangent and Normal Lines |
| 04 | New Derivatives from Old |
| 05 | Exponential Functions |
| 06 | Section Review |
| 07 | Practice Problems |

其他 Section 的內容應依照實際教材脈絡逐步建立。尚未完成的頁面目前可能只有導覽或概念原型，不代表完整教材已完成。

---

## 3. Design Style｜視覺設計風格

整體方向是 **清晰、理性、安靜、易閱讀的數學學習介面**。避免過度裝飾、過度飽和的色彩、過大的留白，以及會干擾數學閱讀的視覺元素。

### Color palette

| 用途 | 色彩 |
|---|---|
| Primary blue | `#4975D0` |
| Main text | `#26364E` |
| Heading / secondary text | `#344660` |
| Body secondary text | `#65758E` |
| Page background | `#F7F8FC` |
| Card background | `#FFFFFF` |
| Border / divider | `#E3E8F2` |
| Formula text | `#304A78` |

**使用原則：**
- 藍色是主要強調色，用於章節編號、互動控制、重點與數學視覺標記。
- 正文以深藍灰色為主，避免整頁使用高飽和藍色。
- 卡片以白色為主，透過細邊框、圓角與輕微底色區分層級。
- 顏色除了美觀，也必須保有足夠對比；不可只靠顏色傳達重要狀態。

### Typography

- **Inter：** 英文介面與一般拉丁字母。
- **Noto Sans TC：** 繁體中文標題與內文。
- **DM Mono：** 章節編號、導覽標籤及小型技術資訊。
- **KaTeX：** 數學公式。

文字層級應清楚：頁面標題、Section 標題、小標題、正文、註解各自有一致的字級與字重。正文以易讀為優先，不可為了塞入更多內容而縮得過小。

### Layout and spacing

- 使用清楚的內容容器、卡片與分段層級。
- 以細邊框和適度圓角建立結構，不使用大量陰影或裝飾。
- 正文行距要足以閱讀；數學推導與例題則應保持緊湊、連續。
- 同一組公式應視為一個整體，避免每條公式之間出現過大的垂直間距。
- 不可用大量空白取代內容層次；也不可將所有內容擠成沒有段落的長牆。
- 手機版必須保持可讀，公式可以橫向捲動，不可因容器寬度而被截斷。

### Components

新增 UI 優先沿用目前的視覺語言：

- 白底、細邊框、圓角卡片
- 藍色章節編號與小型標籤
- 低干擾的展開／收合按鈕
- 具教學意義的公式區塊、證明區塊與圖形區塊
- 清楚的 hover、active、disabled 狀態

不要任意引入另一套色彩、字體、圓角或按鈕風格。若需要新增共用元件，應先確認能否沿用現有元件與 CSS class。

---

## 4. Content & Teaching Standards｜教材撰寫規範

### Language and terminology

- 主要說明使用**繁體中文**。
- 重要數學術語第一次出現時，中文後面附上英文，例如：冪次法則（Power Rule）。
- 數學符號、變數與術語應前後一致。
- 文字要像教材老師在逐步解釋，不可只寫結論、公式或過度濃縮的「天書式」段落。
- 不要假設學生已經知道尚未教過的定理；若必須使用先備知識，先簡短解釋或明確標示。

### Required teaching flow

每個完整 Section 應依照該節實際內容安排，不必為了湊格式而加入不相關段落；但重要知識不可省略。通常應涵蓋：

1. **Learning Objectives：** 學完本節應能理解與完成什麼。
2. **Concept Introduction：** 用直覺、例子或圖形引入概念。
3. **Detailed Explanation：** 逐步解釋定義、性質、條件與使用方式。
4. **Derivation & Proof：** 對重要公式提供完整推導或證明，交代每一步的理由。
5. **Important Formulas：** 整理公式與適用條件。
6. **Graphs & Visual Interpretation：** 圖形必須能幫助理解數學關係。
7. **Worked Examples：** 題目、提示與完整解答。
8. **Applications：** 有意義時連結物理、工程、經濟或其他實際情境。
9. **Common Mistakes：** 說明常見錯誤、容易混淆的觀念與檢查方式。
10. **Practice Problems：** 提供由易到難的練習，並附提示與答案。
11. **Section Summary：** 幫助學生整理本節知識架構。

### Explanation and proof quality

- 證明不能只貼出一串等式；必須說明使用了哪個定義、定理或代數性質。
- 重要推導要交代起點、轉換理由、極限或條件，以及最後結論。
- 若公式只在特定定義域或假設下成立，必須明確寫出條件。
- 區分「例子顯示規律」與「一般性證明」；不能用有限個例子代替證明。
- 不可提前使用尚未教過的微分法則而不作說明。
- 物理應用必須確認變數意義、單位與時間／空間範圍。

### Worked Examples

- 例題預設先顯示**題目**，不要一進頁面就把完整解答攤開。
- 提示與完整解答應可分別展開，讓學生先嘗試再查看。
- 解答應分步書寫，說明每一步為什麼這樣做。
- 難題可提供多層提示，由方向提示逐步深入到關鍵步驟。
- 題目、提示、解答的數學符號與變數必須一致。
- 例題編號應連續且唯一；搬移例題時應移動原內容，不要留下重複副本。

### Practice Problems

目前 Section 3.1 的練習題資料位於 `public/data/practice-3.1.json`，由頁面載入。新增或修改練習題時：

- 維持 JSON 結構與既有欄位：`section`、`title`、`problems`；每題包含 `id`、`difficulty`、`question`、`hints`、`answer`。
- `difficulty` 使用 `easy`、`medium`、`hard`。
- 題目、提示與答案中的數學公式使用 LaTeX。
- 題目要有足夠資訊且敘述明確；答案必須能由題目條件推導。
- 難題應提供有幫助的分層提示；不要只寫「使用某某法則」而沒有方向。
- 新增題目後，檢查 JSON 是否有效、資料是否能成功載入，以及公式是否正常顯示。

---

## 5. Mathematics & LaTeX Rules｜數學與公式規範

**所有數學公式都必須使用 LaTeX 顯示。** 不要在一般段落中以純文字拼寫複雜公式，也不要使用 Unicode 上下標取代正式數學排版。

。
6. 每次修改題庫後，檢查 JSON 有效性、所有公式分隔符成對，以及 KaTeX build／瀏覽器 console 無 parse error。

Section 3.1 舊資料使用 `$...$`，Section 3.2 舊資料多使用 `$...# Calculus Map

**Calculus Map** 是一個以 Stewart《Calculus: Early Transcendentals》單變數微積分教材脈絡為參考的視覺化自學知識地圖。網站以繁體中文講解，重要數學術語附英文，透過概念說明、推導與證明、圖形、例題和練習題，協助學習者逐步建立微積分觀念。

- **Live site:** https://lucas-kuo-0615.github.io/CalculusMap/
- **Repository:** https://github.com/Lucas-Kuo-0615/CalculusMap
- **Current focus:** Chapter 3 — Differentiation Rules；Section 3.1 作為教材品質與互動設計的樣板。

> 本專案是獨立的學習輔助工具，與 James Stewart 或 Cengage Learning 並無隸屬或官方合作關係。教材說明、例題與解答應以原創文字撰寫；課本僅作為章節脈絡與知識範圍的參考，不應大量複製受著作權保護的內容。

---

## 1. Project Goals｜專案目標

1. **以自學為核心：** 內容必須讓沒有老師在旁講解的學生也能理解，不應只列公式或摘要。
2. **依照教材脈絡教學：** 先建立直覺與定義，再說明性質、推導、應用和例題。
3. **數學正確且可驗證：** 公式、定義域、假設、圖形與解答都必須經過檢查。
4. **讓學生主動思考：** 例題先呈現題目，提示與完整解答由學生自行展開。
5. **維持一致的閱讀體驗：** 新增內容應延續既有視覺風格、間距、字體、互動模式與響應式設計。
6. **逐步擴充，不捏造內容：** 尚未完成的章節或工具應明確標示規劃中，不可假裝功能已經實作。

## 2. Current Website Structure｜網站架構

### Main navigation

- **Home：** 專案入口與簡介。
- **Chapter：** 章節導覽。Chapter 3 提供 Section 3.1–3.11 的導覽入口。
- **Playground：** 規劃中的互動數學工具入口；尚未完成的工具必須清楚標示為 Planned，不可宣稱可用。

### Learning page

教材頁以章節與 Section 為單位。Section 3.1 目前作為完整教材樣板，包含：

- 分段 Subheadings 與學習內容
- 概念解說與必要的數學背景
- 公式、推導與證明
- 有數學意義的圖形與視覺解釋
- Worked Examples（題目、提示、完整解答）
- Section Review
- Practice Problems（難度、分層提示、答案）

Section 3.1 的 Subheading 編號如下：

| 編號 | Subheading |
|---|---|
| 01 | Constant Functions |
| 02 | Power Functions |
| 03 | Tangent and Normal Lines |
| 04 | New Derivatives from Old |
| 05 | Exponential Functions |
| 06 | Section Review |
| 07 | Practice Problems |

其他 Section 的內容應依照實際教材脈絡逐步建立。尚未完成的頁面目前可能只有導覽或概念原型，不代表完整教材已完成。

---

## 3. Design Style｜視覺設計風格

整體方向是 **清晰、理性、安靜、易閱讀的數學學習介面**。避免過度裝飾、過度飽和的色彩、過大的留白，以及會干擾數學閱讀的視覺元素。

### Color palette

| 用途 | 色彩 |
|---|---|
| Primary blue | `#4975D0` |
| Main text | `#26364E` |
| Heading / secondary text | `#344660` |
| Body secondary text | `#65758E` |
| Page background | `#F7F8FC` |
| Card background | `#FFFFFF` |
| Border / divider | `#E3E8F2` |
| Formula text | `#304A78` |

**使用原則：**
- 藍色是主要強調色，用於章節編號、互動控制、重點與數學視覺標記。
- 正文以深藍灰色為主，避免整頁使用高飽和藍色。
- 卡片以白色為主，透過細邊框、圓角與輕微底色區分層級。
- 顏色除了美觀，也必須保有足夠對比；不可只靠顏色傳達重要狀態。

### Typography

- **Inter：** 英文介面與一般拉丁字母。
- **Noto Sans TC：** 繁體中文標題與內文。
- **DM Mono：** 章節編號、導覽標籤及小型技術資訊。
- **KaTeX：** 數學公式。

文字層級應清楚：頁面標題、Section 標題、小標題、正文、註解各自有一致的字級與字重。正文以易讀為優先，不可為了塞入更多內容而縮得過小。

### Layout and spacing

- 使用清楚的內容容器、卡片與分段層級。
- 以細邊框和適度圓角建立結構，不使用大量陰影或裝飾。
- 正文行距要足以閱讀；數學推導與例題則應保持緊湊、連續。
- 同一組公式應視為一個整體，避免每條公式之間出現過大的垂直間距。
- 不可用大量空白取代內容層次；也不可將所有內容擠成沒有段落的長牆。
- 手機版必須保持可讀，公式可以橫向捲動，不可因容器寬度而被截斷。

### Components

新增 UI 優先沿用目前的視覺語言：

- 白底、細邊框、圓角卡片
- 藍色章節編號與小型標籤
- 低干擾的展開／收合按鈕
- 具教學意義的公式區塊、證明區塊與圖形區塊
- 清楚的 hover、active、disabled 狀態

不要任意引入另一套色彩、字體、圓角或按鈕風格。若需要新增共用元件，應先確認能否沿用現有元件與 CSS class。

---

## 4. Content & Teaching Standards｜教材撰寫規範

### Language and terminology

- 主要說明使用**繁體中文**。
- 重要數學術語第一次出現時，中文後面附上英文，例如：冪次法則（Power Rule）。
- 數學符號、變數與術語應前後一致。
- 文字要像教材老師在逐步解釋，不可只寫結論、公式或過度濃縮的「天書式」段落。
- 不要假設學生已經知道尚未教過的定理；若必須使用先備知識，先簡短解釋或明確標示。

### Required teaching flow

每個完整 Section 應依照該節實際內容安排，不必為了湊格式而加入不相關段落；但重要知識不可省略。通常應涵蓋：

1. **Learning Objectives：** 學完本節應能理解與完成什麼。
2. **Concept Introduction：** 用直覺、例子或圖形引入概念。
3. **Detailed Explanation：** 逐步解釋定義、性質、條件與使用方式。
4. **Derivation & Proof：** 對重要公式提供完整推導或證明，交代每一步的理由。
5. **Important Formulas：** 整理公式與適用條件。
6. **Graphs & Visual Interpretation：** 圖形必須能幫助理解數學關係。
7. **Worked Examples：** 題目、提示與完整解答。
8. **Applications：** 有意義時連結物理、工程、經濟或其他實際情境。
9. **Common Mistakes：** 說明常見錯誤、容易混淆的觀念與檢查方式。
10. **Practice Problems：** 提供由易到難的練習，並附提示與答案。
11. **Section Summary：** 幫助學生整理本節知識架構。

### Explanation and proof quality

- 證明不能只貼出一串等式；必須說明使用了哪個定義、定理或代數性質。
- 重要推導要交代起點、轉換理由、極限或條件，以及最後結論。
- 若公式只在特定定義域或假設下成立，必須明確寫出條件。
- 區分「例子顯示規律」與「一般性證明」；不能用有限個例子代替證明。
- 不可提前使用尚未教過的微分法則而不作說明。
- 物理應用必須確認變數意義、單位與時間／空間範圍。

### Worked Examples

- 例題預設先顯示**題目**，不要一進頁面就把完整解答攤開。
- 提示與完整解答應可分別展開，讓學生先嘗試再查看。
- 解答應分步書寫，說明每一步為什麼這樣做。
- 難題可提供多層提示，由方向提示逐步深入到關鍵步驟。
- 題目、提示、解答的數學符號與變數必須一致。
- 例題編號應連續且唯一；搬移例題時應移動原內容，不要留下重複副本。

### Practice Problems

目前 Section 3.1 的練習題資料位於 `public/data/practice-3.1.json`，由頁面載入。新增或修改練習題時：

- 維持 JSON 結構與既有欄位：`section`、`title`、`problems`；每題包含 `id`、`difficulty`、`question`、`hints`、`answer`。
- `difficulty` 使用 `easy`、`medium`、`hard`。
- 題目、提示與答案中的數學公式使用 LaTeX。
- 題目要有足夠資訊且敘述明確；答案必須能由題目條件推導。
- 難題應提供有幫助的分層提示；不要只寫「使用某某法則」而沒有方向。
- 新增題目後，檢查 JSON 是否有效、資料是否能成功載入，以及公式是否正常顯示。

---

## 5. Mathematics & LaTeX Rules｜數學與公式規範

**所有數學公式都必須使用 LaTeX 顯示。** 不要在一般段落中以純文字拼寫複雜公式，也不要使用 Unicode 上下標取代正式數學排版。

。兩者都由同一個共用元件支援；新題目請依上表格式撰寫，不要再新增第三種數學標記慣例。

### React / KaTeX implementation

目前 `src/main.jsx` 提供 `M` 元件，使用 KaTeX 將 LaTeX 字串渲染成公式：

```jsx
<M tex="f'(x)=3x^2" />
<M display={false} tex="x^2" />
```

- 預設 `display=true`，用於獨立置中的公式。
- `display={false}` 用於段落中的行內公式。
- 新增公式時優先使用 `M`，不要自行建立另一套數學渲染方式。
- LaTeX 命令需使用正確反斜線與大括號，並檢查 KaTeX 是否能正常解析。

### Critical JSX rule: never leave raw LaTeX braces in JSX text

React JSX 會把文字中的大括號 `{...}` 解讀為 JavaScript expression。若直接在 JSX 文字中輸入類似 `x^{n-1}`，React 可能會把 `{n-1}` 當成程式碼，導致執行期錯誤，例如 `ReferenceError: n is not defined`。

**錯誤示範：**

```jsx
<p>冪次法則得到 x^{n-1}。</p>
```

**正確示範：**

```jsx
<p>冪次法則得到 <M display={false} tex="x^{n-1}" />。</p>
```

任何包含數學上下標、集合、分段函數或 LaTeX 大括號的內容，都應放進 `M` 元件或其他明確處理數學的元件中。不要因為公式很短就直接把大括號寫在 JSX 純文字裡。

### Formula review checklist

- [ ] 所有數學式都使用 LaTeX。
- [ ] KaTeX 沒有 parse error。
- [ ] JSX 純文字中沒有未處理的數學大括號。
- [ ] 指數、分數、括號、絕對值與導數記號正確。
- [ ] 公式中的變數與正文一致。
- [ ] 定義域、限制條件與單位沒有遺漏。
- [ ] 行內公式與獨立公式使用適當的顯示模式。
- [ ] 手機寬度下公式仍可閱讀。

---

## 6. Mathematical Graph Standards｜數學圖形規範

圖形是教學工具，不是裝飾。每張圖都必須有明確的教學目的，且圖形內容必須與數學敘述一致。

- 圖形必須根據函數與數學關係精確繪製，不可憑視覺印象手動畫出近似線條。
- 曲線、切線、法線、截距、極值點與標記位置必須正確。
- 切線必須在指定點具有正確斜率；不可只是看起來接近曲線。
- 若座標軸比例不同，應避免造成斜率或幾何關係的錯誤視覺印象；需要比較角度或垂直關係時，應維持適當的等比例座標。
- 圖上的點、線、標籤與圖說必須互相對應。
- 圖說應指出圖形要學生觀察的數學現象，而不是只重述函數名稱。
- 若圖形使用數值取樣，需檢查取樣密度、定義域、漸近線與不連續點，避免錯誤連線。
- 不可加入與教學內容無關的裝飾圖或不具數學意義的視覺元素。

新增或修改圖形後，至少要檢查：函數公式、取樣範圍、座標範圍、特殊點、導數／切線斜率，以及圖說。

---

## 7. Interaction & Accessibility｜互動與可用性

- 互動控制必須真的執行其標示的功能，不可只有外觀。
- 展開／收合內容應有清楚的按鈕標籤與狀態。
- 題目與解答分離，避免破壞學生先思考再查看的學習流程。
- 按鈕、連結與控制項應可辨識，並保有 hover、focus、active、disabled 等狀態。
- 不要把重要內容只藏在 hover 中；觸控裝置也必須能使用。
- 使用語意清楚的 HTML 元素與可理解的文字標籤。
- 圖形應提供適當的替代說明；顏色不能成為唯一辨識方式。
- 需檢查桌面與手機版，不可讓內容溢出、按鈕難以點擊或公式被裁切。

---

## 8. Technical Stack｜技術架構

| Technology | Purpose |
|---|---|
| React 18 | UI components and interactions |
| Vite 6 | Development server and production build |
| KaTeX | Mathematical typesetting |
| lucide-react | Interface icons |
| CSS | Layout, visual system and responsive styles |
| GitHub Pages | Static site hosting |
| GitHub Actions | Build and deployment workflow |

### Project files

```text
.
├── public/
│   └── data/
│       ├── practice-3.1.json
│       └── practice-3.2.json
├── src/
│   ├── components/
│   │   └── LessonComponents.jsx  # Shared math, proof, example and practice components
│   ├── lessons/
│   │   └── lesson03/
│   │       └── sections/
│   │           ├── Section31.jsx
│   │           └── Section32.jsx
│   ├── main.jsx                  # App shell, navigation and section selection
│   └── style.css                 # Global styles and design system
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
└── vite.config.js
```

### Module organization rules

- `main.jsx` is the application entry and navigation layer. Do not add full lesson content or section-specific teaching components here.
- Each textbook section belongs in `src/lessons/lessonXX/sections/`, named `SectionXY.jsx` (for example, `Section31.jsx`).
- Components reused across multiple lessons or sections belong in `src/components/`. Keep their APIs stable and avoid duplicated implementations.
- Components used only by one lesson should live inside that lesson's folder; components used only by one section can remain in its section file until reuse is justified.
- Keep practice problem data in separate files under `public/data/`, using the naming pattern `practice-X.Y.json`.
- Keep the existing visual system centralized. Do not create section-specific visual styles unless a section genuinely needs them.
- Split files by responsibility, not by individual paragraph, formula, or tiny UI element. Avoid both a monolithic file and excessive fragmentation.
- When adding a new section, follow this structure and preserve existing section behavior. Do not rewrite completed lesson content as part of unrelated feature work.

### Local development

Requirements: Node.js 20 (same major version used by the deployment workflow).

```bash
npm install
npm run dev
```

### Production build

Run the production build before pushing changes:

```bash
npm run build
```

Vite outputs the production site to `dist/`. The project base path is `/CalculusMap/` in `vite.config.js`; preserve this path when changing deployment configuration or asset URLs.

### Deployment

- The GitHub Actions workflow is `.github/workflows/deploy.yml`.
- A push to `main` triggers the build and GitHub Pages deployment.
- The workflow runs `npm install`, `npm run build`, uploads `dist/`, and deploys it to GitHub Pages.
- Workflow success must include a successful **deploy** job, not only a successful build job.
- Check the latest Actions run before reporting a deployment as complete.

---

## 9. Development Rules & Things to Watch｜開發注意事項

### Before changing code

1. Read the existing implementation and reuse its components and conventions.
2. Keep the scope of a change narrow. If the task only asks for a README update, do not change application source files.
3. Do not replace completed content, simplify proofs, remove examples, or alter unrelated sections without explicit approval.
4. When moving content or renumbering subsections, preserve the original question, hints, solution and explanation unless the task explicitly requests edits.
5. Fetch the latest file version before updating it; do not overwrite newer work with an outdated copy.

### Before committing

- [ ] Confirm the change matches the requested scope.
- [ ] Check JSX syntax and React runtime-sensitive expressions.
- [ ] Check all KaTeX formulas and JSX brace usage.
- [ ] Check mathematical correctness, definitions and domain restrictions.
- [ ] Check graph geometry and labels if a graph changed.
- [ ] Check mobile and desktop layouts if UI or CSS changed.
- [ ] Run `npm run build`.
- [ ] Review the final diff to ensure unrelated content was not changed.

### After pushing

- [ ] Confirm the new commit is on the intended branch.
- [ ] Check the matching GitHub Actions run.
- [ ] Confirm the build job succeeded.
- [ ] Confirm the deploy job succeeded.
- [ ] Only then report that the change is deployed.

### Avoid these regressions

- Raw LaTeX braces in JSX text causing `ReferenceError`.
- Malformed LaTeX causing KaTeX parse errors.
- Incorrect or visually misleading tangent and normal lines.
- Missing domain restrictions or invalid assumptions in formulas.
- Examples showing their answers before the learner chooses to reveal them.
- Large, inconsistent margins between related formulas.
- Duplicate examples or incorrect subsection numbering.
- Claiming a planned Playground tool or placeholder Section is already implemented.
- Changing unrelated finished content while fixing a small issue.

---

## 10. Contribution Principle｜最重要的原則

**Teach accurately. Explain completely. Draw mathematically. Design consistently. Change only what is necessary. Verify before deploying.**

Calculus Map should grow into a reliable self-study resource. Every new page or feature must improve mathematical understanding without sacrificing correctness, readability, consistency, or the work already completed.

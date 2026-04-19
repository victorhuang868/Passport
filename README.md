# Passport — 数字通勤通行证

移动端 Web 页面（`www/`），目标可通过 **Capacitor** 打包为 **Android** APK。界面参考月票样式：蓝顶栏与水印、白底卡片、绿色信息区、底部须知与蓝底栏。

## 功能

- **最顶白栏**：与票样一致——白底、居中「VÉ THÁNG + 月份」与灰色 `appvn5.foxconn.com`，右侧 **×** 关闭（无历史时尝试 `window.close()`）；月份与票卡蓝条标题同步。
- **更换头像**：点击头像照片区域即可选图（无底部文字条）；压缩后写入 `localStorage`（键 `passport_avatar_data_url`）；按钮保留 `aria-label` 供读屏。
- **修改姓名与工号**：点击绿卡上**蓝色工号丝带**（浅黄绿小圆点 + 工号）；保存后写入 `localStorage`（键 `passport_employee_name`、`passport_employee_id`），并同步顶栏、丝带工号、水印与「Họ tên/姓名」字段。
- **实时时间**：`YYYY-MM-DD HH:mm:ss`，对齐整秒后每秒刷新。
- **PASS 闪烁**：绿卡左列 **PASS** 黑 / 白两色交替，**动画周期约 0.7s**（`pass-blink`，`@keyframes` 控制 `color`）。
- **票卡右侧信息**：**`#passFields`** 六行结构写在 **`www/index.html`**（`data-pass-fields-static`）；样式仍由 **`style.css`** 的 **`.ticket__fields`、`.field-row*`** 控制。保存姓名后 **`renderFields()`** 仅同步 **`#passFieldNameValue`** 与 `employee.name`；部門、期限等改 HTML 即可。**原因**为两行块：首行 **`Lý do/原因：`** 与 **`KTX…-`** 同行，次行 **`Grand phoenix`** 与首行左缘对齐；**`.field-row__reason-val`** 虚线、**`--accent`** 行大写。
- **底部须知**：白底红字、**居中**、**加粗**，中文两行 + 越南文三行，文案与票样一致（防假票须上传肖像、司机查验等）。
- **姓名(工号)水印**：**仍仅三个区域**（`#wmBandHeader` / `#wmBandGreen` / `#wmBandWarn`）；每区**只占一行横带**（固定 `height` + `repeat-x`），横带内文案横向重复；**底蓝栏** `#wmFooter` 仍为斜向水印。
- **顶栏问候**：蓝条左侧 **FOXCONN** 为位图 `www/img/foxconn-logo.png`（`.bar__logo-img`，尺寸较小）；右上角叠 **®**（`.bar__logo-reg`）；右侧 `你好,` 与下一行 `姓名(工号)` **左对齐**（与票样相同，「你」与「黃」同一垂线）。
- **绿卡左右栏**：右侧资料较高时，左侧栏**顶端对齐**（不再被拉成与右侧同高）；左列头像为**近正方形**（`126×126`，在 **`138px`** 宽栏内左右留白），上圆角与丝带衔接；`PASS` 为黑白闪烁大字。
- **绿卡区域高度**：**`.ticket__body`** 高度随左右列内容而定，**已去掉过大 `min-height`**，仅保留适中 **`padding`**；左列丝带 / PASS / 时间、右列字段行距仍影响总高。
- **工号丝带**：中段钢蓝 `#4488B8`、左右两侧 **`www/img/ribbon-end-left.png` / `ribbon-end-right.png`**（竖条端图，**缺口处为透明**以便绿卡底色透出）拼出燕尾效果、浅黄绿圆点、**白字衬线**工号；**圆点 + 工号在 `.ribbon__inner` 内水平居中**。
- **底部浏览栏**：蓝底栏「VN - IT APP」之下增加浅灰仿 WebView 工具栏——后退、前进、刷新、分享、更多；含底部安全区内边距；分享优先 `navigator.share`，否则尝试复制链接。

## 本地预览

直接用浏览器打开：`www/index.html`。

或使用任意静态服务器（在项目根目录）：

```bash
cd E:\Coding\Passport
npx --yes serve www -p 8080
```

## GitHub Pages 部署

静态页在 **`www/`**，已配置 **GitHub Actions**（`.github/workflows/deploy-github-pages.yml`）：把 **`www`** 作为整站根目录上传到 Pages。

### 操作步骤（按顺序做）

**A. 在 GitHub 上建仓库**

1. 浏览器打开 [https://github.com](https://github.com) 并登录。  
2. 右上角 **+** → **New repository**。  
3. **Repository name** 填仓库名（例如 `Passport`），**Public**（公开仓库用 Pages 免费）。  
4. **不要**勾选「Add a README」（本地已有项目时避免冲突），点 **Create repository**。  
5. 创建完成后页面会显示 **推送已有仓库的命令**，记下里面的 **HTTPS 或 SSH 地址**（形如 `https://github.com/你的用户名/Passport.git`）。

**B. 在电脑上把项目推上去（首次）**

在 **`E:\Coding\Passport`** 打开终端（PowerShell），若从未初始化过 Git：

```bash
cd E:\Coding\Passport
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

若提示登录：按 GitHub 要求用 **浏览器登录** 或 **Personal Access Token**（不要用账号密码直接推）。

**C. 打开 GitHub Pages（用 Actions 发布）**

1. 打开 GitHub 上该仓库 → **Settings**（设置）。  
2. 左侧点 **Pages**。  
3. **Build and deployment** → **Source** 选 **GitHub Actions**（不要选 *Deploy from a branch*）。  
4. 若第一次使用 Actions，到 **Actions** 标签页，按提示 **启用 workflows**（如有）。  
5. 推送 **`main`** 或 **`master`** 会自动跑 **Deploy GitHub Pages**；也可 **Actions** → 选中该 workflow → **Run workflow** 手动跑一次。  
6. 等该 workflow **全部绿色勾** 后，再回到 **Settings → Pages**，顶部会显示 **Visit site** 或站点地址。

**D. 访问网址**

一般为：

`https://你的用户名.github.io/仓库名/`

（仓库名区分大小写路径；页面里 `css/`、`js/`、`img/` 为相对路径，与此地址兼容。）

**说明**

- **私有仓库**使用 Pages 需 GitHub **付费**套餐；**公开仓库**免费。  
- 若 workflow 报错，到 **Actions** 点开红色失败记录查看日志；常见为未把 **Pages → Source** 设为 **GitHub Actions**。

## Android 打包

1. 安装 [Node.js](https://nodejs.org/) 与 [Android Studio](https://developer.android.com/studio)（含 Android SDK）。首次构建前需让 Gradle 能找到 SDK：**设置环境变量 `ANDROID_HOME`**（指向 SDK 目录，常见为 `%LOCALAPPDATA%\Android\Sdk`），或在 **`android/local.properties`** 中写入一行（路径按本机修改，反斜杠要写成 `\\`），例如：  
   `sdk.dir=C\:\\Users\\你的用户名\\AppData\\Local\\Android\\Sdk`  
   或本机示例：`sdk.dir=D\:\\Development\\AndroidSDK`  
   该文件已列入 **`.gitignore`**，勿提交仓库。
2. 在项目根目录执行：`npm install`
3. 若尚未生成原生工程：`npx cap add android`（本仓库已含 **`android/`** 时可跳过）
4. 同步 Web 资源：`npx cap sync android`
5. 打开工程：`npx cap open android`，在 Android Studio 中 **Build → Build APK**；或在 **`android`** 目录执行 **`.\gradlew.bat assembleDebug`**，调试包路径一般为 **`android\app\build\outputs\apk\debug\app-debug.apk`**。

应用 ID 默认为 `com.passport.demo`，可在 `capacitor.config.json` 中修改 `appId`。

## 修改资料

- **在页面上改**：点击**蓝色工号丝带**修改姓名、工号（见上文 `localStorage` 键名）。
- **改默认值**：编辑 `www/js/app.js` 中的 `employee`（`name`、`employeeId`、`headerMonth` 等）。若已保存过姓名工号，启动时会覆盖默认姓名与工号。
- **改右侧除姓名外的展示文案**（部門、單位、費用代碼、期限、原因）：直接改 **`www/index.html`** 里 **`#passFields`** 内对应 **`span`/`div`** 文本（结构与 **`style.css`** 中 `.field-row*` 一致）。

## 更新记录

### 001

* 更新时间：2026-04-18 23:39:50
* 涉及模块：`www/` 前端、`package.json`、`capacitor.config.json`、`.gitignore`、`README.md`
* 功能变更：按新版示意图重做顶栏（你好+姓名工号、水印）、白卡片票体、绿区圆角头像与蓝丝带工号、字段虚线分隔、底部红字须知、底栏「VN - IT APP © 2026」；实现可换头像、整秒对齐的实时时钟、PASS 每秒黑白闪烁；恢复根目录 `package.json` 与 Capacitor 配置。
* 实现说明：主色 `#1E88E5`、绿色区 `#2E7D32` 系渐变；PASS 使用 `@keyframes` 周期 1s 线性无限循环（黑 / 白各占约一半时间）；水印为 SVG pattern 平铺背景；删除根目录遗留空 `css/`、`js/` 文件夹以免与 `www` 混淆。

### 002

* 更新时间：2026-04-18 23:42:19
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：顶栏增加「编辑资料」入口；弹窗内可修改姓名与工号并持久化；界面各处姓名、工号、水印与姓名字段联动更新。
* 实现说明：使用 `localStorage` 键 `passport_employee_name`、`passport_employee_id`；启动时 `loadProfileFromStorage` 合并默认值并写回 `employee.fields` 首条姓名；`Escape` 或遮罩关闭弹窗。

### 003

* 更新时间：2026-04-18 23:44:36
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：蓝色工号丝带改为可点击按钮，点击后与「编辑资料」相同，打开修改姓名与工号弹窗。
* 实现说明：丝带使用 `<button type="button" class="ribbon" id="btnOpenProfileRibbon">`；样式上重置 `border`/`font`、增加 `:active` 与 `:focus-visible` 反馈；`wireProfileModal` 中绑定该按钮与原有顶栏入口。

### 004

* 更新时间：2026-04-18 23:45:23
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：移除顶栏「编辑资料」按钮；修改姓名与工号仅通过蓝色工号丝带进入弹窗。
* 实现说明：删除 `btnOpenProfile` 与 `.bar__edit` 样式，顶栏问候区恢复为纯文本布局；`wireProfileModal` 仅监听 `btnOpenProfileRibbon`。

### 005

* 更新时间：2026-04-18 23:54:18
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：右侧字段改为与票样一致——**同一行**先写标签（如 `Họ tên/姓名`），**紧接着**写对应内容（如姓名）；多栏仍从上到下依次排列。
* 实现说明：`passFields` 使用 `div.field-row` 内 `span.field-row__label` + `span.field-row__value`，`display: flex; flex-direction: row` 与 `flex-wrap` 保证窄屏时内容可换行；栏底保留虚线分隔。

### 006

* 更新时间：2026-04-19 00:00:27
* 涉及模块：`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：右侧信息区对齐参考模板——`标签：值` 单行排版、左对齐；冒号使用全角 `：`；去掉整行底部分隔线，改为**仅数值** `border-bottom` 虚线；长文案自然换行并对多行使用 `box-decoration-break: clone` 保持下划线观感。
* 实现说明：`renderFields` 增加 `span.field-row__colon`；`field-row` 改为 `display: block` + `inline` 子元素以贴合票样文本流。

### 007

* 更新时间：2026-04-19 00:02:12
* 涉及模块：`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：票卡底部须知改为票样指定全文（繁中两行 + 越南文三行，换行与原文一致）；样式为居中、粗体、鲜红色（`#e30613`）。
* 实现说明：使用 `p.ticket__warn-text` 与 `<br />` 固定五行；未叠加水印文字以免与票样截图中非文案元素混淆。

### 008

* 更新时间：2026-04-19 00:04:52
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：在票卡绿色区域（头像 + 右侧字段）背后增加与顶栏同源的「姓名(工号)」重复平铺水印。
* 实现说明：`ticket__body` 内新增绝对定位 `#wmTicketBody`；`watermarkTicketBodySvgDataUrl` 使用 SVG pattern 与深绿半透明 `fill`；左栏与 `passFields` 设 `z-index: 1` 保证正文与按钮在水印之上；`applyWatermarks` 同步更新该层。

### 009

* 更新时间：2026-04-19 00:07:03
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：顶栏右侧问候区由右对齐改为纵向 `flex` + `align-items: flex-start`，使「你好,」与「姓名(工号)」两行**左侧文字对齐**，与票样一致。
* 实现说明：`.bar__hello` 使用 `flex-direction: column` 与 `text-align: left`；整体仍在顶栏 `space-between` 中靠右，仅块内文字左齐。

### 010

* 更新时间：2026-04-19 00:09:28
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：绿卡 `.ticket__body` 增加 `align-items: flex-start`，避免左侧栏被纵向撑开；缩小丝带与 PASS 的 `margin-top`、去掉 PASS 区 `min-height`；`PASS` 由约 `1.85rem` 调至 `1.28rem`；时间与 PASS 间距略收；整体 `padding` 略减。
* 实现说明：右侧较长时左侧内容贴顶排列，视觉上「整体上提」，与参考图左右比例更一致。

### 011

* 更新时间：2026-04-19 00:10:27
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：绿卡 `.ticket__body` 纵向拉长——`padding` 改为约 `20px / 22px`，`min-height: 312px`；右侧 `.field-row` 间距 `14px`、行高略增；左侧丝带 / PASS / 时间 `margin-top` 略增；`ticket__fields` 增加少量底内边距。
* 实现说明：内容超过 `min-height` 时区域仍随内容增高，避免裁切。

### 012

* 更新时间：2026-04-19 00:11:06
* 涉及模块：`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：去掉头像底部「更换照片」提示条及对应样式；整张照片区域仍为可点击按钮，换头像逻辑不变。
* 实现说明：删除 `span.photo__hint` 与 `.photo__hint` 规则；`#btnPhoto` 上 `aria-label="点击更换头像"` 保留无障碍说明。

### 013

* 更新时间：2026-04-19 00:12:30
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：工号丝带 `.ribbon` 改为票样样式——浅天蓝平色 `#6ec5ea`、对称 `clip-path` 六边形鱼尾口、去掉圆角与投影；圆点改为淡黄 `#fff9c4`；略增内边距避免文字被切口裁切。
* 实现说明：同时添加 `-webkit-clip-path` 以兼容 WebKit；`.ribbon__id` 明确白字粗体。

### 014

* 更新时间：2026-04-19 00:13:55
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：修正工号丝带 `clip-path`——由左右**外凸**尖角改为左右**向内凹**（左右边中点顶点分别偏向 `7%`、`93%` 纵轴位置），与票样「咬边」丝带一致。
* 实现说明：外轮廓先走满宽矩形四角，再在左右中腰各折向带身内侧形成 V 形缺口。

### 015

* 更新时间：2026-04-19 00:15:07
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：在整页最上方增加票样**白底顶栏**（居中月票标题 + 域名、右侧关闭）；`initHeader` 同步更新 `#appTopTitle` 与票卡 `#cardMonthTitle`；新增 `initClose` 绑定 `#btnClose`。
* 实现说明：`.app-top` 使用 `position: relative` + 绝对定位关闭键，正文区 `padding-right` 为 × 留出空间；顶栏置于 `.app` 内、`bar--header` 之上，顺序与参考长图一致。

### 016

* 更新时间：2026-04-19 00:16:54
* 涉及模块：`www/js/app.js`、`www/css/style.css`、`README.md`
* 功能变更：**費用代碼**（`Mã chi phí/…`）行改为票样第二张版式：第一行仅中越标签 + 全角冒号；第二行单独显示代码，**仅第二行**加白色虚线下划线、字重更粗。
* 实现说明：`isCostCodeField` 匹配标签中的 `chi phí` / `費用代碼` / `费用代码`；输出 `field-row--cost` 与 `.field-row__stack-label` / `.field-row__stack-value`；其余字段仍为单行 `标签：值`。

### 017

* 更新时间：2026-04-19 00:18:43
* 涉及模块：`www/js/app.js`、`www/css/style.css`、`README.md`
* 功能变更：**原因**（`Lý do/原因`）行改为票样第二张：`标签：` 与正文同一流式排版，**标签无下划线**；原因正文为粗体白字、`border-bottom` 虚线，并用 `box-decoration-break: clone` 使**换行后每一行**均有虚线；`float` 标签 + `overflow:hidden` 包裹使换行与值首对齐。
* 实现说明：`isReasonField` 匹配 `Lý do` / `原因`；与費用代碼、默认行并列分支渲染。

### 018

* 更新时间：2026-04-19 00:21:10
* 涉及模块：`www/js/app.js`、`www/css/style.css`、`README.md`
* 功能变更：绿卡右侧字段整体字号略增（基线 `0.86rem`、費用代碼值 `0.9rem`、默认行取值 `font-weight:600`）；**原因**文案在匹配 `… - Grand…` 时在 `Grand` 前插入换行，使第二行以 `Grand phoenix` 开头，与票样第二张一致。
* 实现说明：`formatReasonValueForDisplay` 使用正则拆分并拼接已转义的 `<br />`；其它原因文案无匹配时仍整段转义输出。

### 019

* 更新时间：2026-04-19 00:22:31
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：左侧头像区对齐票样**图二**——`.photo` 改为白底 `padding`、外圆角 `14px`、柔和投影；内图 `border-radius:10px`；去掉深绿底与 `overflow:hidden` 裁切阴影；左栏略加宽；丝带背景略提亮为 `#7ec8ea`、与相框间距微调；工号 `tabular-nums`。
* 实现说明：`clip-path` 内凹丝带逻辑未改；`index.html` 结构不变。

### 020

* 更新时间：2026-04-19 00:23:27
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：撤销 **019** 中头像区「白底相框 + 加宽左栏 + 丝带色与排版微调」，恢复为深绿底 `128×128` 圆角头像、左栏 `138px`、丝带 `#6ec5ea` 与 `margin-top:10px` 等原样式。
* 实现说明：按用户要求整体回退图二头像条改动，其它功能（内凹丝带形状、右侧字段等）保持不变。

### 021

* 更新时间：2026-04-18 18:42:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：工号丝带对齐票样**图二**——`clip-path` 改为左右**向外燕尾**（凸尖）；背景为亮天蓝纵向渐变；工号 `.ribbon__id` 使用衬线字体与略大字号；圆点略大、淡黄 `#fff59d`。
* 实现说明：与图一「向内凹咬边」区分；顶栏与头像区未改。

### 022

* 更新时间：2026-04-18 19:18:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：工号丝带按参考图修正**整体形状**——恢复左右**向内凹** V 切口（非向外燕尾）；丝带改为中深蓝实色 `#3684AF`；圆点改为青柠绿 `#ADD877`；增加 `box-shadow` 轻浮起效果；保留衬线工号。
* 实现说明：重点对齐切口几何与配色，亮度/渐变不再作为主导；`7%`/`93%` 与上下 `36%`/`64%` 控制咬边深浅，可按实机截图微调。

### 023

* 更新时间：2026-04-18 20:05:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：按用户要求撤销 **022**，工号丝带恢复为 **021** 样式——向外燕尾 `clip-path`、亮天蓝渐变、淡黄圆点 `#fff59d`、无 `box-shadow`。
* 实现说明：`.ribbon__id` 衬线字号等保持与 021 一致，未再改动。

### 024

* 更新时间：2026-04-18 20:32:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：丝带工号 `.ribbon__id` 按票样改为**特粗衬线**（`font-weight: 900`）、略放大字号，并叠加**右下深色多层阴影**以呈现白字立体浮雕感。
* 实现说明：未引入外链字体，依赖系统 Rockwell / Georgia 等；阴影层数与色值可按实机再微调。

### 025

* 更新时间：2026-04-18 21:05:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：工号丝带对齐新票样图——**向内凹** `clip-path`、背景改为中蓝实色 `#3B86B0`；圆点改为 `#B5D77D`；工号改为白字衬线 `font-weight: 700` 并**移除** 024 的多层立体 `text-shadow`。
* 实现说明：`7%`/`93%` 与 `36%`/`64%` 控制咬边深度；与此前亮蓝渐变、外凸燕尾、淡黄点、凸字阴影方案区分。

### 026

* 更新时间：2026-04-18 22:10:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：在保留 HTML 结构前提下精修丝带样式——`clip-path` 改为更短更浅的左右小切角（`4%`/`96%`、`43%`/`57%`）；降低 `padding` 与 `margin-top`；背景 `#3A81A5`；圆点 `7px`/`#B6D97C`；工号约 `0.68rem`；收紧 `gap` 与字距。
* 实现说明：参数注释写在 `style.css` 对应属性旁，便于对照目标图继续微调。

### 027

* 更新时间：2026-04-19 12:40:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：在页面最底部（蓝底 `bar--footer` 之下）新增 `.browser-bar`：浅灰底、五枚 SVG 图标按钮（后退/前进为浅灰样式、刷新/分享/更多为深色）；`initBrowserBar` 绑定 `history`、刷新、`share`/剪贴板；「更多」仅占位无菜单。
* 实现说明：`padding-bottom` 含 `env(safe-area-inset-bottom)`；`file://` 下分享多回退到 `prompt` 复制。

### 028

* 更新时间：2026-04-19 14:08:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：蓝条左侧 Logo 文案由 `FOXCONN` 改为 `FOXCONN` + 上标 **®**（HTML `&reg;`），样式类 `.bar__logo-reg` 控制字号与垂直位置。
* 实现说明：`aria-hidden="true"` 避免读屏重复朗读；角标位置可微调 `top` / `font-size`。

### 029

* 更新时间：2026-04-19 15:02:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/img/foxconn-logo.png`、`README.md`
* 功能变更：蓝条左侧 Logo 由文字 + ® 改为 **PNG 图片** `img/foxconn-logo.png`；删除 `.bar__logo-reg` 样式；`.bar__logo` 仅作容器，`.bar__logo-img` 控制高度与 `max-width`、轻微 `drop-shadow`。
* 实现说明：源图由用户提供；若需更换只需替换同路径文件并保持大致横向比例即可。

### 030

* 更新时间：2026-04-19 16:12:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：缩小 `.bar__logo-img`；去掉 `drop-shadow` 以消除 Logo 下方伪「横线」；在 `.bar__logo` 内增加绝对定位的 **®**（`.bar__logo-reg`）。
* 实现说明：`®` 相对字标容器 `top`/`right`/`font-size` 可按新 Logo 裁切再微调。

### 031

* 更新时间：2026-04-19 16:45:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：`.bar__logo-reg` 的 `right` 由 `0` 改为 `-7px`，使 **®** 相对字标框向右移，减轻与最后一笔重叠。
* 实现说明：仍重叠可调为 `-9px`；太外可调 `-4px`。

### 032

* 更新时间：2026-04-19 17:25:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：为 `style.css` 增加**文件头样式地图**（分区与 `index.html` 对应说明），并在各主要选择器前补充**中文区块注释**（白顶栏、蓝顶条、票卡、绿卡、丝带、字段、弹窗、底栏等），便于自行对照修改。
* 实现说明：未改任何样式取值；逻辑与文案仍以 `index.html`、`app.js` 为准。

### 033

* 更新时间：2026-04-19 18:05:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：在 `:root` 变量、`.ticket__col--photo` / `.photo` / `.photo__img`、蓝条 Logo/问候、`.ticket__body` 与水印、`.ribbon`（含 `clip-path` 顶点说明）、`.ribbon__dot` / `.ribbon__id`、PASS 与时间等块中，为**主要属性逐条补充中文说明**（作用与可调方向）。
* 实现说明：未改样式取值；其余选择器仍保留区块级注释，可按同样方式自行补全。

### 034

* 更新时间：2026-04-19 18:35:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：`.ribbon` 的 `margin-top` 由 `8px` 改为 `0`，使头像与工号丝带纵向紧贴，减少中间绿底缝隙。
* 实现说明：若仍觉有缝，可检查 `.photo` 的 `box-shadow` 是否造成视觉间隔，或给 `.ribbon` 设极小负 `margin-top`（如 `-2px`）慎用以免遮挡圆角。

### 035

* 更新时间：2026-04-19 18:50:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：按用户要求撤销 **034**，`.ribbon` 的 `margin-top` 恢复为 `8px`（头像与工号丝带之间保留原间距）。
* 实现说明：与 034 前行为一致。

### 036

* 更新时间：2026-04-19 19:05:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：`PASS` 黑白闪烁动画由周期 **1s** 改为 **0.65s**，整体闪频略加快。
* 实现说明：仍约各占半周期黑/白；若要再快可继续缩短 `.pass` 的 `animation` 时长（不宜过短以免刺眼）。

### 037

* 更新时间：2026-04-19 19:40:00
* 涉及模块：`www/css/style.css`、`www/index.html`、`README.md`
* 功能变更：头像 `.photo` 改为与左栏同宽 **138×156**、**仅上圆角**（底边直角）；`.ribbon` **`margin-top: 0`** 与头像底贴齐；`avatarImg` 的 `width`/`height` 属性与展示尺寸一致。
* 实现说明：照片仍 `object-fit: cover` 裁切填满，非几何拉伸变形；若仍要缝可调丝带 `padding-top` 或头像 `height`。

### 038

* 更新时间：2026-04-19 20:02:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：绿卡右侧 `#passFields` 区域调**紧凑**——`.ticket__fields` 略减字号与行高；`.field-row` / `.field-row--reason` 下边距由 `14px` 改为 `9px`；值下划线 `padding-bottom` 略减；費用代碼与原因行的字号、行高、标签与代码间距同步收紧。
* 实现说明：与票样图二「行更密」一致；若仍嫌松可再减 `.field-row` 的 `margin-bottom` 或 `.ticket__fields` 的 `line-height`。

### 039

* 更新时间：2026-04-19 20:28:00
* 涉及模块：`www/js/app.js`、`README.md`
* 功能变更：`applyWatermarks` 中不再为 **`#wmTicketBody`** 设置斜向姓名(工号) SVG 背景，改为 **`background-image: none`**，绿卡内暗绿水印消失；`watermarkTicketBodySvgDataUrl` 仍保留代码内注释说明恢复方式。
* 实现说明：顶栏/底栏 `#wmHeader` / `#wmFooter` 水印逻辑未改。

### 040

* 更新时间：2026-04-19 21:10:00
* 涉及模块：`www/js/app.js`、`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：顶蓝条、绿卡、须知区三处增加**横向**重复 `姓名(工号)` 水印（`watermarkHeaderHorizontalDataUrl`、`watermarkGreenHorizontalDataUrl`、`watermarkWarnHorizontalDataUrl`）；`#wmHeader` 不再使用斜向 tile；`#wmFooter` 仍用原斜向 `watermarkSvgDataUrl`；须知内新增 `#wmTicketWarn` 与 `.ticket__warn-watermark` / `.ticket__warn` 定位。
* 实现说明：横向密度由 SVG pattern 宽高与 `background-size`（`#wmHeader`、`.ticket__body-watermark`、`.ticket__warn-watermark`）控制。

### 041

* 更新时间：2026-04-19 21:45:00
* 涉及模块：`www/js/app.js`、`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：按用户要求改为**每条红线位置只显示 1 次**「姓名(工号)」共 **3 处**：`#wmBandHeader` / `#wmBandGreen` / `#wmBandWarn`（DOM 文本 + `.wm-band` 样式）；移除顶栏 `#wmHeader`、绿卡 `#wmTicketBody`、须知全铺 `#wmTicketWarn` 及三处 SVG 平铺函数；底栏 `#wmFooter` 斜向水印不变。
* 实现说明：顶/绿为 `position:absolute` + `top:50%` 居中；须知带在正文 `p` 之后流式排列。

### 042

* 更新时间：2026-04-19 22:05:00
* 涉及模块：`www/js/app.js`、`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：在保留「仅三处区域」前提下，将 `#wmBandHeader` / `#wmBandGreen` / `#wmBandWarn` 改回 **SVG `background-image` 横向平铺重复**；须知区水印层回到正文 `p` 之前以便整片铺底；`applyWatermarks` 清空节点文本仅设背景图。
* 实现说明：疏密仍由 SVG pattern 宽高与 CSS `background-size` 控制。

### 043

* 更新时间：2026-04-19 22:28:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：`.wm-band` 改为 **`background-repeat: repeat-x`** 且顶/绿为**垂直居中窄条**（`height` 与 `background-size` 与 JS SVG 行高一致）；须知 `#wmBandWarn` 为**底部一条横带**；须知区 **`padding-bottom`** 加大为横带留空。
* 实现说明：纵向不再 `repeat`/`inset` 满铺，仅一行内横向重复。

### 044

* 更新时间：2026-04-18 23:58:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：须知白底区 **红字末行与底部水印横带之间的留白** 与 **顶边到首行红字** 的留白对齐（同为 `14px` 量级）。
* 实现说明：`.ticket__warn` 的 `padding-bottom` 由 `42px` 改为 `56px`（`padding-top` + 目标间距 + `.wm-band--warn` 高度 `30px` + `bottom: 12px`）；样式表内保留计算公式注释，若改顶 padding 或横带高度需同步重算。

### 045

* 更新时间：2026-04-18 12:10:00
* 涉及模块：`www/js/app.js`、`www/index.html`、`README.md`
* 功能变更：示例默认工号由 **`F1338341`** 改为 **`f1338341`**（首字母小写）；顶栏姓名行与丝带占位文案同步。
* 实现说明：仅改 `employee.employeeId` 与 `index.html` 首屏占位；若浏览器已存 `localStorage` 键 `passport_employee_id`，仍以已存值为准，需在弹窗中重存或清除该键后才会看到新默认。

### 046

* 更新时间：2026-04-18 12:22:00
* 涉及模块：`www/js/app.js`、`www/index.html`、`README.md`
* 功能变更：**仅水印背景**（顶/绿/须知横带 + 底栏斜向）中工号首字 **`F`→`f`**；**顶栏姓名行**与**丝带工号**仍显示 **`employee.employeeId` 原样（大写 F）**；默认工号恢复为 **`F1338341`**。
* 实现说明：新增 `watermarkEmployeeLabel()`，`applyWatermarks` 使用该字符串生成 SVG；规则为工号以 **`F`** 开头时水印用 **`f` + 余下部分**，否则不变。

### 047

* 更新时间：2026-04-18 12:35:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：绿卡 `#wmBandGreen` 横向水印带 **整体上移**，竖向中心由 **`top: 50%`** 改为 **`top: 36%`**（仍 `translateY(-50%)`），大致对齐右侧 **費用代碼～期限** 行区域。
* 实现说明：仅改 `.wm-band--green`；若票体高度或字段行距后续调整，可单独改 **`top` 百分比**微调水印高度。

### 048

* 更新时间：2026-04-18 12:48:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：绿卡 **右侧字段区整体左移、可写宽度略增**：`.ticket__body` 的 **`gap`** 由 **`14px`** 改为 **`8px`**，左右 **`padding`** 由 **`14px`** 改为 **`12px`**。
* 实现说明：主要靠前缩 **头像列与 `#passFields` 间距** 让文字更靠左；若仍嫌窄可继续减 **`gap`** 或略减 **`.ticket__col--photo` / `.photo` 宽度**（会压缩头像）。

### 049

* 更新时间：2026-04-18 13:05:00
* 涉及模块：`www/css/style.css`、`www/index.html`、`README.md`
* 功能变更：绿卡**左列**对齐参考票样——头像 **`138×138`**、上圆角略收；丝带 **左对齐圆点+工号**、底色 **`#4488B8`**、工号改 **无衬线**；**`PASS`** 改为**静态黑字 + 轻阴影**（移除 **`pass-blink`**）；时间 **略小纯白**、与 PASS 间距略收。
* 实现说明：`index.html` 中头像 `img` 的 `width/height` 与 `.photo` 一致；`meta description` 去掉「PASS 闪烁」表述。

### 050

* 更新时间：2026-04-18 13:22:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：**图二**齿孔感——在 **`.ticket__body` 与 `.ticket__warn` 之间** 增加 **`.ticket__tear`**（深绿底 + 居中一条白色横点 `repeating-linear-gradient`）；**图一**——原因第二行 **`Grand phoenix`** 包一层 **`.field-row__reason-grand`**，加粗略大、无衬线、色散式 `text-shadow`、去掉该行虚线下划线；**`.ticket__warn` 底 padding** 恢复为 **`56px`**（与底横水印留白公式一致）。
* 实现说明：`formatReasonValueForDisplay` 在匹配 `Grand` 分行时输出带 class 的 `span`；齿孔条高 **`12px`**、伪元素 **`3px`** 高，周期 **`13px`**（白 **`6px`**）可按票样再调。

### 051

* 更新时间：2026-04-18 13:40:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`www/js/app.js`、`README.md`
* 功能变更：**撤销 050**：移除 **`.ticket__tear`** 齿孔条；移除 **`.field-row__reason-grand`** 与 `formatReasonValueForDisplay` 中的包裹 `span`；原因第二行恢复与普通原因值相同的虚线样式。
* 实现说明：须知区 **`.ticket__warn` 的 `padding-bottom: 56px`** 保留（底横水印留白，与 044 一致），未随齿孔一并还原。

### 052

* 更新时间：2026-04-18 14:02:00
* 涉及模块：`www/css/style.css`、`www/index.html`、`README.md`
* 功能变更：恢复 **`PASS`** 的 **黑白闪烁**（`animation: pass-blink 0.7s linear infinite` + `@keyframes pass-blink` 切换 `color`）；保留当前字号 **`1.36rem`** 与字距。
* 实现说明：049 曾为对齐某张票样改为静态黑字；现按使用需求改回闪烁；`meta description` 已恢复「PASS 闪烁」表述。

### 053

* 更新时间：2026-04-18 14:18:00
* 涉及模块：`www/css/style.css`、`www/index.html`、`README.md`
* 功能变更：头像 **`.photo`** 由 **`138×138`** 改为 **`126×126`**，在左栏 **`138px`** 内**左右各约缩进 6px**（视觉上「图片两边向里收」）；丝带仍 **`width:100%`** 贴栏宽。
* 实现说明：缩进量由 **`.photo` 宽高** 与栏宽差值决定；若要更窄/更宽可改 **`126`**（与 **`#avatarImg` 的 width/height`** 保持一致）。

### 054

* 更新时间：2026-04-18 14:28:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：工号丝带 **`.ribbon`** 内「圆点 + 工号」由 **`justify-content: flex-start`** 改为 **`center`**，**`padding`** 改为左右对称 **`7px 12px`**，避免视觉上偏左。
* 实现说明：若需略偏右可试 **`justify-content: flex-end`**，或保留 **`center`** 只调 **`padding-left` / `padding-right`** 微调。

### 055

* 更新时间：2026-04-19 13:10:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：**原因行** `.field-row__reason-inner` 由 **float + clearfix** 改为 **`display: grid`**（`max-content` + `minmax(0,1fr)`），值区 **`display:block`** + **`word-break: break-word`**，修复手机端 **「Grand phoenix」第二行顶到整行最左**、虚线与文字错位等问题。
* 实现说明：`renderFields` 的 DOM 结构未改，仅 CSS；`formatReasonValueForDisplay` 的 `<br />` 仍在值列内换行。

### 056

* 更新时间：2026-04-19 13:45:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：**撤销 055**：原因区 **`.field-row__reason-inner`** 恢复为 **`float` + `::after` clearfix**，**`.field-row__reason-label-float`** 恢复 **`float: left`**，**`.field-row__reason-value-inline`** 恢复 **`display: inline`**；**`.field-row--reason`** 下边距恢复 **`9px`**（修正误改为 `0px` 的情况）。
* 实现说明：与 055 前布局一致；若手机端换行仍顶格，可再考虑 Grid 或其它方案。

### 057

* 更新时间：2026-04-19 14:05:00
* 涉及模块：`www/css/style.css`、`www/index.html`、`README.md`
* 功能变更：**对齐 056 当时样式**：原因区恢复 **float + clearfix**（撤销误改回的 Grid）；头像 **`.photo`** 恢复 **`126×126`**、**`border-radius: 10px 10px 0 0`**；**`#avatarImg`** 尺寸同步；**`.ticket__warn`** 底 **`padding-bottom: 56px`**；**`.wm-band--green`** 的 **`top`** 恢复为 **`36%`**（与 047 记录一致）。
* 实现说明：**048**（`gap`/`padding`）、**054**（丝带居中）未改动，已与 056 前序记录一致；若本地还曾改过其它选择器，以本条条目为准再对照。

### 058

* 更新时间：2026-04-19 15:12:00
* 涉及模块：`www/index.html`、`www/js/app.js`、`README.md`
* 功能变更：绿卡右侧 **`#passFields`** 六行（姓名、部門、單位、費用代碼、期限、原因）**改为静态写在 `index.html`**，带 **`data-pass-fields-static`**；**`employee.fields`** 从 **`app.js` 移除**；**`renderFields()`** 仅将 **`#passFieldNameValue`** 与 **`employee.name`** 同步；删除 **`isCostCodeField` / `isReasonField` / `formatReasonValueForDisplay`** 及原 `innerHTML` 拼接逻辑。
* 实现说明：原因行换行仍为 HTML 内 **`<br />`**；改部門/期限等请编辑 **`index.html`** 对应文本。

### 059

* 更新时间：2026-04-19 15:40:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：原因值两行各包 **`span.field-row__reason-line`**，**虚线下划线**改在该类上；**`.field-row__reason-value-inline`** 去掉 **`border-bottom`** 与 **`box-decoration-break`**。
* 实现说明：**iOS Safari** 对 **`inline` + `<br />` + `border-bottom` + `-webkit-box-decoration-break: clone`** 常导致**换行后第二段无下划线**；拆成两个 **`inline` 子元素**后每段各自 **`border-bottom`**，表现与桌面一致。

### 060

* 更新时间：2026-04-19 16:05:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：原因值区 **`.field-row__reason-value-inline`** 改为 **`display:block; overflow:hidden`**（与 **`float` 标签**并排时形成 **BFC**）；**`.field-row__reason-line`** 改为 **`display:block; width:fit-content`**，两行之间用 **`margin-top`**，去掉 **`<br />`**。
* 实现说明：**红米 / MIUI 自带浏览器**等仍可能在「标签 **float** + 值区多段 **inline**」下漏画第二行 **`border-bottom`**；改为**块级行**后各引擎绘制虚线更一致。

### 061

* 更新时间：2026-04-19 16:22:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：**`.ticket__body`** 去掉 **`min-height: 312px`**（避免内容没这么高时底部一大块空绿）；**`padding`** 改为 **`16px 12px 16px`**（修正此前底 **`1px`** 异常并略收紧上下）。
* 实现说明：若仍嫌底空，可再略减 **`padding-bottom`** 或收紧 **`.field-row` 行距**；若担心内容过少时过扁，可改为较小 **`min-height`**（如 **`260px`**）而非固定 **`312px`**。

### 062

* 更新时间：2026-04-19 16:38:00
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：原因值区 **`.field-row__reason-value-inline`** 改为 **`display:flex; flex-direction:column; align-items:flex-start`**，第二行 **`.field-row__reason-line`** 增加 **`transform: translateX(-0.28em)`** 略左移；标签 **`padding-right`** **`2px`→`1px`**。
* 实现说明：仍保留 **`overflow:hidden`** 与 float 并排；若左移过量与「Lý do」叠字，可改小 **`translateX`** 或改回 **`0`**。

### 063

* 更新时间：2026-04-19 17:02:00
* 涉及模块：`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：**原因区**按票样重排：去掉 **float / flex 值区**，改为两行 **`<p class="field-row__reason-row">`**；首行 **`Lý do/原因：` + `KTX BÊN NGOÀI -`** 同行；次行仅 **`Grand phoenix`**，与首行**左对齐**；**`.field-row__reason-val`** 使用 **`border-bottom: 1px dotted`**，**`--accent`** 行 **`text-transform: uppercase`**；行距收紧（**`margin-top: 0.08em`**）。
* 实现说明：标签字重 **`600`**、值 **`800`**；若文案改长需防换行，可给首行 **`p`** 加 **`word-break`** 或调字号。

### 064

* 更新时间：2026-04-19 13:48:10
* 涉及模块：`www/img/`（`ribbon-end-left.png`、`ribbon-end-right.png`）、`www/index.html`、`www/css/style.css`、`README.md`
* 功能变更：工号丝带由 **`clip-path` 伪燕尾** 改为 **图一 + 图二** 左右端贴图拼接，视觉对齐票样 **图三**（钢蓝中段、两侧绿尖缺口）；工号字体改为 **衬线**（`Georgia` 等）。
* 实现说明：资源从 Cursor 工程 **`assets`** 中对应 **`image-b0317c1f-*`（左）**、**`image-9015c7f6-*`（右）** 复制到 **`www/img/`** 短文件名；**`#btnOpenProfileRibbon`** 内增加 **`.ribbon__cap--left/right`** 与 **`.ribbon__inner`**；端条 **`background-size: auto 100%`**、固定约 **`14px`** 宽，与左列绿底衔接；若端图与背景色差，可替换 PNG 或微调 **`flex-basis`**。

### 065

* 更新时间：2026-04-19 14:01:24
* 涉及模块：`www/css/style.css`、`README.md`
* 功能变更：票卡蓝条 **`#cardMonthTitle`** 与副标题 **`XE ĐI LÀM…`** 两行间距收紧。
* 实现说明：**`.ticket__head-sub`** 的 **`margin-top`** 由 **`6px`** 改为 **`2px`**；**`.ticket__head-title`** 增加 **`line-height: 1.15`**；副标题 **`line-height`** **`1.4`→`1.3`**。若仍嫌疏/挤，继续调 **`margin-top`** 或两行各自的 **`line-height`**。

### 066

* 更新时间：2026-04-19 14:07:18
* 涉及模块：`www/img/ribbon-end-left.png`、`www/img/ribbon-end-right.png`、`scripts/ribbon-ends-green-to-alpha.ps1`、`README.md`
* 功能变更：丝带端图中原先画死的**深绿**改为**透明**，燕尾缺口由页面**绿卡渐变**透出，避免 PNG 绿与背景绿不一致。
* 实现说明：新增 **`scripts/ribbon-ends-green-to-alpha.ps1`**（`System.Drawing` 按 RGB 规则抠绿）；在项目根执行 **`powershell -NoProfile -File scripts/ribbon-ends-green-to-alpha.ps1`** 可重新处理端图；若换源 PNG 需再跑一次或自行在修图软件里把绿区改为透明。

### 067

* 更新时间：2026-04-19 14:10:22
* 涉及模块：`android/`（Capacitor 原生工程）、`README.md`
* 功能变更：执行 **`npx cap add android`** 与 **`npx cap sync android`**，生成可编译的 **`android`** 工程；本机尝试 **`gradlew assembleDebug`** 因**未安装 Android SDK / 未配置 `ANDROID_HOME` 或 `android/local.properties`** 失败。
* 实现说明：安装 Android Studio 并装好 SDK 后，设 **`ANDROID_HOME`** 或在 **`android/local.properties`** 写 **`sdk.dir=...`**（见 README「Android 打包」）；再在 **`android`** 下执行 **`.\gradlew.bat assembleDebug`** 或 Android Studio 中 Build APK；产出一般为 **`android\app\build\outputs\apk\debug\app-debug.apk`**。

### 068

* 更新时间：2026-04-19 14:14:19
* 涉及模块：`android/local.properties`（已 gitignore）、`README.md`
* 功能变更：按用户提供路径 **`D:\Development\AndroidSDK`** 写入 **`android/local.properties`** 的 **`sdk.dir`**；已在本机成功执行 **`gradlew assembleDebug`**，生成调试 APK。
* 实现说明：APK 路径 **`android\app\build\outputs\apk\debug\app-debug.apk`**（约 **3.6MB**）；Gradle 曾自动补齐 **Build-Tools 34** 与 **Platform 34**。换电脑或 SDK 路径后需自行改 **`local.properties`** 或设 **`ANDROID_HOME`**。

### 069

* 更新时间：2026-04-19 14:32:11
* 涉及模块：`.github/workflows/deploy-github-pages.yml`、`README.md`
* 功能变更：新增 **GitHub Actions** 工作流，将 **`www/`** 部署到 **GitHub Pages**；README 增加 **「GitHub Pages 部署」** 操作说明。
* 实现说明：使用 **`actions/upload-pages-artifact`**（`path: www`）+ **`actions/deploy-pages`**；推送 **`main` / `master`** 或手动 **`workflow_dispatch`** 触发；首次需在仓库 **Settings → Pages** 将 **Source** 设为 **GitHub Actions**。

### 070

* 更新时间：2026-04-19 14:33:47
* 涉及模块：`README.md`
* 功能变更：将 **「GitHub Pages 部署」** 扩写为 **A～D 分步**（建仓库、本地 `git push`、Settings 选 **GitHub Actions**、访问 **`https://用户名.github.io/仓库名/`**）。
* 实现说明：补充 **首次 `git init` 推送示例**、**Actions 启用**、失败时看 **Actions 日志** 等说明。

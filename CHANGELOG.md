# Changelog

## 0.6.10

- 更新 `dsh-delete-session` 至 0.5.9：修 DSH 0.4.1-alpha.2 下多选时 `dsh-declutter` 的「收起面板列表」按钮又和底栏重叠的问题（新版宿主把插槽条目包进 `data-slot-item` 包装层，原直接子选择器失效；新增对包装层内非 `role="toolbar"` 子节点的隐藏规则）。

## 0.6.9

- 更新 `dsh-declutter` 至 0.2.11：
  - 官方「删除」菜单项归入「官方」预置（与我们的社区项「删除会话」分开）。
  - 在聚合包里默认隐藏官方「删除」，避免和自带的「删除会话」重复；独立安装 `dsh-declutter` 时默认不隐藏。设置页里手动勾选/取消会记为显式选择，两种模式下都以它为准。

## 0.6.8

- 更新 `dsh-delete-session` 至 0.5.8：
  - 删除集合包含侧边对话（`origin: 'side'`）后代，与子代理一样随父会话删除；普通 fork / rewind 仍保留。
  - 删除前广播 `workspace/session-stop`、删除后广播 `workspace/session-deleted`，绑定定时任务随会话停止并删除；清理 workspace 的 archive/pin 集合。
  - 确认框文案更新：子会话包含子代理与侧边对话；绑定到被删会话的定时任务会一并删除。
  - README 修正「同时删除子会话」默认值（代码默认开）。

## 0.6.7

- 适配 DSH 0.4.1-alpha.2：
  - 客户端 `apply()` 等挂载完成后 resolve `undefined`，不再把挂载结果对象交给 Cordis 当作 effect 清理函数（新版 Cordis 会因此抛 `TypeError: Invalid effect`，整个左栏插件无法激活）。
  - `dsh-better-sidebar-left/relocate` 行声明 `inject: [workspaceRegistry, sessionPersistence]`，让新版 Cordis 在服务就绪后才挂载该行，避免等待子插件时以 PENDING 失败。
  - 同步 `dsh-sidebar-rail` 0.0.5（悬浮展开保持区覆盖顶部标题带）与三个组件的 `vendorSources` 提交指向。

## 0.6.6

- 更新 `dsh-sidebar-rail` 到 0.0.5：悬浮展开后，指针移到侧栏顶部那条带（Windows 的标题行）不再把侧栏收起。保持区现在**是一个矩形**——x 取该列的左右边界，y 从窗口顶部算到列底部；移到矩形右侧仍照旧收起。
- 修正 `dsh-declutter` 的 `vendorSources` 提交指向：改为 v0.2.10 对应的提交（原指向 `1a995c6`，那个提交的 package.json 还是 0.2.6）。浏览器半内容未变，只同步了 vendored 头部那一行 sha256。
- 修 `test/host.test.js` 的 `file://` 锚点断言：Windows 不接受 `file:///tmp/...`（`fileURLToPath` 抛 `ERR_INVALID_FILE_URL_PATH`），改用 `pathToFileURL(join(tmpdir(), …))`，断言仍是「该目录被当作锚点且去重」。
- 重新校验 manifest、vendor、bundle 与完整测试套件。

## 0.6.5

- 更新 `dsh-declutter` 至 0.2.10：菜单隐藏只作用于**官方 Session 右键菜单**。第三方插件 menu 里同名的「重命名」不再被套上 `data-dsd-menu-hidden` / `display:none`；`menuCssRules()` 的 aria-keyshortcuts 规则也收进 `[data-context-menu]` 作用域。

## 0.6.4

- 更新 `dsh-declutter` 至 0.2.9：修 4 MB zstd / 22 MB 会话静止时宿主 ~22–25 MB/s 的内存锯齿。
  /state 改为按会话变更令牌缓存（live 的 seq / persistence 的 revision），不再每 3 秒全量 readSession；
  客户端 tick 真正 await load 后再算 backoff；detach 用 clearTimeout。

## 0.6.3

- 重新从 `dsh-better-sidebar-left-src/components` 的已钉死 Git 提交生成浏览器与宿主两侧 vendor，保持聚合包的自包含发布产物可复现。
- 同步发布元数据并重新校验 manifest、vendor、bundle 与完整测试套件。

## 0.6.2

- 更新会话搬移组件至 0.3.10。下一步前连续搬移仅通知最终变化，回到原工作区不再重复提醒。
- 兼容 DSH 0.4 的工作区默认环境主目录，保留旧版路径读取方式。

## 0.5.0

**`dsh-session-inline-rename` 从本包移除。** 它只改顶栏标题，跟侧栏无关，改为独立安装。

### 移除

- **rename 组件**（`src/components.js` 的条目、`cordis.patch.yml` 的装载行、`package.json` 的
  `./rename` 导出与 `vendorSources` 条目、`src/sidebar.js` 的 `VENDORED` 项、
  `tools/vendor.mjs` 的两条路径）。
- `src/vendor/dsh-session-inline-rename.js` 与 `src/vendor/host/dsh-session-inline-rename.js`。
- `test/rename.test.js`（它测的就是那个组件的 vendor 副本，已随组件离开）。

从 **7 个组件回到 6 个**：delete、relocate、click-delay、counts、declutter、launcher。
bundle 从 7 个 factory 变成 6 个（514 KB → 485 KB）。

### 为什么

- 它只改**顶栏标题**，不在侧栏，放在「左侧栏」聚合包里名不副实；
- 它有自己的 `POST /dsh-session-rename/rename` 路由，跟别的组件挤在一个包里时，
  一旦同时装了独立版就会撞路由；
- 用户需要它的场景和需要侧栏管理的场景是两回事。

### 装法

    dsh plugin --profile web add dsh-session-inline-rename

**不要和 0.4.0 及更早版本同时启用** —— 那些版本里还打着它。

# CHANGELOG

## 0.3.5

- **修 0.3.1 引入的回归**：改名插件的设置卡用了 `React`，但那个组件的 factory 从来没接收过
  `require`，所以一渲染就抛 `ReferenceError`，整个设置页（含侧栏顶栏那块）出不来。
  现在 factory 像其它组件一样取 `require('react')`。
- **加了一条防复发的测试**：`test/cards.test.js` 用聚合包真实的 `require` 把每个组件的
  设置卡都渲染一遍（summary + page 两种形态）。它确实能抓住这个 bug —— 我把 factory 改回
  旧签名跑了一次，它是红的。

## 0.3.4

- **双击改名的等待时间可调**：`dsh-session-inline-rename` 0.3.1 把内置的 120ms 变成设置项
  （0–600ms，0 = 不按住）。这个等待不是拖慢，而是**让双击改名不把会话切走**的代价：
  单击和双击在第一次点击时无法区分，只能先按住再决定。
- 「左栏管理」多一个**双击改名**页，里面一个数字输入框，改完下一次点击生效。

## 0.3.3

- **组件改名**：`dsh-session-rename-dblclick` → `dsh-session-inline-rename` 0.3.0。
  旧名字里的 `dblclick` 已与功能不符 —— 侧边栏那条双击路径早已移除（单击是「打开会话」，
  那个手势归产品），本组件只改**顶栏标题**，单击即改。
- **修了两句假话**：README 原先写「侧边栏那一行、顶栏那一条，两处都生效」和
  「双击仍会打开输入框」，都不成立，已改成「点顶栏标题」。
- 聚合包内的 vendor 副本、行后缀、INTEROP 表、组件 pitch 全部跟随新名字；
  旧的 `src/vendor/dsh-session-rename-dblclick.js` 及其宿主半部已删除。

## 0.1.1

- 重新 vendor `dsh-session-rename-dblclick` 0.1.4（顶栏双击不再被拦截；行上仍然拦截官方弹窗）。
- 测试不再把版本号写成字面量，`npm run bump` 之后不需要改测试。

## 0.1.0

首个版本。把五个「会话管理类」插件合并成一个聚合包，插件列表里只出现一行。

- 组件（全部从 **GitHub 仓库的本地检出** vendor，不从 npm 取）：
  `dsh-delete-session` 0.5.0、`dsh-session-relocate` 0.3.1、`dsh-session-rename-dblclick` 0.3.0、
  `dsh-session-counts` 0.0.3、`dsh-declutter` 0.2.0。
  每个的上游 commit 钉在 `package.json` 的 `dsh.vendorSources`，`npm run verify:manifest` 离线核对。
- 单一行身份：`cordis.patch.yml` 插 1 行裸包名 + 5 行 `dsh-better-sidebar-left/<后缀>`；
  插件列表按包身份去重，所以五个组件不各自成行。
- 两半都逐字节 vendor：浏览器半部在 `src/vendor/*.js`，宿主半部在 `src/vendor/host/*.js`。
  所以 profile 里只装本包一个就够，五个组件包不用装（这与 as-aistudio 一致）。
  代价：组件修复要重 vendor + 重发；移走组件包不会让功能消失。
- `GET /api/dsh-better-sidebar-left/status`：每个组件装没装、什么版本、那一行是不是真的活着
  （读 Loader 行 fiber），并报 `versionMatch`（宿主半部与浏览器半部是否同版）。
- 设置页：插件列表里本包那一行的配置页显示五个组件的实时状态与槽位占用表；
  能导出设置卡的组件（本版只有 relocate 的「连同子对话」）在那里直接渲染它自己的卡。
- 已知冲突：`dsh-declutter` 0.2.0 的侧栏半部与独立插件 `dsh-sidebar-declutter` 0.3.3
  是同一份代码（同 `STORE_KEY`、同 `data-dsh-sidebar-declutter`、同两个 slot id）。
  两者同时启用会重复注册同一个 slot 身份，启用本包时请停用独立的 `dsh-sidebar-declutter`。

### 与本机部件的编号差异（记录，不是兼容问题）

`dsh-declutter` 的 npm 历史曾经和仓库不一致：`0.1.2` / `0.1.3` 只有**侧栏半部**
（`src/index.js` 是 98 字节空壳）。`0.2.0`（两半合一 + 命名会话修复）已于 2026-11-21
发布到 npm，`latest` 指向它；但本包的取源仍然按 GitHub commit 钉住，理由与另外四个一致：
commit 是可复现的，dist-tag 不是。

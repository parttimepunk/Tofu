# 当前交接 — 2026-10-24

下一位协作者先读 AGENTS.md，再读本文件；不要根据旧安装包或早期设计稿判断当前产品状态。

## 当前可用版本

- Web 0.2 主线：可安装网页应用。最新功能为混合文件拖入、MIME 缺失时扩展名回退、自动分类、可见拖入提示和导入后显示全部类型。
- 正式图标已更新为暖灰米色底写实白豆腐。用户已在手机添加主屏幕、在 Mac 操作 Safari 安装，并反馈实际拖入“可以啦”。
- 用户截图显示已登录，曾出现 Synced / Syncing 状态；这是用户侧使用证据。**尚未完整记录：双向新增/修改 + 另一端打开原文件的验收过程**。不可继续写成“从未注册账号”，也不可据此宣布全部同步验收完成。
- 旧 Swift 原生 Mac 0.1 是独立本地实现，未接入上述同步。原生图标仍是先前版本；不要拿它覆盖新网页安装版。

## 已实现

媒体复制导入、混合拖放、类型分类、链接/笔记、搜索、标签/合集、收藏、Date Added / Creative Order、恢复移除；独立账号、显式连接、前台自动同步、离线程序壳、账号隔离、版本竞争及冲突保留。

## 公开仓库配置

个人部署域名、项目标识、部署 ID 与电脑路径已移出公开文件。默认无云端连接，使用者可本地使用；同步须自建 Supabase。表、RPC 和存储名仍为通用的 `tofu_sync_state`、`tofu_save_snapshot`、`tofu-media`。

当前发布的是源码，不改动既有个人线上部署。LICENSE 仅允许个人非商业用途；不采用 MIT。

## 验证证据

- 当日 Web 功能发布：18 项单元/存储回归、生产构建、线上 9 类拖放检查、5 类离线检查通过。
- 更早完整界面回归：12 项导入/播放/搜索/布局/恢复检查；320/390/768/1280 宽度。测试均使用独立上下文和生成素材。
- 原生版：当日早期 8 项 CLT 存储回归通过，原生构建与播放验证曾完成；整理未改业务逻辑。
- 生产截图精选在 `docs/assets/`。新目录搬入自包含的生成测试素材，浏览器脚本不再依赖旧机器的 work 目录。
- 本轮源码整理的复核结果见本文件末尾追加，不能把早前结果假装成新目录实测。

## 下一步（按优先级）

1. 用已登录的真实设备完成双向新增、编辑和原件读取验收；用户自己操作账号，不索取密码。
2. 按用户已确认的公开仓库与个人非商业许可证发布；后续修改不得恢复私有配置。
3. 如出现一直 Syncing / Waiting to retry，保留库、查看错误与连接，不清空存储。复盘见 pitfalls.md。
4. 以后按实际需求考虑完整原件备份、较大文件分片、分享扩展、去重与更丰富链接预览；这些不是已实现功能。

## 交接底线

当前只保证 50 MiB/文件；同步在前台联网时运行；元数据备份不含原件；浏览器可清除本机存储；缺失预览不等于原件丢失。不使用真实库做回归，不自动删除备份、不永久清理移除项。

## 本轮整理后实测

在正式新目录 `Documents/ChatGPT/Tofu` 完成：

- npm ci 后固定 Vite 8.1.6；18 项单元/存储检查、生产构建、npm audit（0 漏洞）通过。
- 本地生产预览 127.0.0.1:5183：9 类拖放、5 类离线、12 项界面/播放/响应式检查通过，均为隔离 Chrome 与生成素材。
- script/check_library.sh：8 项原生存储检查通过；本轮未重新打包/启动旧原生应用。
- 文档本地链接检查通过；待提交源码的旧命名扫描无匹配；秘密模式扫描未检出候选，不能代替未来人工提交审查。
- 发布构建资源哈希与线上最近版本一致；仅做本地整理，无新线上部署。
- 源码初次整理时 Git 已初始化；公开发布状态见本文件末尾。outputs/work/依赖/构建/环境文件均被忽略。

README 为入口；docs/assets 保留现行参考图，web/tests/fixtures 保留生成素材。其余旧工作资料未并入本目录。

## 公开源码发布准备

用户最终选择：公开仓库，但仅允许个人非商业使用；不采用 MIT。个人部署标识、后台 URL/key、机器路径和联系信息均已从待提交文件移除。公开代码默认本地模式，Supabase 由使用者通过 .env.local 自行配置，CSP 同步生成。环境示例为空，无作者后台。

公开版实测：18 项回归与构建通过；9 类拖放、12 项界面/播放、5 类离线检查通过；无配置时账号禁用、合成后台配置时表单可用，均使用隔离浏览器。未登录个人后台，未修改现有线上应用。原个人部署资料仅留在 Git 忽略的本机 work/ 恢复档案中；不随源码发布。

## 公开发布完成 — 2026-10-22

已按用户授权创建公开 GitHub 仓库并推送 main 分支，使用新的干净提交历史。79 个文件，提交前检查未检出原个人标识或秘密模式；.env.example 为空示例，未上传 work/ 或真实配置。许可证为 Tofu Personal Noncommercial License 1.0，仅允许个人自用，不采用 MIT、不允许商用。Git 提交身份采用项目通用名称与平台隐私邮箱。实际仓库地址以 Git origin 为准，个人部署地址不写入源码。既有个人线上服务未重新部署。

## 2026-10-23 — Image cropping and quick rename

Crop Image preserves the original and stores a validated normalized optional crop in schema v1. Gallery and detail share the same crop. Free bounds and 1:1 / 4:5 / 3:4 / 16:9 / 9:16 are supported; Reset restores the full view. Dark-border detection is a suggestion requiring review, never an automatic destructive edit. Rename changes the display title, not the original filename. Existing Edit retains Notes. Both changes use the current metadata sync.

21 unit checks, build, 12 existing UI checks, and the generated mobile crop/rename flow passed locally. New script: web/scripts/crop-check.mjs. Actual iPhone/cloud crop display remains unverified. User explicitly approved updating the existing website and GitHub source on 2026-10-23; publication verification is recorded below.

### Publication verification

The user authorized website + GitHub updates. The existing private-config deployment was updated on 2026-10-23. Live-domain crop/rename checks passed (suggestion, save/reload, 4:5, reset and no runtime errors), along with 12 existing UI/playback checks and 5 offline checks. Unit suite: 21 passing. Tests used generated media in isolated browser contexts without signing into the personal account. Public-source privacy scan passed; production configuration remains only in ignored local files/builds. No new backend schema migration or paid service was introduced. Actual iPhone cross-device crop display still requires user acceptance.

## 2026-10-24 — Pre-save import review

Mobile and Mac web file-picker/drop imports now open Review Import before storage. Review title, notes and image crop in one flow; Save to Library / Save & Next commits one item. Cancel discards only pending items. Original bytes are not modified; unsupported preview can Save Original. The account scope is checked before commit; saving blocks cancel and duplicate saves. No cloud/local media writes are performed during preview.

Local checks passed: 21 unit checks and build; mobile + desktop review flow (including zero writes before save, cancellation, multi-item partial confirmation, crop/title/notes persistence); existing 12 UI checks, 9 drop checks and crop/reset regression.

Accepted future direction: link import from Threads and the other requested social platform, with image previews and selection before saving. This extraction feature is not implemented in this release and needs representative links and a feasibility check.

Publication: the import-review correction was deployed to the existing personal site under the prior crop/rename update authorization. Live mobile and desktop review checks passed, along with 5 offline checks. No personal test account was used and no existing media or backend schema was modified. Public source keeps deployment configuration excluded. Actual iPhone and Safari-installed Mac behavior awaits user acceptance; automated viewport checks use isolated Chrome.

### Optional import source link — 2026-10-24

Review Import now includes Source link (optional) for image/video/audio imports, reusing sourceURL metadata and the existing Source detail link. Blank input is accepted; non-http(s) values are rejected before any storage write; surrounding whitespace is removed. No content extraction, schema change or backend service is introduced.

Verification/publication: 21 unit checks and production build passed; mobile and desktop import-review checks passed both locally and on the existing live site, including blank links, unsafe-link rejection without file writes, saved links after reload, and cancellation. Validation messages clear when correcting input. Public-source scan passed. The source-link refinement was deployed within the ongoing import-review update scope; no private test account or cloud data was used.

## 2026-10-24 — Link image import development (not deployed)

Implemented Add → Images from Link, complete-gallery extraction for supported anonymous Xiaohongshu pages, selection, and pre-save review with source/title prefilled. The authenticated same-origin API restricts hosts, redirects, MIME and sizes; platform cookies are never forwarded. A Mac bookmark collector supports already-open signed-in posts, requiring the DOM image count to match the visible slide counter. Threads is not implemented.

Real supplied post: anonymous fetch returned a shell without images. Read-only DOM collection found five distinct images matching the five-slide counter; all five image bytes fetched without platform cookies. An isolated app check displayed five real previews through the handler with a test-only auth adapter, then cancelled without saving or cloud writes. This does not prove anonymous extraction, production auth integration, actual Safari bookmark execution or iPhone paste-only success. Real links, access parameters and media stay ignored in work/outputs.

Local evidence: 32 unit checks, production build, synthetic five-preview/two-save link flow, existing 12 UI/playback/responsive checks and optional-source pre-save review regression passed. No personal account or cloud write was used. Deployment now needs Node Functions and includes API/server modules; actual platform packaging is still unverified. Link-proxy limit is 3 MiB/image; local file import stays 50 MiB. No schema migration or paid service. This feature remains local, uncommitted and not pushed or deployed. See development.md for instructions and limitations.

### Publication verification — 2026-10-24

User explicitly approved updating the current website and GitHub source. The deployment was built on the existing free project, verified to contain a Node Function, then promoted to the existing production domain. The function returned 401 JSON for missing and invalid credentials (the latter exercised the real auth provider); it was not served as static source. Live isolated checks passed: synthetic five-image/two-save selection and review flow, pre-save crop/title/notes/optional-source regression, and five offline-shell checks. The new selection test now accepts TOFU_TEST_URL and intercepts all Supabase traffic, avoiding real cloud writes. Successful real-account extraction through the deployed API and actual Safari bookmark/iPhone use remain unverified. Earlier five-real-image local evidence still applies, including anonymous-page failure. No new paid service or schema change. GitHub source publication follows the same authorization after privacy scanning; deployment identifiers/configuration remain local-only.

### Error diagnosis refinement — 2026-10-24

User reported raw “Load failed” in the installed Safari web app. Production logs showed real POST requests reaching the function with 422 responses; an actual app retry displayed “Use a specific Xiaohongshu post link” despite a valid post URL, consistent with the upstream redirect being rejected as a non-post path. This does not establish the cause of the original transport message. Redirects away from the post now explain platform access failure; network failures distinguish Tofu sign-in, importer connection and upstream platform. The collector instructions expand only for post/image access failure, not every transport or sign-in problem. 37 unit checks and build passed; synthetic import flow passed. This is an error-diagnosis fix, not a bypass of platform login or verification.

A subsequent real installed-app retry reached parsing but rejected HTTP CDN image metadata as “Only supported HTTPS links are accepted.” Known image CDN metadata now upgrades to HTTPS before validation; HTTP pages/arbitrary hosts remain rejected and no plaintext request is made. Added regression; 38 unit checks and production build passed. Error refinement redeployed within the ongoing feature-fix scope.

Final real installed Safari web-app retry after the fix displayed the explicit platform-redirect explanation, confirming the request reaches the deployed importer but this post still cannot be imported anonymously. No images were saved. Do not describe this as a successful real-account gallery import.

## Safari Save to Tofu shortcut trial — 2026-10-24

User accepted starting the iPhone Safari shortcut direction after rejecting bookmark setup. Added a Safari-share-only shortcut generator, DOM-only post capture with count verification, signed local trial artifact and optional build-time download packaging. No native app, paid developer membership, new service or schema migration. Browser extension for Dia remains unimplemented.

Captured images now survive the in-memory sign-in dialog: Sign In to Preview returns to the same capture, Retry Preview retries without pasting again. Import remains explicit pre-save review. Raw capture is not persisted as library data.

Evidence: 42 unit checks + build passed. Isolated mobile-sized browser test verified capture → sign-in → five previews → review with title/source → cancel with zero media items; all auth/images synthetic, no real cloud writes. macOS shortcuts sign succeeded, and the native import preview recognized Safari-only share input, JavaScript and connected Open URLs actions. Script execution is disabled in the local system; no security setting was changed, no shortcut was added or run. Real iPhone Safari layout, installation, permissions and actual post collection still need user acceptance. The artifact reads current page DOM only, not Cookie/session credentials; real private source URLs/media are not embedded or committed.

Publication verification: updated the existing site within the ongoing image-import release scope. HTTPS download returned 200, correct attachment filename and byte-for-byte match to the signed file. Live isolated Safari-capture/sign-in/review/cancel and existing link-selection checks passed; no real account or library was touched. One initial unbounded browser test stalled; a bounded rerun passed, and the script now uses explicit timeouts plus failure capture. No claim of iPhone end-to-end success. Source and generator are intended for the same authorized GitHub update; signed deployment-specific output stays ignored.

## 2026-10-29 — Tofu Collector browser extension trial

User asked to develop the browser-extension version while postponing iPhone acceptance. Implemented Manifest V3 extension source under extension/, built with a supplied Tofu HTTPS origin into ignored outputs. Desktop Tofu discovers the installed bridge and offers Open & Collect; a toolbar popup offers Collect This Post. From Tofu, a new post tab waits for a complete DOM gallery, hands previews back to the original Tofu tab, and keeps existing review/crop/title/notes/source/save behavior. A capture received after opening the extension flow is retained through sign-in, including when it was not passed in the URL fragment.

Permissions: activeTab, scripting and storage plus exact configured Tofu and Xiaohongshu hosts. No all-sites pattern, cookie/password/history/webRequest permission, external messaging or admin credential. Page messages are checked against the configured top-level Tofu sender; job responses are bound to the tab, requested note and expiry. Jobs use temporary storage.session with ten-minute expiry and cleanup on cancel/tab close. No automatic library write, sync opt-in, login or CAPTCHA bypass. Threads, Safari extension and real Dia compatibility are not completed.

Browser plugin not available; validation uses task-owned Playwright Chrome for Testing, a fresh persistent profile, synthetic post HTML/images/auth and intercepted backend traffic. 47 unit checks/build passed; seven extension interaction checks covered real MV3 worker/content-script messaging, opened-tab collection, selection/review and partial-save cancellation, incomplete gallery, pending-job cancellation, toolbar collection, and capture retained through sign-in. Initial fast-navigation race was fixed by recording the job before navigating the newly created tab. Closed-shadow overlay tests check attachment rather than host visibility. No personal account or cloud record was used. A required official test browser was downloaded only into ignored work/.

The user has not yet confirmed installing this local development extension into their daily Dia profile. Do not install or grant persistent website access silently. A local unpacked folder and zip are prepared; exact setup and permissions are in extension/README.md. Mac/Dia actual page acceptance remains pending. The existing phone shortcut is preserved byte-for-byte for the user’s later test.

Release preparation: isolated seven-flow extension check, prior twelve UI/playback/responsive checks and Safari sign-in/review regression passed on the final source. The production build was prepared locally with the existing private env; Vercel dry inspection listed 14 files, including the optional extension zip and preserved signed phone shortcut. Public-source privacy scan passed. No deployment, GitHub push or installation into the daily Dia profile has been performed for this extension trial yet; user approval is the next step.

### Approved publication and Dia installation — 2026-10-29

User explicitly approved installation in Dia plus website/GitHub publication. The local extension was loaded through Dia’s Extensions → Manage Extensions → Load unpacked; Dia displayed “Tofu Collector installed”. The new live Tofu page detected the bridge and rendered Open & Collect. A real user-supplied post opened and automatically returned capture to the original Tofu tab. This browser had no Tofu session; Sign In to Preview preserved the result, and the user completed login themselves. The visible UI then began Loading image 1 of 5; final real preview evidence is recorded separately below. No real images were saved by the agent.

Production build on the existing free project completed with 14 files. Extension zip and original signed phone shortcut downloads returned 200 and matched the local artifacts byte-for-byte. Live isolated link-selection and Safari sign-in/review tests passed; no test cloud writes. The existing phone shortcut remains unchanged. Source publication uses the same explicit approval after privacy review. Generated personal-site packages, credentials, real post URL/media and browser profile remain excluded from Git.

### Real Dia acceptance — 2026-10-29

After the user signed in, the real post returned five fully loaded preview images; DOM inspection confirmed all five complete with natural dimensions 1080 × 1440. Review 5 Selected Images opened Review Import, Item 1 of 5 / Not saved yet, with title and source prefilled, Notes, crop ratios and Save & Next available. The agent left the page at this review step without saving any real media or changing sync opt-in. This verifies the real Dia open-post → collect → sign-in → complete preview → pre-save editing flow; user confirmation/save and cross-device sync remain separate.

Native accessibility snapshots briefly retained the old Loading image 1 text even though five server responses had completed. The connected Chromium-family browser provider exposed the same Dia tab; its fresh DOM showed all five images, and a subsequent screenshot showed the current Review Import UI. Do not diagnose an API hang from a stale native snapshot alone. Real screenshots and post URLs remain ignored local evidence.

### Import title selection dismissal fix — 2026-10-30

User reported Review Import disappearing when editing a dragged-in image title, and confirmed the app window itself stays open. Reproduced in an isolated browser: mouse-down in Title → drag selection outside the dialog → release. The bubbling click targets the dialog common ancestor and the generic backdrop handler cleared the import dialog. Ordinary typing did not raise a runtime exception.

Changed the backdrop handler to retain import drafts on outside clicks; explicit Cancel and Escape retain their existing behavior. Other dialog types are unchanged. Extended import-review-check.mjs with outside-selection, backdrop click and bilingual typing regressions. Desktop (1280×900) and mobile-sized (390×844) isolated Chromium checks cover editing, crop, source validation, Save, reload persistence and partial batch cancellation with no app errors or writes before Save. All 47 unit tests and production build passed. Browser plugin not available; used existing isolated Playwright and generated media. Actual Safari acceptance and publication are pending. No real media/library or cloud configuration changed. Do not deploy the plain validation build: production needs the existing private env and preserved extension/shortcut artifacts.

Publication accepted and completed later on 2026-10-30: user explicitly selected website publication plus GitHub sync. Production deployment is ready on the existing site with all 14 files, preserved extension and signed phone shortcut verified byte-for-byte (both HTTP 200). An isolated browser against production passed the new title-selection/backdrop regressions, bilingual typing, no-write-before-save, crop/title/notes/source save, reload persistence and batch cancellation. Live service-worker version matches the release build. No personal library or account was used. Actual Safari user acceptance remains separate.

### Persistent import review in installed Safari app — 2026-10-30

User clarified that an accidental outside click must never cancel Review Import. Native installed-app verification reproduced the dismissal; the earlier Chromium-only acceptance was insufficient. Initial refresh was interrupted by a user UI change, so the exact old/new bundle at that reproduction was not proven. Do not claim a Safari crash or proven native-event root cause from this evidence.

The follow-up explicitly prevents the dialog cancel event during import and sets closedby=none, in addition to ignoring backdrop clicks. Thus Escape also retains the draft; only the visible Cancel button or completing saves dismisses the import through normal app UI. This supersedes the earlier documented Escape-to-cancel behavior. Regression covers Escape and a cancelable native cancel event. All 47 unit tests, build and isolated import review check passed. Published within the same approved repair scope, preserving the existing extension/phone artifacts.

After a successful refresh of the actual installed Safari web app, a generated test image reached Review Import. Clicking right-side background retained the panel; changing its title, clicking left-side background and pressing Escape retained both panel and title. Explicit Cancel returned to the library with the same pretest item count. No test media was saved and no real item was edited. This establishes installed-app behavior for the reported outside-click scenario; the original failed refresh prevents assigning the earlier failure solely to Safari event dispatch.

## 2026-11-21 导入账号变化导致保存被阻挡

- 用户安装版实际显示账号变化错误，图片与编辑内容仍在。不能据此判断为会话刷新误判，具体变化来源尚未确认。
- 导入目标变化时增加显式确认当前库，保留标题、备注及裁剪；保持账号隔离，未确认前阻挡保存。选文件返回时从当前账号引用获取目标，减少旧事件闭包导致的误判。
- 隔离 Playwright 验证：切换账号前不写入、确认后仅写目标库、编辑与裁剪保留、同账号刷新可继续。既有导入流程及 47 项检查通过。
- 用户已授权网站发布与 GitHub 同步；项目空间授权恢复后，正式网站已发布此修复，源码提交 a3e31d0 已推送。线上隔离桌面检查通过：标题选择、误点背景、裁剪、来源验证、保存、刷新持久化及批量取消；线上页面、离线壳、扩展与手机快捷指令下载均返回 200 且逐字节匹配发布包。账号切换确认流程使用本地模拟账号验证，真实 Safari 账号切换尚待用户验收。
- 没有刷新用户当前 App，也没有保存真实图片；已提醒旧导入页需刷新并重新选图一次，刷新会丢失未保存编辑。

## 2026-11-21 — 多图图集

- 用户明确选择「多张照片合成一条素材，左右翻图，共用标题和备注」。多张纯图片拖入/选文件、链接收集的多图，默认 One gallery；可切回 Separate items。混合媒体仍逐项导入。
- 图集在 Images 中显示一张带数量标记的封面；详情支持按钮、方向键与水平手势翻图。导入时可调整顺序（第一张为封面）、逐张裁剪、设置共用标题/备注/选填来源，一次保存。详情可裁剪当前页。
- 数据是 v1 image item 的可选 gallery:{version:1,images:[…]} 扩展，最多 100 张。顶层媒体信息镜像首图；旧单图无需迁移，后台 SQL 无需变更。新版本会拒绝未知/损坏的图集元数据并保留数据。手机与电脑均须更新网页才能完整浏览图集。
- 同步、远端已知文件检测和首次连接复制本地库全部遍历图集每张原图及缩略图；不能仅处理顶层封面。并发修改图集数组仍按整体字段进行冲突保护。图片原件批量写入同一 IndexedDB files 事务，最后才提交单条图集元数据。
- 已验证：53 项单元/存储检查；390/1280 尺寸下真实渲染的多文件 drop、取消零写入、排序/封面、每张独立裁剪、一次保存为一条、刷新、详情翻页和再裁剪；隔离模拟后台/两台设备完整上传复制 6 份文件并读取 3 张原图、无操作同步不重复上传；原单图导入、混合媒体拖入、链接选择后分开导入/五图合并、Safari 快捷指令衔接检查通过。无真实账号/云库写入。真实 Safari/iPhone 手势与真实账号双端仍待验收。
- 用户已明确授权更新网站与同步 GitHub。功能提交 50fe225 已推送；正式网站发布就绪。生产构建使用本机私有配置，页面、离线壳、原签名手机快捷指令与原扩展下载包线上均返回 200 且与发布包逐字节一致。
- 正式网址隔离检查：390/1280 尺寸均通过多图 drop、排序、逐页裁剪、一次保存为一条、刷新保留、方向键/模拟水平手势与保存后再裁剪；另以两张测试图片验证一条图集两页均可打开。未刷新用户正在编辑的 App 页面，未写入真实云端素材。真实 Safari/iPhone 与个人账号双端仍待用户验收。

## 2026-11-21 — 导入窗口内逐张追加图片

用户进一步明确：要能先拖一张、编辑，再继续拖入第二张，合为同一条图集。此前只支持一次拖入多张，导入弹窗打开后明确拒绝后续 drop，属于流程缺口。

- 图片导入从首张起使用同一编辑组件；单张照常保存为 image，多张才生成 gallery。弹窗内允许继续拖入纯图片，保留标题、备注、来源、当前页和逐张裁剪；首图/排序不重置。Separate items 和混合媒体队列不追加；保存中/账号变化/超过限制时保留草稿并阻挡追加。
- 本地隔离浏览器验证通过：单张编辑后从弹窗图片区追加两张，确认字段和每页裁剪保留、一次保存一条、刷新翻页；取消追加图集零新增文件；原单张导入回归与批量图集检查通过。53 项测试与构建通过。沿用本次已授权的图集发布与 GitHub 同步范围进行修正，真实 Safari 拖入尚待用户验收。

发布完成：修正已上线并同步 GitHub（功能提交 5f98c99）。正式网址隔离检查通过逐张追加、编辑/裁剪保留、保存/刷新，以及单张原流程回归；页面、离线壳、扩展和快捷指令下载与发布包一致。未刷新用户当前草稿，未写入真实账号素材库。

## 2026-12-01 — 云后台再次暂停，恢复登录

用户安装版登录显示 Load failed。管理接口确认原项目 INACTIVE，恢复请求接受后经历 COMING_UP、RESTORING，最后 ACTIVE_HEALTHY；Auth health/settings 返回 200。只恢复原项目，没有变更账号、认证策略、套餐或应用源码。

只读检查：云端 1 个库、56 条素材，56 条均未移除，其中 4 条图集；117 个引用的原图/缩略图对象全部存在，缺失计数 0。不是原文件逐字节内容校验。随后在用户已填好的安装版登录窗口点 Sign In，实际成功进入 Settings，显示原账号和 Synced。没有复制或合并未登录的本地素材库。记录仅保留本地，未发布网站或推送本次诊断。

免费项目低活动暂停仍可能重复；单次恢复或一次 Sync now 不能承诺永久避免暂停。官方当前恢复期限与早期邮件可能不同，后续以当时官方说明为准。

## 2026-12-11 — Copy Image

用户授权实现并发布图片复制按钮。图集复制当前页，使用原件和 canvas 按当前裁剪生成 image/png；在点击处理内同步调用 clipboard.write，异步 PNG Promise 交给 ClipboardItem，以满足 Safari 用户激活要求。原有 53 项测试和构建通过；隔离 Chrome 实际读回剪贴板 PNG，验证两页颜色、裁剪尺寸与像素；正式网址单图按钮写入 image/png 通过。功能提交 1628b0d 已发布并同步 GitHub，扩展及快捷指令保留。真实 Safari 到用户聊天框的粘贴仍待用户验收；没有改动真实素材库。

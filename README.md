# ByteDino Wiki

独立的三语 MicroBlocks 教程站。基线为 CoCube Wiki 生产提交 a3675c3，本地标签 cocube-source-a3675c3。完整旧站可在标签中查看。当前分支不含原站部署任务、应用安装包、隐私页或 MicroPython 入口。没有配置远程仓库。

## 本地预览

- 双击 dist/cn/index.html，或在仓库根目录运行 npm run build 和 npm start。默认只监听 http://127.0.0.1:4387/ 。
- 支持 cn、en、es。首页按浏览器语言分流。教程页的语言选择保留当前课。
- 使用 Node.js 20 或更新版本。首次运行 npm ci 安装 Markdown 解析器和测试依赖。生成图片和浏览器测试还需要本机 Google Chrome。
- 不直接修改 dist。静态站可以放在子路径。发布前确认正式域名、标志、素材授权、在售设备兼容性和网页 IDE 版本。此阶段仅供本地评审。

## 编辑一课

1. 新手指引、连接和第一个程序的顺序由 build.js 定义。00 是独立导览，无可执行程序。其他页面使用 data/scripts.js 的键名作为课程路径。按顺序提供各独立脚本。每个项目包含 Dino 1.6、Dino Modules 1.3 及通用依赖。课程用独立积木或明确的按键事件，不添加自动启动的动作。
2. data/lessons/cn.txt、en.txt、es.txt 同行同键。字段按竖线分隔。每行只填键、标题和简介。所有正文使用 Markdown。data/ui.js 保存导航和器材名，data/guide.js 保存三语入口文案、截图说明与分课材料。编号、时间、图标和分组见 build.js。
3. 仅改文字可直接构建。改变脚本或 IDE 译文后按下节重生成。将三语正文、图片、UBP、清单和测试一并提交。
4. 脚本图是带源程序的 PNG。语言不同的 PNG 按活动和语言分目录。完整项目链接从相同 UBP 以 IDE 的编码规则生成，使用 #project=。不要改成只追加脚本的 #scripts=，也不要在长链接上做排版替换。
5. 首次课与连接课的 editor.png 是实际网页 IDE 截图。截图只标示界面位置；下方独立积木图可直接拖到 IDE。实物图片应等收到原片再放入，不拿 CoCube 照片代替。

## 编写 Markdown 课程

所有课程使用 data/lessons/{cn,en,es}/课程键.md。分节、段落、表格、讨论和挑战自由编排。三种语言的积木图和工程保持同一顺序。每个引用独占一段，前后空一行。

- `![按 A 从左往右](block:pixels/1)` 插入可拖动的脚本图。斜杠前是项目名，后是该工程的第几串积木，从 1 开始。
- `[按键流水灯](project:pixels)` 在当前案例后插入直达完整工程的链接。
- `[定位垫](lesson:map)` 链接同语言的其他课程。
- data/examples.js 汇总三篇样板及 data/courses.js 的项目和脚本。每个主项目使用与课程相同的键，额外项目独立命名。新增项目后运行 npm run render 和 npm run check。涉及并行对比时留意重复按键和同名消息，不要把洒水车的运动接收器放进声光工程。

特殊内容也独占一段。连接页用 {{blank}} 和 {{screen}}，模块目录用 {{modules}}，地图用 {{maze}}，打印图用 {{tracks}}，原版中文语音模块的命令表用 {{commands}}。data/tables.js 提供 {{notes}}、{{morse}}、{{gestures}}、{{steer}}。详见 [逐课对照](docs/COURSES.md)。

## 渲染和测试

- 上一代 GP 工具留在 tools/reference，旧中文本地化说明留在 LOCALIZING_ACTIVITIES.md，历史域名、链接及脚本路径不用于新站。
- 新工具 tools/render.js 调用真实网页 IDE 的 exportScriptImage、MB_ScriptPicture.getScriptText、importFromPNG 和项目导入函数。以 200% 导出三语图片，逐张检查文本回读、重新导入和顶层脚本编译。程序共享一套，只有可见标签按语言变化。内嵌程序用 UTF-8，不用图片编辑软件重新压缩。
- DINO_IDE 指向包含 blocks/、mb3-alpha/ 和 assets/ 的本地发布构建，默认在 ../../electron/CoCube-Azure-Gzip-Preview/dist/azure-web。更新网页 IDE 后在该工程 alpha 内执行 ./node_modules/.bin/vite build，再从工程根目录执行 python3 scripts/build-azure-web.py。网页 IDE 的西语来源是 alpha/src/mb3-alpha/translations/es.po，移动端是 CoCube-Mobile/src/blocks/translations/es.po。Wiki 不维护 IDE 词表。
- npm run render 生成项目和 PNG。npm run build 构建站点。npm run screens 用实际课页链接打开本地网页 IDE 并抓取开头两课的截图，完成后需重新构建。
- npm test 验证历史构建用例、页面内链、三语脚本元数据和完整项目 URL。npm run browser 核对四种视口、菜单、筛选、语言切换和参考程序链接。npm run projects 在隔离的浏览器环境把线上目标映射至本地 IDE，逐个点击 105 个参考程序及 3 个空白入口，检查所载库和脚本。只在测试环境中拒绝由前一测试标签留下的样例恢复提示。
- npm run drag 在独立浏览器标签页之间传递 Chrome 捕获的原始拖拽数据，核对脚本追加和已有内容。npm run check 依次执行构建和上述检查。浏览器结果放在 .qa/。这些测试不连接实体机器人，不能代替实物验收。
- 制作中每完成一个可回退阶段做本地提交。涉及设备、不同语言和项目入口的检查记录见 docs/QA.md。待补素材见 docs/ASSETS.md。

## 归属

源站 https://wiki.cocube.fun/ 。课程参考原站的 MicroBlocks 学习路径及案例，内容署名按 CC BY-SA 4.0 处理。保留上游 LICENSE。各项目内嵌的 MicroBlocks 库保留其作者与版本信息。像素恐龙为预览图形，不是确认后的产品标志。

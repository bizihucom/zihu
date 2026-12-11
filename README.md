# 纸湖 · 本地小说阅读器

<img width="1528" height="816" alt="image" src="https://github.com/user-attachments/assets/366e19d1-5ac1-4a4f-b5dc-f9ec7885eec7" />
<img width="1358" height="1063" alt="image" src="https://github.com/user-attachments/assets/fd0622a5-ab46-44de-abe9-7dcdcee1e4b5" />
<img width="1358" height="1063" alt="image" src="https://github.com/user-attachments/assets/c1153d50-4ad4-4477-a202-c04f871f7c07" />
<img width="1358" height="1063" alt="image" src="https://github.com/user-attachments/assets/b4d0e6ee-739a-4f3e-b078-342588a6425a" />
<img width="1358" height="1063" alt="image" src="https://github.com/user-attachments/assets/3f11c002-c666-48cd-b629-a32d30560b11" />
<img width="1358" height="1063" alt="image" src="https://github.com/user-attachments/assets/1526edb9-4628-43e0-9af9-f32ccc23245a" />
<img width="1528" height="821" alt="1796717895839_d" src="https://github.com/user-attachments/assets/339d02e2-2384-4269-ba7b-235ca701b7b7" />
<img width="1528" height="821" alt="image" src="https://github.com/user-attachments/assets/668891ff-adea-4c54-8bf9-649fc521137a" />
<img width="1528" height="815" alt="image" src="https://github.com/user-attachments/assets/ca6be242-d2b9-4a57-adea-06eeaf413082" />
<img width="1528" height="818" alt="image" src="https://github.com/user-attachments/assets/b77c8189-c645-4934-b69a-5880bc7b7d04" />


单文件、零依赖、可离线运行的本地 txt 小说阅读器。整个应用就是一个 `index.html`，双击即可在浏览器里打开。

## 特点

- **单文件**：无 CDN、无构建步骤，图标全部内联 SVG
- **进度跟着文件夹走**：选择存放 txt 的文件夹（File System Access API，Chrome / Edge 可写），自动递归扫描子目录，进度、书签、书摘、排版设置写入文件夹内的 `阅读器配置.json`
- **刷新很快**：书架清单留了一份快照，重新打开页面直接照单画出来，不再把文件夹走一遍；之后放进文件夹的 txt 点「设置 → 重新扫描」就能收进来
- **降级可用**：不支持该 API 时改为上传 / 拖入文件，书单会存在浏览器里（IndexedDB），进度存 localStorage，可导出导入 JSON 迁移
- **原件丢了不会静默消失**：手机端导入的书如果原始 txt 被移走或删掉，书架会把那本标成「待重导」，重新导入同名文件就能接着读
- **书架**：单本 / 文件夹 / 合集 / 收藏 / 书签五个标签，网格与列表随意切，按在读、未读、读完筛选，支持跨书全文检索；书多时自动分页，每页本数在设置里改（默认 200，装得下就不分页）
- **文件夹视图**：按目录归堆，文件夹卡片显示书本数与合计字数，点进去还能再进子目录
- **合集视图**：按书名、作者、章节数、正文关键词自动归集，条件可多选、可「全部满足」或「任一满足」，合集只是筛选结果，删掉不动书
- **书签标签**：全部书签按书归堆，点一条直接跳回那本书的那处，悬停可删
- **阅读器**：分页与滚动两种模式，点两侧或按方向键翻页，翻到章末会接着进入下一章；6 套主题，字号 / 行距 / 字距 / 段距可调，页边距三档或自定义上下左右，字体可导入本机的 ttf / otf / woff，或直接选系统已装的字体（Chrome / Edge），背景可换成自己导入的图片并调透明度 / 饱和度 / 方向 / 模糊，可切成竖排（文字竖排、列从右往左，← 和 ↓ 都是下一页），屏幕方向可转 0 / 90 / 180 / 270 度（整个界面一起转，方向键和滚轮跟着屏幕走），整套排版可存成一串短码，复制到别处点「覆盖」即可复用，语音朗读、自动翻页、定时暂停、全屏
- **可自定义**：印章字、名称、副标题、浏览器标签页标题，favicon 随印章字动态生成；印章、名称、头部统计、底部声明可逐项关掉

## 使用指南

- **方式一 保存到电脑离线使用**：1. 把`index.html`存到电脑，用浏览器打开也可即可使用
- **方式二 随时随地可在线使用**：1. 用浏览器访问地址： [🌍纸湖阅读器首页](https://txt.bizihu.com) 进行使用
- **方式三 在线离线混用**：1. 配置文件在本地文件夹内，进度书签设置等靠读配置文件同步。故只要文件夹一致，即可无缝切换在线离线

2. 点「选择小说文件夹」，选一个装着 txt 的目录
3. 点击书卡即可开始阅读

手机上也能用：浏览器不允许读取文件夹，改为「选择 txt 文件」时多选（可直接选整个文件夹）。导入后书单与进度会记在本机浏览器里，刷新或重开都不必重新选；进度也可以导出备份。前提是原始 txt 别移走——真移走了，书架会提示重新导入同名文件，进度和书签都还在。

## 示例书

没有现成的 txt 也能先试读。首屏的「没有书？先读示例」会把仓库 `book/` 里的书下载到本机，作为「示例书」来源放进书架——和文件夹来源一样，可以取消勾选隐藏，也可以整组移除。已经选过文件夹的话，这个按钮不会再出现，可以在「设置 → 书架来源」里勾选「示例书」把它加进来。

## 改造个人在线阅读室

本项目以本地化工具为主，本身不带书籍。如有个人在线阅读书籍的需求，可[👋Fork](https://github.com/bizihucom/zihu/fork)该项目后，，把`book/` 里的示例书换成自己的书。把 txt 丢进 `book/`，在 `book/index.json` 里加一行 `{ "title": "书名", "file": "文件名.txt" }`，然后把顶部的 `v` 加一（版本变了才会重新下载）。注意，不建议上传有版权的作品。

## 快捷键

`T` 目录 · `B` 书签 · `M` 书签与书摘 · `S` 排版设置 · `R` 朗读 · `A` 自动翻页 · `F` 全屏 · `空格` 翻页 · `Ctrl/⌘+F` 全文搜索 · `?` 快捷键说明 · `Esc` 逐层返回

## 访问统计

站点自带 [不蒜子](https://busuanzi.ibruce.info) 的访问计数。「设置 → 关于」里的「访问次数」就是这个域名被打开的总次数，由不蒜子提供，不需要任何后端、不需要注册。

- 只在页面加载时读一个数字，**不涉及**书名、书架、阅读进度、正文内容
- 离线、用 `file://` 直接打开、或被拦截器挡掉时，这一行显示「—」，不影响阅读
- 不蒜子按域名分别计数，不同域名各算各的
- 不需要统计就把 `index.html` 里那行 `busuanzi` 的 `<script>` 和两个 `busuanzi_*` 占位 `span` 删掉即可

## 第三方资源

界面图标为内联 SVG sprite，路径取自 [Lucide](https://lucide.dev)（ISC 许可，其本身源自 [Feather](https://feathericons.com)，MIT 许可）。版权归原作者所有，此处按原许可保留署名。

访问计数由 [不蒜子](https://busuanzi.ibruce.info) 提供。

`book/` 里的示例书为公有领域作品（《古文观止》《诗经》选篇），仅作试读示例。

## 许可证

以 **GNU Affero 通用公共许可证 3.0（AGPL-3.0）** 发布，全文见 [LICENSE](LICENSE)。

你可以自由使用、修改和分发，前提是：

- 保留版权声明与本许可证；
- **修改后的版本同样要以 AGPL-3.0 发布，并提供完整源码**，不能改成闭源；
- 如果把它作为网络服务提供给别人使用（例如部署到自己的站点），必须让使用者能获取完整源码——本页页脚指向的仓库地址即满足这一条（AGPL 第 13 条）。

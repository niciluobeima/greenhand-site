# 项目位置 · 修改方法 · 部署指南

---

## 一、项目在哪

**项目根目录**（工作区）：

```
C:\Users\Administrator\WorkBuddy\2026-10-10-10-23-28
```

**网站本体**在根目录下的 `site` 文件夹：

```
C:\Users\Administrator\WorkBuddy\2026-10-10-10-23-28\site
```

> 在 Windows 文件资源管理器地址栏粘贴上面的路径，回车即可直达。

### site 目录结构

```
site/
├── index.html          ★ 首页
├── products.html         产品列表页
├── product.html          产品详情页
├── configurator.html     ★ 选型器页
├── quote.html            询价单页
├── about.html            关于页
├── contact.html          联系页
├── css/
│   └── style.css            全站样式（颜色/字体/布局都在这）
├── js/
│   ├── products.js           产品数据源（★ 改产品信息就改这里）
│   └── main.js              全站公共逻辑（导航/询价单/页脚/表单）
├── FEATURES.md           功能清单（说明文档）
├── screenshots/          页面截图（验证用，不影响网站）
└── scripts/              验证脚本（开发者用，不影响网站）
```

---

## 二、怎么查看

### 方式 A：在浏览器里直接打开（最简单）
双击 `site` 文件夹里的 `index.html`，浏览器就会打开首页。
点导航可以在各页面间跳转。

> 注意：直接用 `file://` 打开时，`products.js`、`main.js` 等都能正常加载。
> 唯一可能受限的是少数浏览器对本地 `localStorage` 的跨页限制——不同页面用
> `file://` 打开时询价单可能不共享。**想看完整效果（询价单跨页记忆），用方式 B 或部署后看。**

### 方式 B：本地起一个服务（推荐，功能 100% 生效）
在 `site` 目录下开一个命令行：

```bash
# Windows PowerShell 或 CMD 都行，在 site 目录下执行：
python -m http.server 8000
```

然后浏览器访问：`http://localhost:8000`

> 这样所有页面同源，询价单跨页持久化、选型器配置记忆等完整功能都生效。
> 关闭命令行窗口即停止服务。

### 方式 C：用本工具预览
在对话里让我打开 `site/index.html`，即可在内置预览面板查看（已支持）。

---

## 三、怎么修改

所有内容修改都不需要懂编程，按下面表格找文件：

| 想改什么 | 改哪个文件 | 说明 |
|---|---|---|
| **产品信息**（名称/价格/规格/描述/分类） | `js/products.js` | 最常改，一个 JSON 数组，每款产品一个对象 |
| **邮箱 / 微信 / 开源链接** | `contact.html` + `js/main.js` | 联系页与页脚 |
| **品牌名 / Logo 文字** | 所有 `.html` 里的 `GREENHAND` | 搜索替换即可 |
| **配色 / 字体 / 圆角** | `css/style.css` | 顶部 `:root` 变量区，改一处全站生效 |
| **首页文案 / Hero 标题** | `index.html` | 中文正文直接编辑 |
| **产品页文案** | `js/products.js` 里的 `desc` / `fullDesc` | 详情页自动同步 |
| **关于页内容** | `about.html` | 个人介绍 |
| **FAQ 问题** | `contact.html` 底部 | 常见问题 |
| **资料下载链接** | `js/products.js` 里 `docs` 数组 | 替换为真实文件 URL |

### 修改产品数据的示例

打开 `js/products.js`，找到类似：

```js
{
  id: "th-01",
  name: "TH-01 温湿度监测仪",
  price: 129,
  ...
}
```

直接改 `name`、`price`、`spec` 等字段即可。保存后刷新页面就能看到变化。

> 建议修改前先复制一份原文件备份。用 VS Code / 记事本打开都能改。

---

## 四、怎么部署上线

网站是**纯静态**（无后端、无数据库），部署非常简单，选一种即可。

### 方式 1：Cloudflare Pages（免费，推荐）
1. 注册/登录 [Cloudflare](https://dash.cloudflare.com) → 左侧 **Workers 和 Pages** → **创建** → **Pages**；
2. 选择 **直接上传**（Drop your assets 或类似入口，无需 Git）；
3. 把 `site` 文件夹**里面的所有内容**（`index.html`、`css/`、`js/` 等，注意是里面的内容，不是 site 文件夹本身）拖进去；
4. 点部署，完成后会得到一个 `xxx.pages.dev` 的免费域名，全球 CDN 加速，自动 HTTPS。

### 方式 2：Vercel（免费）
1. 注册 [Vercel](https://vercel.com)；
2. 新建项目 → 导入 `site` 文件夹（可拖拽上传，或关联 Git 仓库）；
3. 构建配置全部默认（无需构建命令），点 Deploy，得到 `xxx.vercel.app` 域名。

### 方式 3：GitHub Pages（需要 Git 基础）
1. 在 GitHub 新建仓库，把 `site` 内容推上去；
2. 仓库 Settings → Pages → 选择分支 → 保存；
3. 得到 `https://你的用户名.github.io/仓库名/`。

### 方式 4：购买域名 + 国内服务器
如果客户主要在国内，可以买域名（如阿里云/腾讯云）并备案，然后把 `site` 内容
传到任意静态托管（OSS + CDN、轻量服务器 Nginx 等）。

---

## 五、部署前建议做的三件事

1. **替换产品数据**：`js/products.js` 里的 4 款产品是示例，改成你的真实产品；
2. **接入表单**：联系表单目前是前端模拟提交。正式上线前接一个表单服务
   （如 Formspree、EmailJS，或你自己的后端），提交才能真的发到邮箱；
3. **替换资料下载**：`docs` 数组里的链接是占位，换成真实 PDF/固件地址。

---

*本指南随项目保存在 `site/DEPLOY.md`，可随时查阅。*
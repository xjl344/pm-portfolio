# 谢俊磊 · AI 产品经理作品集（网页版）

基于 **React + Vite + Tailwind CSS + Framer Motion** 构建的轻量静态作品集，与 Word 作品集 V3（4 个主作品 + 14 张实机配图 + 1 段 48 秒演示视频 + 3 份附录原件）1:1 对应。

## 本地运行与构建

```bash
npm install
npm run dev      # 本地预览
npm run build    # 生成静态部署包到 dist/
```

## 免费上线部署（国内直连推荐）

1. 将本目录推送到 GitHub 新仓库（例如 `xjl344/pm-portfolio`）。
2. 在 **腾讯云 EdgeOne Pages**（国内节点直连更稳）或 **Cloudflare Pages** 中选择「从 Git 导入」该仓库。
3. 构建配置：
   - **Framework Preset**：`Vite`
   - **Build Command**：`npm run build`
   - **Output Directory**：`dist`
4. 部署完成后，将生成的 `https://...` 链接填回简历脚本 `E:\实习\简历\build_aipm_resume_v3.py` 即可。

## 日后修改内容

- 主文案、指标与 4 个作品配置：`src/data/projects.ts`
- 3 份附录原件全文：`src/data/appendices.ts`
- 配图与视频：`public/images/works/`、`public/images/mood/`、`public/media/`

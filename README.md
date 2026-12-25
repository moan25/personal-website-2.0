# FIELDNOTES 3.0

公开访问：<https://moan25.github.io/personal-website-2.0/>。GitHub Actions 从 `main` 分支构建并发布到 GitHub Pages，推送到 `main` 后自动重新构建。

本地独立版本，双击 start-website.cmd 启动。开发使用 npm run dev，生产预览使用 npm run build 和 npm start。默认端口为 5175。

首页左右键切换项目，上下键切换影像，点选突出档案进入详情，Esc 返回。页脚手动播放开场。更多功能包含搜索、影像、收藏与设置。

public/content/projects.json 维护项目索引、流程和相册。public/content/site.json 维护联系信息。public/liang-ziheng.pdf 为指定的 2.6_QR2 原件，包含联系方式。线上作品集链接与网站二维码指向本站的 GitHub Pages 地址。

docs 保留上版来源及设计记录。GitHub Pages 工作流位于 `.github/workflows/pages.yml`。

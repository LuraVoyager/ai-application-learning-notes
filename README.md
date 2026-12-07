# 人工智能应用学习手记

一个无需安装依赖、双击即可打开的中文学习笔记网站。网站围绕“概念理解 → 工具协作 → GitHub 研究作业 → 深入讨论 → 自主拓展”组织内容。

![网站桌面端预览](preview-desktop.png)

## 打开网站

直接双击 `index.html`，或在当前目录启动任意静态文件服务器：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 主要功能

- 9 个人工智能应用核心概念，支持按类别筛选，并补充“如何工作、具体案例、失效边界”。
- SkillHub 专题：Skill 渐进式披露、目录结构、发布字段、审核与安全边界。
- DeepSeek、Codex 与 GitHub 的职责说明和官方入口。
- 可复制的 DeepSeek、Codex、审稿与 Skill 设计提示词。
- 可填写、自动保存、导出 Markdown、生成 GitHub Issue 的研究作业工作台。
- 问题深入讨论范例、四周自主拓展清单与学习复盘。
- 深浅主题、移动端导航、阅读进度与打印样式。

所有表单内容仅保存在当前浏览器的 `localStorage` 中，不会自动上传。

## 完成 GitHub 作业

1. 在 GitHub 创建一个公开仓库，例如 `ai-app-notes`。
2. 确认仓库的 **Settings → General → Features → Issues** 已开启。
3. 在网站作业工作台填写“GitHub 仓库”为 `你的用户名/仓库名`。
4. 填写研究问题与证据，点击“生成 GitHub Issue”。
5. 检查 Issue 的 Markdown 内容，补充作品链接后提交。
6. 建议同时将导出的 Markdown 文件放入仓库，在 README 中链接 Issue 与作品。

仓库内的 `.github/ISSUE_TEMPLATE/research-assignment.md` 也可作为固定作业模板使用。

## 内容边界

网站中的讨论方法是学习示例，不替代专业领域判断。引用论文、数据或作品前，请人工核对来源、时效与适用条件。

## 官方资料

- [OpenAI Codex 官方文档](https://developers.openai.com/codex/)
- [DeepSeek 官方网站](https://www.deepseek.com/)
- [GitHub：创建议题](https://docs.github.com/zh/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)
- [SkillHub 官网](https://skillhub.cn/)
- [SkillHub 使用与发布指南](https://skillhub.cn/tutorials)
- [SkillHub 开源仓库与 Skill 协议](https://github.com/iflytek/skillhub)

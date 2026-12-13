# 羲和 Agent 扩展市场

适用于羲和 Agent 2.11.1 及以上版本。[下载 Windows 便携版](https://github.com/wangzhiguan72-droid/xihe-agent-desktop/releases/latest)。官方资产列在 [更新清单](update-manifest.json)，并随文件提供 SHA-256 和 Ed25519 签名。

| 类型 | 扩展 |
| --- | --- |
| Skill | 亚太杯 APMCM、妈妈杯 MathorCup 大数据竞赛、全国大学生数学建模竞赛 |
| Skill | 通用数模竞赛工作流、羲和研究方法、羲和证据图表、PDE 守恒求解 |
| 插件 | 证据图渲染、金乌扶桑壁纸 |
| MCP | 学术检索（Crossref 和 arXiv） |

在羲和中打开「设置 → 资料库与扩展市场」即可安装。MCP 安装后在「本机扩展」中启用。项目图表插件在项目方案中选用，壁纸在外观设置中选用。

也可以克隆本仓库，运行 `node verify.js` 核对资产，再通过羲和的「本机扩展」导入 Skill 或插件 JSON。导入 MCP 时先解压对应 ZIP，再选择含 `mcp.json` 的目录。

如需同步市场清单，可在「清单自更新」中填入以下地址，检查后点「应用更新」。清单更新和扩展安装分别由用户操作。

```text
https://github.com/wangzhiguan72-droid/xihe-agent-marketplace/releases/latest/download/update-manifest.json
```

扩展来源和发布工具见 [羲和 Agent 主程序仓库](https://github.com/wangzhiguan72-droid/xihe-agent-desktop)。自有扩展可在客户端本机导入，也可用主程序仓库中的发布工具制作自己的分发包。

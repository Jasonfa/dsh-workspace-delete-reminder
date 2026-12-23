# dsh-workspace-delete-reminder

为 DeepSeek Harness（DSH）的工作区删除流程增加一次确认提醒：删除前，请先备份工作区内 `.mnemon` 中的项目记忆与项目档案。

A DSH web plugin that adds one more confirmation before a workspace is removed, reminding you to back up the project memory and documents stored in the workspace's `.mnemon` directory.

## 功能 / Features

- 在 DSH 内置「删除工作区」确认之后，再弹出一次带工作区名称和路径的提醒。
- 说明 DSH 的移除操作保留文件夹和会话记录，但 `.mnemon` 可能在你之后删除文件夹或同步清理本地文件时一并丢失。
- 「返回」、关闭按钮和 Esc 都不会删除工作区；只有点「仍要删除」才会继续执行 DSH 的删除。
- 支持中文 / English，使用 DSH 主题变量适配深浅外观，并包含焦点循环与 Esc 关闭。
- Shows the workspace title and path, keeps focus inside the warning, and supports both Chinese and English. Choosing **Go back**, closing the warning, or pressing Esc does not delete the workspace.

## 使用 / Usage

1. 在 DSH 工作区菜单中选择「删除工作区」。
2. 在内置确认框中点击「删除工作区」。
3. 阅读额外提醒。需要保留项目记忆时，先备份工作区内的 `.mnemon` 目录；点「返回」不会删除，点「仍要删除」才继续。

该插件只拦截通过 DSH Web 界面发起的工作区移除。它不会阻止 DSH 之外对文件夹或 `.mnemon` 的删除，也不会自动为你备份文件。

This plugin only adds a warning to workspace removal started from the DSH web UI. It does not block filesystem deletion outside DSH and does not back up files automatically.

## 安装 / Installation

收录后可在 DSH 的插件市场中搜索「工作区删除提醒」或 `dsh-workspace-delete-reminder` 安装。也可以直接从 [GitHub 仓库](https://github.com/Jasonfa/dsh-workspace-delete-reminder) 安装本插件：

```sh
dsh plugin add github:Jasonfa/dsh-workspace-delete-reminder
```

如果当前 DSH 版本不接受 GitHub 地址，可先在本仓库运行 `pnpm pack`，再安装生成的压缩包：

```sh
dsh plugin add ./dsh-workspace-delete-reminder-0.1.0.tgz
```

## 兼容性与权限 / Compatibility and permissions

- 面向 DSH Web 客户端，安装后立即加载。
- 不访问网络，不读取或上传任何文件；不需要宿主权限或系统命令。
- 仅在浏览器端拦截 DSH 暴露的 `workspaces.delete`，并在页面中渲染提醒。
- 不依赖第三方运行时包。

Tested against the DSH desktop web UI. The reminder hooks the client's workspace deletion service; later DSH changes to that client contract may require an update.

## 开发 / Development

源码直接使用 ES modules，无需构建：

- `index.js`：宿主端空入口；
- `client.js`：浏览器端提醒与删除流程拦截；
- `locale/zh.json`、`locale/en.json`：插件清单的本地化文案；
- `icon.svg`：插件图标；`assets/icon-180.png` 为市场用位图。

本地打包：`pnpm pack`。

## 许可 / License

[MIT](./LICENSE)

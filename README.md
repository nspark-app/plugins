# NSpark 官方插件目录

本仓库是 NSpark 的官方插件目录，同时保存官方示例插件的源码：

- `catalog.json`：客户端读取的官方目录索引，只保存元数据和下载链接；
- `nspark-plugin-example/`：官方示例插件源码（`dev.example.nspark-playground`）；
- 插件包本体不提交到仓库，作为对应 GitHub Release 的资产发布。

## 目录格式（formatVersion 1）

```json
{
  "formatVersion": 1,
  "plugins": [
    {
      "id": "dev.example.nspark-playground",
      "name": "NSpark 插件测试台",
      "description": "用于验证 NSpark 本地插件预览、安装登记和原生 TSX 基础交互的测试示例。",
      "iconUrl": "https://raw.githubusercontent.com/nspark-app/plugins/master/nspark-plugin-example/assets/icon.png",
      "repository": "nspark-app/plugins",
      "release": { "tag": "v0.1.3", "asset": "nspark-plugin-example.nspark" },
      "version": "0.1.3",
      "platforms": ["windows"],
      "updatedAt": "2026-12-09T12:01:31Z"
    }
  ]
}
```

字段约束：

- `id` 与插件清单相同，小写点分反向域名形态，目录内唯一；
- `version` 是不带 `v` 的三段语义化版本，必须与 Release 资产内清单一致；
- `repository` 是单个 `owner/name`；客户端从
  `https://github.com/<repository>/releases/download/<tag>/<asset>` 下载；
- `release.asset` 是单个 `.nspark` 文件名，不得包含目录；
- `iconUrl` 使用绝对 HTTPS 地址；
- `permissions` 是清单声明能力的摘要，用于市场展示，不代表已授权；
- 未知字段会被客户端拒绝，新增字段必须升级 `formatVersion`。

客户端目录地址：

```text
https://raw.githubusercontent.com/nspark-app/plugins/master/catalog.json
```

## 发布新版本

1. 更新示例插件 `manifest.json` 的版本，运行 `nspark-dev pack` 生成 `.nspark`；
2. 创建对应标签（如 `v0.1.4`）的 GitHub Release，并附上 `.nspark` 资产；
3. 同步更新 `catalog.json` 中的 `version`、`release.tag`、`release.asset` 和 `updatedAt`；
4. 用 `nspark-dev check` 校验包格式与兼容性。

插件包本体的本地构建产物不要提交到仓库（见 `.gitignore`）。

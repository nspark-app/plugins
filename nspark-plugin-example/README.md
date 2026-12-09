# NSpark 插件测试台

这是一个按照 NSpark 暂行插件规范创建的最小可交互示例：

- 插件 ID：`dev.example.nspark-playground`
- 版本：`0.1.3`
- Host API：`1`
- NSGo 运行时：`0.5.0`
- 能力声明：无

## 测试内容

界面包含三个独立交互：

1. 计数按钮：增加、减少和重置。
2. 文本输入：实时显示输入内容。
3. 开关：显示当前开关状态。

源码位于 `src/main.tsx`，只使用 NSGo 自带的 `nsgo` 与 `nsgo/ui` 组件，不访问文件、剪贴板、网络或其他系统能力。按钮图标使用 NSpark 内置的 Lucide 图标集名称（示例为 `circle-plus`）。

## 图标与窗口材质

- 按钮的加号使用 `icon="circle-plus"`，由 NSpark 宿主注册的 Lucide 图标集提供。不要在交互组件中传入内联 SVG 字符串：NSGo 0.5.0 会在每次读取时重新解析并返回新指针，可能使反应式 effect 无法收敛。
- 输入联动卡片中的输入框使用显式 `style={{ backgroundColor: "rgba(255, 255, 255, 0)" }}`。NSGo 的 `class` 位于组件内部 `Style/StyleFunc` 之下，普通 `bg-*` 类无法覆盖 `ui.Input` 默认的不透明字段底色；同时要避开 TSX 将关键字 `transparent` 读成“未设置”的行为，因此使用 alpha 为 0 的 RGBA。
- 结果展示框使用 `bg-raised/25`，保留边框和文字的对比度，同时让窗口材质能够透出。需要更明显的材质效果时，可进一步改为 `bg-transparent`。

## GoLand 类型提示

项目包含 `tsconfig.json`，类型声明位于 `.nsgo/types`。首次打开项目或升级依赖后，在 nspark 仓库根目录运行：

```powershell
go run ./cmd/nspark-dev types ..\plugins\nspark-plugin-example
```

GoLand 会自动读取该配置；如果补全没有刷新，重启 GoLand 的 TypeScript 服务。

## 打包与校验

在 `project-nspark/nspark` 仓库根目录运行：

```powershell
go run ./cmd/nspark-dev pack -output ..\plugins\nspark-plugin-example.nspp ..\plugins\nspark-plugin-example
go run ./cmd/nspark-dev check -host-api 1 -nsgo 0.5.0 ..\plugins\nspark-plugin-example.nspp
go run ./cmd/nspark-dev test-install -host-api 1 -nsgo 0.5.0 ..\plugins\nspark-plugin-example.nspp
```

`pack` 固定使用本轮支持的 Host API 1 与 NSGo 0.5.0，无需重复指定。它会自动收集清单声明的 `assets/icon.png`；生成的 `bundle.js` 只在打包暂存中使用，不会写回源码目录。

本示例的 TSX 编译、`nspark-dev pack` 与 `check` 已通过。`test-install` 是否接受首装记录取决于当前宿主的启用状态策略；若命令返回“安装演练记录不能隐含授予执行权限”，应视为宿主安装策略与 CLI 断言不一致，不应误判为插件包损坏。

开启窗口材质时，使用跟随系统主题的预览入口观察材质透出：

```powershell
go run ./cmd/nspark-dev preview -material mica -theme system ..\plugins\nspark-plugin-example
```

## 在 NSpark 中查看

先启动 NSpark 宿主：

```powershell
cd project-nspark\nspark
nsgo dev -target native -host 127.0.0.1 ./cmd/nspark
```

打开设置中的“插件”分组，使用“更多 → 导入本地插件”选择：

```text
project-nspark\plugins\nspark-plugin-example.nspp
```

安装完成后插件默认启用。回到启动器搜索“NSpark 插件测试台”，按 Enter 即可在主面板内运行；也可从插件详情点击“打开插件”。按 Esc 返回搜索。

## 当前宿主边界

当前宿主支持本地包校验、安装预览、启用状态管理、静态搜索和基础 TSX 会话运行；本示例不申请能力，也不包含辅助程序或签名文件。Host Bridge、授权、持久化等完整运行时合同仍未接入，不影响本示例的三类基础交互。

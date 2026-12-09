import { computed, mount, Scroll, signal, Text, View } from "nsgo";
import { Button, Input, Switch } from "nsgo/ui";

const pluginName = "NSpark 插件测试台";

// 单页测试台：用最少的状态覆盖按钮、文本输入和开关三类基础交互。
function App() {
  const count = signal(0);
  const name = signal("");
  const enabled = signal(true);

  const greeting = computed(() => {
    const value = name().trim();
    return value === "" ? "输入内容会实时显示在这里。" : `你好，${value}！输入事件链路正常。`;
  });

  return (
    <Scroll class="flex-1">
      <View class="w-full max-w-[760px] gap-4 self-center p-5">
        <View class="gap-1">
          <Text class="text-[24px] font-bold tracking-tight text-text">{pluginName}</Text>
          <Text class="text-[13px]">
            用于验证 NSpark 插件包安装、原生 TSX 渲染和基础交互。
          </Text>
        </View>

        <View class="flex-row flex-wrap gap-2">
          <Text class="rounded-full border border-border bg-raised/25 px-3 py-1 text-[11px]">
            Plugin 0.1.3
          </Text>
          <Text class="rounded-full border border-border bg-raised/25 px-3 py-1 text-[11px]">
            Host API 1
          </Text>
          <Text class="rounded-full border border-border bg-raised/25 px-3 py-1 text-[11px]">
            NSGo 0.5.0
          </Text>
        </View>

        <View testID="counter-card" class="gap-3 rounded-xl border border-border bg-surface/25 p-4 shadow-md">
          <View class="flex-row items-center gap-3">
            <View class="min-w-0 flex-1 gap-0.5">
              <Text class="text-[14px] font-semibold text-text">按钮响应</Text>
              <Text class="text-[12px]">点击按钮，确认状态更新与界面刷新。</Text>
            </View>
            <Text testID="counter-value" class="font-mono text-[28px] font-semibold text-text">
              {String(count())}
            </Text>
          </View>
          <View class="flex-row flex-wrap gap-2">
            <Button
              testID="counter-add"
              text="增加 1"
              icon="circle-plus"
              onPress={() => count.set(count() + 1)}
            />
            <Button
              testID="counter-subtract"
              text="减少 1"
              variant="secondary"
              icon="circle-minus"
              onPress={() => count.set(count() - 1)}
            />
            <Button
              testID="counter-reset"
              text="重置"
              variant="outline"
              icon={"circle-alert"}
              onPress={() => count.set(0)}
            />
          </View>
        </View>

        <View testID="input-card" class="gap-3 rounded-xl border border-border bg-surface/25 p-4">
          <View class="gap-0.5">
            <Text class="text-[14px] font-semibold text-text">输入联动</Text>
            <Text class="text-[12px]">输入文字后，下方结果会立即变化。</Text>
          </View>
          <Input
            testID="name-input"
            value={name()}
            style={{ backgroundColor: "rgba(255, 255, 255, 0)" }}
            placeholder="输入你的名字或任意文字"
            accessibilityLabel="测试输入"
            onChange={({ value }) => name.set(value)}
          />
          <View testID="greeting-box" class="rounded-lg border border-line bg-raised/25 px-3 py-2.5">
            <Text testID="greeting" class="text-[13px] text-text">{greeting()}</Text>
          </View>
        </View>

        <View testID="switch-card" class="gap-3 rounded-xl border border-border bg-surface/25 p-4">
          <View class="flex-row items-center gap-3">
            <View class="min-w-0 flex-1 gap-0.5">
              <Text class="text-[14px] font-semibold text-text">开关状态</Text>
              <Text testID="switch-status" class="text-[12px]">
                {enabled() ? "当前为开启状态" : "当前为关闭状态"}
              </Text>
            </View>
            <Switch
              testID="feature-switch"
              checked={enabled()}
              accessibilityLabel="测试开关"
              onChange={({ checked }) => enabled.set(checked)}
            />
          </View>
        </View>

        <View class="gap-2 rounded-xl border border-border bg-surface/25 p-4">
          <Text class="text-[14px] font-semibold text-text">本示例覆盖</Text>
          <View class="flex-row items-center gap-2">
            <Text class="text-accent">✓</Text>
            <Text class="text-[12px]">暂行 NSpark 清单、入口与资源路径</Text>
          </View>
          <View class="flex-row items-center gap-2">
            <Text class="text-accent">✓</Text>
            <Text class="text-[12px]">NSGo 原生 TSX 组件与响应式信号</Text>
          </View>
          <View class="flex-row items-center gap-2">
            <Text class="text-accent">✓</Text>
            <Text class="text-[12px]">按钮、输入和开关交互；不申请任何能力</Text>
          </View>
        </View>

        <Text class="pb-2 text-center text-[11px] text-faint">
          本地测试插件 · 不访问文件、剪贴板、网络或其他系统能力
        </Text>
      </View>
    </Scroll>
  );
}

mount(App);

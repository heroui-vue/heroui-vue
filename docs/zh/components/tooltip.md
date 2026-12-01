# Tooltip 文字提示

[HeroUI Tooltip 文档](https://v2.heroui.com/docs/components/tooltip)

Tooltip 在用户悬停或聚焦某个元素时，显示一段简短的信息提示。

## 安装

::: code-group
```sh [npm]
npm add @heroui-vue/tooltip
```

```sh [pnpm]
pnpm add @heroui-vue/tooltip
```

```sh [yarn]
yarn add @heroui-vue/tooltip
```

```sh [bun]
bun add @heroui-vue/tooltip
```
:::

> [!NOTE]
> 如果你使用[全局安装](/zh/guide/installation#全局安装)的方式，可忽略此安装步骤。

> [!NOTE]
> Tooltip 复用了 HeroUI 的 popover 主题。手动配置 Tailwind CSS 时，请将 `@heroui/theme/dist/components/popover.js` 加入 content 扫描范围。

## 导入

::: code-group
```js [按需导入]
import { Tooltip } from "@heroui-vue/tooltip";
```

```js [全局导入]
import { Tooltip } from "heroui-vue";
```
:::

## 使用

将提示内容放入 `content` 插槽。默认插槽必须包含且仅包含一个触发元素，其原有属性和事件监听会被保留。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip content="这是一段提示信息">
    <Button>悬停查看</Button>
  </Tooltip>
</template>
:::

### 带箭头

设置 `showArrow` 可为 Tooltip 添加箭头标记。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip showArrow>
    <template #content>带箭头</template>
    <Button>悬停查看</Button>
  </Tooltip>
</template>
:::

### 颜色

`color` 设置 Tooltip 的主题色。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Tooltip
      v-for="color in ['default', 'primary', 'secondary', 'success', 'warning', 'danger']"
      :key="color"
      :color="color"
    >
      <template #content>{{ color }}</template>
      <Button className="capitalize" :color="color" variant="flat">{{ color }}</Button>
    </Tooltip>
  </div>
</template>
:::

### 尺寸

使用 `size` 调整提示内容的字号。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Tooltip v-for="size in ['sm', 'md', 'lg']" :key="size" :size="size">
      <template #content>{{ size }} 提示</template>
      <Button>{{ size }}</Button>
    </Tooltip>
  </div>
</template>
:::

### 位置

`placement` 控制 Tooltip 相对触发元素出现的位置。支持全部 12 种位置：`top`、`bottom`、`left`、`right`，以及每一侧的 `-start` / `-end` 变体。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <Tooltip placement="top">
      <template #content>上方</template>
      <Button>Top</Button>
    </Tooltip>
    <Tooltip placement="bottom">
      <template #content>下方</template>
      <Button>Bottom</Button>
    </Tooltip>
    <Tooltip placement="left">
      <template #content>左侧</template>
      <Button>Left</Button>
    </Tooltip>
    <Tooltip placement="right">
      <template #content>右侧</template>
      <Button>Right</Button>
    </Tooltip>
  </div>
</template>
:::

### 偏移

`offset` 设置触发元素与 Tooltip 之间的距离，`crossOffset` 则沿交叉轴方向移动 Tooltip。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Tooltip :offset="16">
      <template #content>偏移 16</template>
      <Button>Offset</Button>
    </Tooltip>
    <Tooltip placement="bottom" :offset="8" :crossOffset="24">
      <template #content>交叉偏移 24</template>
      <Button>Cross offset</Button>
    </Tooltip>
  </div>
</template>
:::

### 触发方式

默认在鼠标悬停时打开 Tooltip。设置 `trigger="focus"` 可改为在键盘聚焦时打开。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Tooltip>
      <template #content>悬停打开</template>
      <Button>Hover</Button>
    </Tooltip>
    <Tooltip trigger="focus">
      <template #content>聚焦打开</template>
      <Button>Focus</Button>
    </Tooltip>
  </div>
</template>
:::

### 禁用

设置 `isDisabled` 可阻止 Tooltip 打开。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip isDisabled>
    <template #content>你不应该看到这段提示</template>
    <Button>禁用 Tooltip</Button>
  </Tooltip>
</template>
:::

### 自定义内容

`content` 插槽支持任意 Vue 内容，例如多行文本或其他组件。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip>
    <template #content>
      <div class="flex flex-col gap-1">
        <span class="text-small font-semibold">键盘快捷键</span>
        <span class="text-tiny text-default-400">按下 ? 打开快捷键面板。</span>
      </div>
    </template>
    <Button>快捷键</Button>
  </Tooltip>
</template>
:::

### 禁用动画

设置 `disableAnimation` 可在渲染 Tooltip 时跳过进入和退出动画。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip disableAnimation>
    <template #content>无动画</template>
    <Button>立即显示</Button>
  </Tooltip>
</template>
:::

## 样式插槽

通过 `classNames` 为各个部分添加 Tailwind CSS 类。这里的样式插槽与 Vue 内容插槽不同。

- **base**：Tooltip 的外层容器。
- **content**：Tooltip 的内容元素。
- **arrow**：为箭头元素预留。目前尚未渲染箭头。

### 自定义样式

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
import { cn } from "@heroui/theme";
</script>

<template>
  <Tooltip
    :classNames="{
      base: 'bg-gradient-to-r from-pink-500 to-yellow-500',
      content: cn('text-white font-semibold shadow-lg'),
    }"
  >
    <template #content>自定义样式</template>
    <Button>悬停查看</Button>
  </Tooltip>
</template>
:::

### 自定义实现

包中同时导出了 `useTooltip` 和 `UseTooltipProps`，可用于构建自己的组件。将属性与触发元素引用、Tooltip 元素引用一起传入，composable 会返回触发元素和 Tooltip 的属性绑定、触发元素渲染函数、打开状态以及解析后的位置。

```js
import { ref } from "vue";
import { useTooltip } from "@heroui-vue/tooltip";

const triggerRef = ref();
const tooltipRef = ref();
const { isOpen, triggerContent, tooltipProps, tooltipContentProps } = useTooltip(
  { placement: "top" },
  triggerRef,
  tooltipRef,
);
```

## Data 属性

Tooltip 的 base 元素具有以下属性。

| 属性             | 说明                             |
| ---------------- | -------------------------------- |
| `data-slot`      | 始终为 `base`。                  |
| `data-open`      | Tooltip 打开时存在。             |
| `data-placement` | 解析后的位置，包含翻转后的结果。 |
| `data-arrow`     | 设置 `showArrow` 时存在。        |
| `data-disabled`  | `isDisabled` 为 `true` 时存在。  |

内容元素具有相同的 `data-open`、`data-placement`、`data-arrow`、`data-disabled` 属性，另外还有 `data-slot="content"`。

## 无障碍

- Tooltip 打开时，触发元素会获得指向提示内容的 `aria-describedby`。
- 默认在悬停时打开。如果希望 Tooltip 在键盘聚焦时打开，请使用 `trigger="focus"`。
- 触发元素应当是可聚焦元素，以便键盘用户能够访问。

:::info
Escape 关闭、失焦关闭和点击外部关闭虽已在 API 中声明，但目前尚未接入。
:::

## API

### Tooltip 属性

| 名称               | 类型                                                                                          | 默认值      | 说明                                               |
| ------------------ | --------------------------------------------------------------------------------------------- | ----------- | -------------------------------------------------- |
| `as`               | `string \| Component`                                                                         | `"div"`     | 用于渲染 Tooltip 内容的元素或组件。                |
| `placement`        | `TooltipPlacement`                                                                            | `"top"`     | Tooltip 相对触发元素的位置。                       |
| `trigger`          | `"hover" \| "focus"`                                                                          | `"hover"`   | 触发 Tooltip 的交互方式。                          |
| `isDisabled`       | `boolean`                                                                                     | `false`     | 是否禁用 Tooltip。                                 |
| `showArrow`        | `boolean`                                                                                     | `false`     | 在 Tooltip 上设置 `data-arrow`。箭头渲染尚未实现。 |
| `offset`           | `number`                                                                                      | `7`         | 触发元素与 Tooltip 之间的距离。                    |
| `crossOffset`      | `number`                                                                                      | `0`         | 沿交叉轴方向的额外偏移。                           |
| `containerPadding` | `number`                                                                                      | `12`        | Tooltip 与其周围容器之间的内边距。                 |
| `shouldFlip`       | `boolean`                                                                                     | `true`      | 当 Tooltip 将要溢出边界时是否翻转位置。            |
| `size`             | `"sm" \| "md" \| "lg"`                                                                        | `"md"`      | 提示内容的字号。                                   |
| `color`            | `"default" \| "foreground" \| "primary" \| "secondary" \| "success" \| "warning" \| "danger"` | `"default"` | Tooltip 的主题色。                                 |
| `radius`           | `"none" \| "sm" \| "md" \| "lg" \| "full"`                                                    | `"md"`      | Tooltip 的圆角。                                   |
| `shadow`           | `"none" \| "sm" \| "md" \| "lg"`                                                              | `"sm"`      | Tooltip 的阴影。                                   |
| `disableAnimation` | `boolean`                                                                                     | `false`     | 是否在渲染 Tooltip 时跳过进入和退出动画。          |
| `classNames`       | `Partial<Record<"base" \| "arrow" \| "content", string>>`                                     | —           | 为各个样式插槽设置自定义类名。                     |

部分 HeroUI 属性虽已声明，但当前实现尚未接入：`isOpen`、`defaultOpen`、`delay`、`closeDelay`、`portalContainer` 和 `updatePositionDeps`。

### Tooltip 事件

| 名称           | 类型                        | 默认值 | 说明                         |
| -------------- | --------------------------- | ------ | ---------------------------- |
| `onOpenChange` | `(isOpen: boolean) => void` | —      | Tooltip 打开状态改变时调用。 |
| `onClose`      | `() => void`                | —      | Tooltip 应该关闭时调用。     |

:::warning
`onOpenChange` 和 `onClose` 虽已声明，但目前尚未触发。
:::

### Tooltip 插槽

| 名称      | 说明                                 |
| --------- | ------------------------------------ |
| `default` | 触发元素，必须包含且仅包含一个节点。 |
| `content` | Tooltip 的提示内容。                 |

### Tooltip 类型

```ts
type TooltipPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end"
  | "left-start"
  | "left-end"
  | "right-start"
  | "right-end";
```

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

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip showArrow content="带箭头">
    <Button>悬停查看</Button>
  </Tooltip>
</template>
:::

### 颜色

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
      <Button class="capitalize" :color="color" variant="flat">{{ color }}</Button>
    </Tooltip>
  </div>
</template>
:::

### 位置

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
const placements = [
  "top-start",
  "top",
  "top-end",
  "bottom-start",
  "bottom",
  "bottom-end",
  "left-start",
  "left",
  "left-end",
  "right-start",
  "right",
  "right-end",
];
</script>

<template>
  <div class="flex flex-wrap md:inline-grid md:grid-cols-3 gap-4">
    <Tooltip
      v-for="placement in placements"
      :key="placement"
      :content="placement"
      :placement="placement"
      color="secondary"
    >
      <Button class="capitalize" color="secondary" variant="flat"> {{ placement }}</Button>
    </Tooltip>
  </div>
</template>
:::

### 偏移

:::sfc
<script setup lang="ts">
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex gap-2">
    <Tooltip color="success" content="Tooltip 1">
      <Button color="success" variant="faded"> Default offset (7) </Button>
    </Tooltip>
    <Tooltip color="success" content="Tooltip 2" :offset="15">
      <Button color="success" variant="faded"> 15 offset </Button>
    </Tooltip>
    <Tooltip color="success" content="Tooltip 3" :offset="-7">
      <Button color="success" variant="faded"> -7 offset </Button>
    </Tooltip>
  </div>
</template>

:::

### 受控

:::sfc
<script setup lang="ts">
import { ref } from "vue";
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
import { Switch } from "@heroui-vue/switch";

const isOpen = ref(false);
</script>

<template>
  <div class="flex flex-col gap-2 w-max">
    <Tooltip content="I am a tooltip" :isOpen="isOpen" @openChange="(open) => (isOpen = open)">
      <Button>Controlled</Button>
    </Tooltip>
    <p class="text-small text-default-500">Open: {{ isOpen }}</p>
    <Switch v-model="isOpen">控制打开</Switch>
  </div>
</template>
:::

::: tip
HeroUI Tooltip的受控是不完整的，但你可以在HeroUI Vue中完全控制它，这符合直觉。因此，这部分的文档示例和原版会有差异。
:::

### 延迟

你可以通过 `delay` 和 `closeDelay` 属性来控制tooltip的开启与关闭延迟。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex gap-2">
    <Tooltip color="warning" content="Tooltip 1" :delay="1000">
      <Button color="warning" variant="flat"> Delay Open (1000ms) </Button>
    </Tooltip>
    <Tooltip :closeDelay="2000" color="warning" content="Tooltip 2">
      <Button color="warning" variant="flat"> Delay Close (2000ms) </Button>
    </Tooltip>
  </div>
</template>
:::

将鼠标悬停在第二个按钮上时，tooltip会立即显示。如果先等待一段时间再将鼠标悬停在另一个元素上，则该等待计时会重新开始。

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex gap-2">
    <Tooltip color="primary" content="Tooltip 1" :delay="1000">
      <Button color="primary" variant="flat"> Hover me (delay 1000ms) </Button>
    </Tooltip>
    <Tooltip color="primary" content="Tooltip 2">
      <Button color="primary" variant="flat"> Then hover me </Button>
    </Tooltip>
  </div>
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
      <div class="px-1 py-2">
        <div class="text-small font-bold">自定义内容</div>
        <div class="text-tiny">这是一个自定义tooltip内容</div>
      </div>
    </template>
    <Button variant="bordered">Hover me</Button>
  </Tooltip>
</template>
:::

### 自定义Motion

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip
    :closeDelay="0"
    content="I am a tooltip"
    :delay="0"
    :motionProps="{
      variants: {
        exit: {
          opacity: 0,
          transition: {
            duration: 0.1,
            ease: 'easeIn',
          },
        },
        enter: {
          opacity: 1,
          transition: {
            duration: 0.15,
            ease: 'easeOut',
          },
        },
      },
    }"
  >
    <Button variant="flat">Hover me</Button>
  </Tooltip>
</template>
:::

## 样式插槽

- **default**：Tooltip 的触发元素。
- **content**：Tooltip 的内容元素。

## Data 属性

请参考源码。

## 无障碍

- Tooltip 打开时，触发元素会获得指向提示内容的 `aria-describedby`。
- 默认在悬停时打开。如果希望 Tooltip 在键盘聚焦时打开，请使用 `trigger="focus"`。
- 触发元素应当是可聚焦元素，以便键盘用户能够访问。

## API

::: warning
由AI生成，且未经核实。
:::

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

### Tooltip 事件

| 名称           | 类型                        | 默认值 | 说明                         |
| -------------- | --------------------------- | ------ | ---------------------------- |
| `onOpenChange` | `(isOpen: boolean) => void` | —      | Tooltip 打开状态改变时调用。 |
| `onClose`      | `() => void`                | —      | Tooltip 应该关闭时调用。     |

### Tooltip 插槽

| 名称      | 说明                                 |
| --------- | ------------------------------------ |
| `default` | 触发元素，必须包含且仅包含一个节点。 |
| `content` | Tooltip 的提示内容。                 |

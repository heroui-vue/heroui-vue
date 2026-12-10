# Tooltip

[HeroUI Tooltip Docs](https://v2.heroui.com/docs/components/tooltip)

Tooltips display a brief, informative message when a user hovers over or focuses an element.

## Installation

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
> If you use [global installation](/en/guide/installation#global-installation), you can skip this installation step.

## Import

::: code-group
```js [On-demand import]
import { Tooltip } from "@heroui-vue/tooltip";
```

```js [Global import]
import { Tooltip } from "heroui-vue";
```
:::

## Usage

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip content="This is a tooltip message">
    <Button>Hover to view</Button>
  </Tooltip>
</template>
:::

### With Arrow

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip showArrow content="With arrow">
    <Button>Hover to view</Button>
  </Tooltip>
</template>
:::

### Colors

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

### Placements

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

### Offset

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

### Controlled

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
    <Switch v-model="isOpen">Toggle open</Switch>
  </div>
</template>
:::

::: tip
Controlled mode in HeroUI Tooltip is incomplete, but you have full control over it in HeroUI Vue, which is more intuitive. As a result, the examples in this section differ from the original.
:::

### Delay

You can use the `delay` and `closeDelay` props to control the delay for opening and closing the tooltip.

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

When you hover over the second button, the tooltip shows immediately. If you wait a while first and then hover over another element, the wait timer restarts.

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

### Custom Content

The `content` slot accepts arbitrary Vue content, such as multiple lines of text or other components.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip>
    <template #content>
      <div class="px-1 py-2">
        <div class="text-small font-bold">Custom content</div>
        <div class="text-tiny">This is custom tooltip content</div>
      </div>
    </template>
    <Button variant="bordered">Hover me</Button>
  </Tooltip>
</template>
:::

### Custom Motion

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

## Style Slots

- **default**: The tooltip trigger element.
- **content**: The tooltip content element.

## Data Attributes

Refer to the source code.

## Accessibility

- The trigger receives `aria-describedby` pointing to the tooltip while it is open.
- Tooltips open on hover by default. Use `trigger="focus"` when the tooltip should open on keyboard focus instead.
- The trigger should be a focusable element so keyboard users can reach it.

## API

::: warning
AI generated and unverified.
:::

### Tooltip Props

| Name               | Type                                                                                          | Default     | Description                                                               |
| ------------------ | --------------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------- |
| `as`               | `string \| Component`                                                                         | `"div"`     | The element or component used for the tooltip content.                    |
| `placement`        | `TooltipPlacement`                                                                            | `"top"`     | The placement of the tooltip relative to its trigger.                     |
| `trigger`          | `"hover" \| "focus"`                                                                          | `"hover"`   | The interaction that opens the tooltip.                                   |
| `isDisabled`       | `boolean`                                                                                     | `false`     | Whether the tooltip is disabled.                                          |
| `showArrow`        | `boolean`                                                                                     | `false`     | Sets `data-arrow` on the tooltip. Arrow rendering is not implemented yet. |
| `offset`           | `number`                                                                                      | `7`         | The distance between the trigger and the tooltip.                         |
| `crossOffset`      | `number`                                                                                      | `0`         | The additional offset along the cross axis.                               |
| `containerPadding` | `number`                                                                                      | `12`        | The padding between the tooltip and its surrounding container.            |
| `shouldFlip`       | `boolean`                                                                                     | `true`      | Whether the tooltip flips when it would overflow its boundary.            |
| `size`             | `"sm" \| "md" \| "lg"`                                                                        | `"md"`      | The tooltip content font size.                                            |
| `color`            | `"default" \| "foreground" \| "primary" \| "secondary" \| "success" \| "warning" \| "danger"` | `"default"` | The tooltip color theme.                                                  |
| `radius`           | `"none" \| "sm" \| "md" \| "lg" \| "full"`                                                    | `"md"`      | The tooltip border radius.                                                |
| `shadow`           | `"none" \| "sm" \| "md" \| "lg"`                                                              | `"sm"`      | The tooltip shadow.                                                       |
| `disableAnimation` | `boolean`                                                                                     | `false`     | Whether the tooltip renders without its enter and exit animation.         |
| `classNames`       | `Partial<Record<"base" \| "arrow" \| "content", string>>`                                     | —           | Custom class names for each style slot.                                   |

### Tooltip Events

| Name           | Type                        | Default | Description                                 |
| -------------- | --------------------------- | ------- | ------------------------------------------- |
| `onOpenChange` | `(isOpen: boolean) => void` | —       | Called when the tooltip open state changes. |
| `onClose`      | `() => void`                | —       | Called when the tooltip should close.       |

### Tooltip Slots

| Name      | Description                                         |
| --------- | --------------------------------------------------- |
| `default` | The trigger element. Must contain exactly one node. |
| `content` | The tooltip content.                                |

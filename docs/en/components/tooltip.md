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

> [!NOTE]
> Tooltip reuses HeroUI's popover theme. When configuring Tailwind CSS manually, include `@heroui/theme/dist/components/popover.js` in your content sources.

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

Put the tooltip content in the `content` slot. The default slot must contain exactly one trigger element; its attributes and listeners are preserved.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip>
    <template #content>Helpful information</template>
    <Button>Hover me</Button>
  </Tooltip>
</template>
:::

### With Arrow

Set `showArrow` to mark the tooltip with an arrow.

:::warning
Work in progress — the arrow element is not rendered yet.
:::

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip showArrow>
    <template #content>With arrow</template>
    <Button>Hover me</Button>
  </Tooltip>
</template>
:::

### Colors

`color` sets the tooltip color theme.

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
      <Button>{{ color }}</Button>
    </Tooltip>
  </div>
</template>
:::

### Sizes

Use `size` to change the tooltip content font size.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Tooltip v-for="size in ['sm', 'md', 'lg']" :key="size" :size="size">
      <template #content>{{ size }} tooltip</template>
      <Button>{{ size }}</Button>
    </Tooltip>
  </div>
</template>
:::

### Placements

`placement` controls where the tooltip appears relative to its trigger. All twelve placements are supported: `top`, `bottom`, `left`, `right`, and the `-start` / `-end` variants of each side.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <Tooltip placement="top">
      <template #content>Top</template>
      <Button>Top</Button>
    </Tooltip>
    <Tooltip placement="bottom">
      <template #content>Bottom</template>
      <Button>Bottom</Button>
    </Tooltip>
    <Tooltip placement="left">
      <template #content>Left</template>
      <Button>Left</Button>
    </Tooltip>
    <Tooltip placement="right">
      <template #content>Right</template>
      <Button>Right</Button>
    </Tooltip>
  </div>
</template>
:::

### Offset

Use `offset` to set the distance between the trigger and the tooltip. `crossOffset` moves the tooltip along the cross axis.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Tooltip :offset="16">
      <template #content>Offset 16</template>
      <Button>Offset</Button>
    </Tooltip>
    <Tooltip placement="bottom" :offset="8" :crossOffset="24">
      <template #content>Cross offset 24</template>
      <Button>Cross offset</Button>
    </Tooltip>
  </div>
</template>
:::

### Trigger

Tooltips open on pointer hover by default. Set `trigger="focus"` to open on keyboard focus instead.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Tooltip>
      <template #content>Opens on hover</template>
      <Button>Hover</Button>
    </Tooltip>
    <Tooltip trigger="focus">
      <template #content>Opens on focus</template>
      <Button>Focus</Button>
    </Tooltip>
  </div>
</template>
:::

### Disabled

Set `isDisabled` to prevent the tooltip from opening.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip isDisabled>
    <template #content>You should not see this</template>
    <Button>Disabled tooltip</Button>
  </Tooltip>
</template>
:::

### Custom Content

The `content` slot accepts arbitrary Vue content, such as multiple lines or other components.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip>
    <template #content>
      <div class="flex flex-col gap-1">
        <span class="text-small font-semibold">Keyboard shortcuts</span>
        <span class="text-tiny text-default-400">Press ? to open the shortcut panel.</span>
      </div>
    </template>
    <Button>Shortcuts</Button>
  </Tooltip>
</template>
:::

### Disable Animation

Set `disableAnimation` to render the tooltip without the enter and exit animation.

:::sfc
<script setup>
import { Tooltip } from "@heroui-vue/tooltip";
import { Button } from "@heroui-vue/button";
</script>

<template>
  <Tooltip disableAnimation>
    <template #content>No animation</template>
    <Button>Instant</Button>
  </Tooltip>
</template>
:::

## Style Slots

Use `classNames` to add Tailwind CSS classes to each part. These style slots are separate from Vue content slots.

- **base**: The tooltip wrapper.
- **content**: The tooltip content element.
- **arrow**: Reserved for the arrow element. The arrow is not rendered yet.

### Custom Styles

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
    <template #content>Custom styles</template>
    <Button>Hover me</Button>
  </Tooltip>
</template>
:::

### Custom Implementation

The package also exports `useTooltip` and `UseTooltipProps` for building your own component. Pass the props together with a trigger ref and a tooltip ref; the composable returns the trigger and tooltip attribute bindings, the trigger render function, the open state, and the resolved placement.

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

## Data Attributes

The tooltip base element has the following attributes.

| Attribute        | Description                                     |
| ---------------- | ----------------------------------------------- |
| `data-slot`      | Always `base`.                                  |
| `data-open`      | Present when the tooltip is open.               |
| `data-placement` | The resolved placement, including any flipping. |
| `data-arrow`     | Present when `showArrow` is set.                |
| `data-disabled`  | Present when `isDisabled` is `true`.            |

The content element has the same `data-open`, `data-placement`, `data-arrow`, and `data-disabled` attributes, plus `data-slot="content"`.

## Accessibility

- The trigger receives `aria-describedby` pointing to the tooltip while it is open.
- Tooltips open on hover by default. Use `trigger="focus"` when the tooltip should open on keyboard focus instead.
- The trigger should be a focusable element so keyboard users can reach it.

:::info
Escape dismissal, blur dismissal, and outside-click dismissal are declared in the API but are not wired up yet.
:::

## API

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

Some additional HeroUI props are declared but not wired up in the current implementation: `isOpen`, `defaultOpen`, `delay`, `closeDelay`, `portalContainer`, and `updatePositionDeps`.

### Tooltip Events

| Name           | Type                        | Default | Description                                 |
| -------------- | --------------------------- | ------- | ------------------------------------------- |
| `onOpenChange` | `(isOpen: boolean) => void` | —       | Called when the tooltip open state changes. |
| `onClose`      | `() => void`                | —       | Called when the tooltip should close.       |

:::warning
`onOpenChange` and `onClose` are declared but are not emitted yet.
:::

### Tooltip Slots

| Name      | Description                                         |
| --------- | --------------------------------------------------- |
| `default` | The trigger element. Must contain exactly one node. |
| `content` | The tooltip content.                                |

### Tooltip Types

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

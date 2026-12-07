import { computed, toValue, unref, watch } from "vue";
import { useFocus, useElementHover } from "@vueuse/core";
import { useFloating, offset } from "@floating-ui/vue";
import { usePopoverState } from "@heroui-vue/shared";
import type { UsePopoverStateOptions } from "@heroui-vue/shared";
import type { UseFloatingReturn } from "@floating-ui/vue";
import type { MaybeRefOrGetter, ComputedRef, ComponentPublicInstance } from "vue";
import type { UseElementHoverOptions, UseFocusOptions } from "@vueuse/core";

export type { Placement } from "@floating-ui/vue";

type UseTooltipFloatingArgs = ((...args: Parameters<typeof useFloating<Element>>) => any) extends (
  ...args: [infer reference, infer floating, infer options]
) => any
  ? [reference, floating, options & UseTooltipFloatingOptions]
  : never;
export interface UseTooltipFloatingOptions extends UsePopoverStateOptions {
  trigger: MaybeRefOrGetter<"hover" | "focus" | undefined>;
  offset?: number;
  crossOffset?: number;
  hover?: UseElementHoverOptions;
  focus?: UseFocusOptions;
  isOpen?: MaybeRefOrGetter<boolean | undefined>;
}
export interface UseTooltipFloatingReturn extends UseFloatingReturn {
  open: ComputedRef<boolean>;
}

function resolveElement(
  value: Element | ComponentPublicInstance | null | undefined,
): HTMLElement | null {
  if (!value) return null;
  const el = value instanceof Element ? value : value.$el;
  return el instanceof HTMLElement ? el : null;
}

export function useTooltipFloating(...args: UseTooltipFloatingArgs): UseTooltipFloatingReturn {
  const [target, floating, options] = args;
  const {
    trigger,
    hover,
    focus,
    isOpen: isOpenOption,
    delay,
    closeDelay,
    onOpenChange,
  } = options ?? {};

  const el = computed(() => resolveElement(unref(target)));
  const hovered = useElementHover(el, hover);
  const { focused } = useFocus(el, focus);

  const isControlled = computed(() => {
    return !(toValue(isOpenOption) == null);
  });
  const innerState = computed(() => {
    const t = toValue(trigger);
    if (t == null) {
      return focused.value || hovered.value;
    }
    return t === "focus" ? focused.value : hovered.value;
  });
  const controlledState = computed(() => {
    return toValue(isOpenOption) as boolean;
  });

  watch([innerState, isControlled], ([state, controlled]) => {
    if (controlled) {
      onOpenChange?.(state);
    }
  });

  const { isOpen } = usePopoverState(isControlled.value ? controlledState : innerState, {
    ...options,
    delay: isControlled.value ? 0 : delay,
    closeDelay: isControlled.value ? 0 : closeDelay,
  });
  const floatingState = useFloating(target, floating, {
    ...options,
    middleware: [offset(options.offset), ...(toValue(options.middleware) || [])],
    open: isOpen,
  });

  return {
    ...floatingState,
    open: isOpen,
  };
}

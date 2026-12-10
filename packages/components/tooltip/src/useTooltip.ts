import { ref, watchEffect, useId, h } from "vue";
import { toReactive } from "@vueuse/core";
import { useTooltipFloating } from "./useTooltipFloating";
import {
  mapPropsVariants,
  toRefsWithDefault,
  toDataAttr,
  mergeClassProps,
  tryUseAttrs,
  tryUseSlots,
  cloneValidVnode,
  isValidVNode,
} from "@heroui-vue/shared";
import { popover } from "@heroui/theme";
import type { Placement } from "./useTooltipFloating";
import type { MaybeRef, Ref, ToRefs, VNode, StyleValue, EmitsToProps } from "vue";
import type {} from "@vueuse/core";
import type { PopoverVariantProps } from "@heroui/theme";
import type {
  HeroUIVueBaseProps,
  AriaLabelingProps,
  DOMProps,
  AriaOverlayProps,
  BaseProps,
  EventsToEmits,
} from "@heroui-vue/shared";
import { type MotionProps } from "motion-v";

// interface TooltipGroup {
//   close?: () => void;
//   warmUntil: number;
// }
// const groups = new WeakMap<Document, TooltipGroup>();

export namespace Props {
  export interface Option
    extends HeroUIVueBaseProps, AriaLabelingProps, DOMProps, AriaOverlayProps {
    content?: string;
    isDisabled?: boolean;
    delay?: number;
    closeDelay?: number;
    trigger?: "focus" | "hover";
    motionProps?: Omit<MotionProps<"div">, "ref">;
    portalContainer?: Element;
    updatePositionDeps?: any[];
    // classNames?: SlotsToClasses<"base" | "arrow" | "content">;
    classNames?: { [key in "base" | "arrow" | "content"]?: string };
    isOpen?: boolean;
    defaultOpen?: boolean;
    showArrow?: boolean;
    offset?: number;
    crossOffset?: number;
    shouldFlip?: boolean;
    placement?: Placement;
    containerPadding?: number;
    onOpenChange?: (isOpen: boolean) => void;
    onClose?: () => void;
  }
  export interface Variant {
    size?: PopoverVariantProps["size"];
    color?: PopoverVariantProps["color"];
    radius?: PopoverVariantProps["radius"];
    shadow?: PopoverVariantProps["shadow"];
    backdrop?: PopoverVariantProps["backdrop"];
    triggerScaleOnOpen?: boolean;
    disableAnimation?: boolean;
    isTriggerDisabled?: boolean;
  }
}

export namespace Return {
  export interface Slot {
    triggerProps: BaseProps & {
      "aria-describedby"?: string;
    };
    tooltipProps: BaseProps & {
      "data-slot": "base";
      "data-open"?: boolean;
      "data-arrow"?: boolean;
      "data-disabled"?: boolean;
      "data-placement": string;
      style: StyleValue;
      id: string;
    };
    tooltipContentProps: BaseProps & {
      "data-slot": "content";
      "data-open"?: boolean;
      "data-arrow"?: boolean;
      "data-disabled"?: boolean;
      "data-placement": string;
    };
    triggerContent: () => VNode | VNode[] | null | undefined;
    content: () => VNode | VNode[] | null | undefined;
  }
  export interface Option {
    isOpen: boolean;
  }
}

type Events = {
  openChange: [isOpen: boolean];
  close: [];
};

// for generating `UseTooltipEmit`
// oxlint-disable-next-line no-unused-vars
type TooltipEmit = EventsToEmits<Events>;
export type UseTooltipEmit = ((e: "openChange", isOpen: boolean) => void) & ((e: "close") => void);
export type UseTooltipOptions = EmitsToProps<Events>;
export type UseTooltipProps = Props.Option & Props.Variant;
export type UseTooltipReturn = Return.Slot &
  Return.Option &
  Pick<
    Props.Option & Props.Variant,
    | "as"
    | "showArrow"
    | "portalContainer"
    | "placement"
    | "disableAnimation"
    | "isDisabled"
    | "motionProps"
  >;
export type UseTooltipSlot = "default" | "content";
export type UndefinedBoolPropKeys = "shouldFlip" | "shouldCloseOnBlur" | "isOpen";

export const getTransformOrigins = (
  placement: Placement,
): {
  originX?: number;
  originY?: number;
} => {
  const origins: Record<
    Placement,
    {
      originX?: number;
      originY?: number;
    }
  > = {
    top: {
      originY: 1,
    },
    bottom: {
      originY: 0,
    },
    left: {
      originX: 1,
    },
    right: {
      originX: 0,
    },
    "top-start": {
      originX: 0,
      originY: 1,
    },
    "top-end": {
      originX: 1,
      originY: 1,
    },
    "bottom-start": {
      originX: 0,
      originY: 0,
    },
    "bottom-end": {
      originX: 1,
      originY: 0,
    },
    "right-start": {
      originX: 0,
      originY: 0,
    },
    "right-end": {
      originX: 0,
      originY: 1,
    },
    "left-start": {
      originX: 1,
      originY: 0,
    },
    "left-end": {
      originX: 1,
      originY: 1,
    },
  };

  return origins?.[placement] || {};
};

export function useTooltip(
  originalProps: MaybeRef<UseTooltipProps>,
  triggerRef: Ref<HTMLElement | null | undefined>,
  tooltipRef: Ref<HTMLElement | null | undefined>,
  options: UseTooltipOptions = {},
): ToRefs<UseTooltipReturn> {
  const { onOpenChange, onClose } = options;
  const props = toRefsWithDefault(toReactive(originalProps || {}), {
    as: "div",
    disableAnimation: false,
    shouldFlip: true,
    containerPadding: 12,
    placement: "top",
    delay: 0,
    closeDelay: 500,
    showArrow: false,
    offset: 7,
    crossOffset: 0,
    shouldCloseOnBlur: true,
    isKeyboardDismissDisabled: false,
    updatePositionDeps: [],
    radius: "md",
    size: "md",
    shadow: "sm",
  });

  const {
    open: isOpen,
    floatingStyles,
    placement,
  } = useTooltipFloating(triggerRef, tooltipRef, {
    isOpen: props.isOpen,
    defaultOpen: props.isOpen?.value,
    trigger: props.trigger,
    isDisabled: props.isDisabled?.value,
    delay: props.delay.value,
    closeDelay: props.closeDelay.value,
    placement: props.placement.value,
    offset: props.offset.value,
    onOpenChange: (isOpen) => {
      onOpenChange?.(isOpen);
      if (!isOpen) {
        onClose?.();
      }
    },
  });
  const tooltipId = useId();
  const attrs = tryUseAttrs();
  const { default: defaultSlot, content: contentSlot } = tryUseSlots<UseTooltipSlot[]>();

  const slots = ref() as Ref<ReturnType<typeof popover>>;
  const triggerProps = ref() as Ref<UseTooltipReturn["triggerProps"]>;
  const tooltipProps = ref() as Ref<UseTooltipReturn["tooltipProps"]>;
  const tooltipContentProps = ref() as Ref<UseTooltipReturn["tooltipContentProps"]>;
  const triggerContent = ref() as Ref<UseTooltipReturn["triggerContent"]>;
  const content = ref() as Ref<UseTooltipReturn["triggerContent"]>;

  // slots
  watchEffect(() => {
    const [, variantProps] = mapPropsVariants(toReactive(originalProps || {}), popover.variantKeys);
    const { disableAnimation, radius, size, shadow } = toReactive(props);
    slots.value = popover({
      ...variantProps,
      disableAnimation,
      radius,
      size,
      shadow,
    });
  });
  // triggerProps
  watchEffect(() => {
    triggerProps.value = {
      "aria-describedby": isOpen.value ? tooltipId : undefined,
    };
  });
  // tooltipProps
  watchEffect(() => {
    const { showArrow, isDisabled, classNames } = toReactive(props);
    tooltipProps.value = {
      "data-slot": "base",
      "data-open": toDataAttr(isOpen.value),
      "data-arrow": toDataAttr(showArrow),
      "data-disabled": toDataAttr(isDisabled),
      "data-placement": placement.value,
      style: floatingStyles.value,
      class: slots.value.base({ class: classNames?.base }),
      id: tooltipId,
    };
  });
  // tooltipContentProps
  watchEffect(() => {
    const { showArrow, isDisabled, classNames } = toReactive(props);
    const tooltipContent = {
      "data-slot": "content",
      "data-open": toDataAttr(isOpen.value),
      "data-arrow": toDataAttr(showArrow),
      "data-disabled": toDataAttr(isDisabled),
      "data-placement": placement.value,
      class: slots.value.content({ class: classNames?.content }),
    };
    tooltipContentProps.value = mergeClassProps(tooltipContent, attrs) as any;
  });
  // triggerContent
  watchEffect(() => {
    triggerContent.value = () => {
      const vnodes = defaultSlot?.();
      if (!vnodes || vnodes?.length !== 1) {
        console.warn("Tooltip must have only one child node. Please, check your code.");
        return h("span");
      } else {
        const [root] = vnodes;
        if (!isValidVNode(root)) {
          return h("p", triggerProps.value, vnodes);
        } else {
          const [valid] = cloneValidVnode(vnodes, triggerProps.value)!;
          return valid;
        }
      }
    };
  });
  // content
  watchEffect(() => {
    const { as, content: contentProp } = toReactive(props);
    content.value = () => {
      return h(as, tooltipContentProps.value, contentSlot?.() || contentProp);
    };
  });

  const { as, showArrow, portalContainer, disableAnimation, isDisabled, motionProps } = props;

  return {
    triggerProps,
    tooltipProps,
    tooltipContentProps,
    triggerContent,
    content,
    isOpen,
    as,
    showArrow,
    portalContainer,
    placement,
    disableAnimation,
    isDisabled,
    motionProps: motionProps as any,
  };
}

import { computed, ref, watch, isRef } from "vue";
import { useTimeoutFn, toRef, createGlobalState } from "@vueuse/core";
import type { ComputedRef, MaybeRef } from "vue";

export interface UsePopoverStateOptions {
  defaultOpen?: boolean;
  isDisabled?: boolean;
  delay?: number;
  closeDelay?: number;
  onOpenChange?: (isOpen: boolean) => void;
}

export interface UsePopoverStateReturn {
  isOpen: ComputedRef<boolean>;
  open(immediate?: boolean): void;
  close(immediate?: boolean): void;
}

const useSharedPopoverHolder = createGlobalState(() => {
  type Holder = {
    id: symbol;
    closeImmediate: () => void;
  };
  const holder = ref<Holder | undefined>();
  return { holder };
});

export function usePopoverState(
  isOpen?: MaybeRef<boolean>,
  options?: UsePopoverStateOptions,
): UsePopoverStateReturn;
export function usePopoverState(isOpen?: MaybeRef<boolean>): UsePopoverStateReturn;
export function usePopoverState(options?: UsePopoverStateOptions): UsePopoverStateReturn;
export function usePopoverState(
  ...args: [
    isOpenOrOptions?: MaybeRef<boolean> | UsePopoverStateOptions,
    options?: UsePopoverStateOptions,
  ]
): UsePopoverStateReturn {
  const popoverId = Symbol("popover");
  let [isOpenOrOptions, options] = args;
  let isOpen;
  if (!isRef(isOpenOrOptions) && typeof isOpenOrOptions !== "boolean") {
    options = isOpenOrOptions;
  } else if (isRef(isOpenOrOptions)) {
    isOpen = isOpenOrOptions;
  }

  const {
    isDisabled = false,
    defaultOpen = false,
    delay = 1500,
    closeDelay = 500,
    onOpenChange,
  } = options || {};

  if (isOpen) {
    watch(toRef(isOpen), (isOpen) => {
      if (isOpen == null) {
        return;
      }
      if (isOpen) {
        open();
      } else {
        close();
      }
    });
  }

  const innerOpen = ref(defaultOpen);
  const openTimer = useTimeoutFn(() => setOpen(true), delay, { immediate: false });
  const closeTimer = useTimeoutFn(() => setOpen(false), closeDelay, { immediate: false });
  const { holder } = useSharedPopoverHolder();

  const setOpen = (state: boolean) => {
    if (innerOpen.value !== state) {
      innerOpen.value = state;
      onOpenChange?.(state);
    }
  };

  const open = (immediate?: boolean) => {
    if (isDisabled) {
      return;
    }
    const { id, closeImmediate } = holder.value || {};
    if (popoverId !== id) {
      closeImmediate?.();
      holder.value = {
        id: popoverId,
        closeImmediate: () => close(true),
      };
    }
    closeTimer.stop();
    if (immediate || delay <= 0) {
      openTimer.stop();
      setOpen(true);
      return;
    }
    if (innerOpen.value || openTimer.isPending.value) {
      return;
    }
    openTimer.start();
  };

  const close = (immediate?: boolean) => {
    openTimer.stop();
    if (immediate || closeDelay <= 0) {
      closeTimer.stop();
      setOpen(false);
      return;
    }
    if (!innerOpen.value || closeTimer.isPending.value) {
      return;
    }
    closeTimer.start();
  };

  return { isOpen: computed(() => innerOpen.value), open, close };
}

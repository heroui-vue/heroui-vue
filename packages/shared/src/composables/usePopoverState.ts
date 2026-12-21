import { computed, ref, watch, isRef } from "vue";
import { useTimeoutFn, toRef, createGlobalState } from "@vueuse/core";
import type { ComputedRef, MaybeRef } from "vue";

export interface UsePopoverStateOptions {
  defaultOpen?: boolean;
  isDisabled?: boolean;
  allowMultiple?: boolean;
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
    isOpen: boolean;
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
    allowMultiple = false,
    defaultOpen = false,
    delay = 1500,
    closeDelay = 500,
    onOpenChange,
  } = options || {};

  const innerOpen = ref(defaultOpen);
  const openTimer = useTimeoutFn(() => setOpen(true), delay, { immediate: false });
  const closeTimer = useTimeoutFn(() => setOpen(false), closeDelay, { immediate: false });
  const { holder } = useSharedPopoverHolder();

  const setOpen = (state: boolean) => {
    if (innerOpen.value !== state) {
      innerOpen.value = state;
      if (holder.value) {
        holder.value = {
          ...holder.value,
          isOpen: state,
        };
      }
      onOpenChange?.(state);
    }
  };

  const open = (immediate?: boolean) => {
    if (isDisabled) {
      return;
    }
    const { id, closeImmediate, isOpen: globalOpen } = holder.value || {};
    if (popoverId !== id && !allowMultiple) {
      closeImmediate?.();
      holder.value = {
        id: popoverId,
        isOpen: false,
        closeImmediate: () => close(true),
      };
    }
    closeTimer.stop();
    if (globalOpen || immediate || delay <= 0) {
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

  return { isOpen: computed(() => innerOpen.value), open, close };
}

<script setup lang="ts">
import { ref } from "vue";
import { useTooltip, getTransformOrigins } from "./useTooltip";
import { motion, LazyMotion, AnimatePresence, domAnimation } from "motion-v";
import { TRANSITION_VARIANTS } from "@heroui-vue/shared";
import type {
  UseTooltipProps,
  UseTooltipSlot,
  UndefinedBoolPropKeys,
  UseTooltipEmit,
} from "./useTooltip";
import type { KeepUndefinedProps } from "@heroui-vue/shared";

defineOptions({ inheritAttrs: false });
defineSlots<Record<UseTooltipSlot, any>>();
const emits = defineEmits<UseTooltipEmit>();
const props = withDefaults(
  defineProps<KeepUndefinedProps<UseTooltipProps, UndefinedBoolPropKeys>>(),
  {
    shouldFlip: undefined,
    shouldCloseOnBlur: undefined,
    isOpen: undefined,
  },
);

const triggerRef = ref<HTMLElement | undefined>();
const tooltipRef = ref<HTMLElement | undefined>();

const { isOpen, triggerContent, content, disableAnimation, placement, tooltipProps, motionProps } =
  useTooltip(props, triggerRef, tooltipRef, {
    onOpenChange: (...args) => {
      emits("openChange", ...args);
    },
    onClose: (...args) => {
      emits("close", ...args);
    },
  });
</script>

<template>
  <component ref="triggerRef" :is="triggerContent"></component>

  <div v-if="disableAnimation && isOpen" ref="tooltipRef" v-bind="tooltipProps">
    <component :is="content"> </component>
  </div>

  <LazyMotion v-if="!disableAnimation" :features="domAnimation">
    <AnimatePresence>
      <div
        v-if="isOpen"
        :key="`${tooltipProps.id}-tooltip-content`"
        ref="tooltipRef"
        v-bind="tooltipProps"
      >
        <motion.div
          :key="`${tooltipProps.id}-tooltip-inner`"
          animate="enter"
          exit="exit"
          initial="exit"
          :variants="TRANSITION_VARIANTS.scaleSpring"
          v-bind="motionProps"
          :style="placement && getTransformOrigins(placement)"
        >
          <component :is="content"> </component>
        </motion.div>
      </div>
    </AnimatePresence>
  </LazyMotion>
</template>

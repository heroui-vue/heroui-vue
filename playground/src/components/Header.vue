<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useDark, useToggle, useFetch } from "@vueuse/core";
import { Button, Link, Chip } from "heroui-vue";

const emits = defineEmits<{
  (e: "refresh"): void;
}>();

const dark = useDark();
const toggleDark = useToggle(dark);
const { data, isFinished } = useFetch<string>("https://registry.npmjs.org/heroui-vue/latest");
</script>

<template>
  <div class="vue-repl sticky top-0 z-10 max-h-12">
    <div
      class="border-b border-b-(--border) bg-(--bg) flex justify-between items-center py-2 px-4 dark:text-white"
    >
      <header class="flex items-center gap-x-4">
        <img src="../assets/logo.png" width="40" height="40" alt="NextUI Vue Logo" />
        <h1 class="text-xl font-bold">HeroUI Vue Playground</h1>
        <Chip color="default" variant="flat" size="sm">{{
          isFinished ? JSON.parse(data || "").version : "..."
        }}</Chip>
      </header>

      <section class="flex items-center gap-x-4">
        <Button
          title="Refresh sandbox"
          color="default"
          variant="flat"
          size="sm"
          radius="full"
          disable-ripple
          is-icon-only
          @click="emits('refresh')"
          ><Icon icon="material-symbols:refresh" width="24" height="24"
        /></Button>
        <Button
          title="Toggle theme"
          color="default"
          variant="flat"
          size="sm"
          radius="full"
          disable-ripple
          is-icon-only
          @click="toggleDark()"
        >
          <Icon
            :icon="dark ? 'tdesign:mode-dark' : 'iconamoon:mode-light'"
            width="24"
            height="24"
          />
        </Button>
        <Button
          title="View on github"
          color="default"
          variant="flat"
          size="sm"
          radius="full"
          disable-ripple
          is-icon-only
          href="https://github.com/heroui-vue/heroui-vue"
          target="_blank"
          :as="Link"
        >
          <Icon icon="mdi:github" width="24" height="24" />
        </Button>
      </section>
    </div>
  </div>
</template>

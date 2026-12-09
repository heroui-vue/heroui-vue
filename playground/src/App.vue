<script setup lang="ts">
import { ref, onBeforeMount } from "vue";
import { useDark, useLocalStorage } from "@vueuse/core";
import { Repl } from "@vue/repl";
import Monaco from "@vue/repl/monaco-editor";
import { Header } from "./components";
import { useStore } from "./composables";

const loading = ref(true);
const headHTML = ref("");
const replRef = ref<InstanceType<typeof Repl>>();

const store = useStore();
const dark = useDark();
const autoSave = useLocalStorage("auto-save-state", true);

const handleKeydown = (evt: KeyboardEvent) => {
  if ((evt.ctrlKey || evt.metaKey) && evt.code === "KeyS") {
    evt.preventDefault();
    return;
  }
};

const refreshPreview = () => {
  replRef.value?.reload();
};

function init() {
  headHTML.value = [
    `<script src="https://cdn.jsdelivr.net/npm/heroui-vue/dist/browser/heroui.iife.min.js"><\/script>`,
    `<script src="https://cdn.tailwindcss.com"><\/script>`,
    "<script>tailwind.config = { plugins: [heroui()] }<\/script>",
  ].join("\n");

  if (new URLSearchParams(location.search).get("theme") === "dark") {
    dark.value = true;
  }
}

onBeforeMount(() => {
  try {
    init();
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div v-if="!loading" antialiased>
    <Header @refresh="refreshPreview()" />
    <Repl
      ref="replRef"
      v-model="autoSave"
      :theme="dark ? 'dark' : 'light'"
      :preview-theme="true"
      :editor="Monaco"
      :preview-options="{ headHTML }"
      :clear-console="false"
      :store="store"
      @keydown="handleKeydown"
    />
  </div>
  <template v-else>
    <div class="h-100vh">Loading...</div>
  </template>
</template>

<style>
body {
  --at-apply: m-none text-13px;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans",
    "Helvetica Neue", sans-serif;
  --base: #444;
  --nav-height: 50px;
}

.vue-repl {
  height: calc(100vh - var(--nav-height)) !important;
}

.dark .vue-repl,
.vue-repl {
  --color-branding: var(--el-color-primary) !important;
}

.dark body {
  background-color: #1a1a1a;
}
</style>

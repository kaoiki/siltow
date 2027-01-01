<script setup lang="ts">
import ArticleReader from '../components/rivulet/ArticleReader.vue'
import RivuletQueue from '../components/rivulet/RivuletQueue.vue'
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-md md:px-xl py-lg md:py-xl">
    <div
      class="grid grid-cols-1 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] gap-lg md:gap-xl items-start"
    >
      <RivuletQueue />
      <ArticleReader />
    </div>
  </div>
</template>

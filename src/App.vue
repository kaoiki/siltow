<script setup lang="ts">
import FramedLayout from './layouts/FramedLayout.vue'
import RivuletWorkspace from './pages/RivuletWorkspace.vue'
</script>

<template>
  <UApp>
    <FramedLayout active="rivulet">
      <RivuletWorkspace />
    </FramedLayout>
  </UApp>
</template>

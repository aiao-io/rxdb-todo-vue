<script setup lang="ts">
import { provideAiaoRx } from '@aiao/rx-vue';
import { getRx } from './todo';
import TodoList from './TodoList.vue';

provideAiaoRx(getRx());
</script>

<template>
  <TodoList />
</template>

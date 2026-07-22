<template>
    <div class="relative min-h-screen overflow-hidden">
        <div
            class="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.4),rgba(2,6,23,0.92))]"
        ></div>

        <div class="relative z-10">
            <RouterView />
        </div>
        <ToastifyContainer />
    </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import { ToastifyContainer } from 'vue3-toastify';
</script>

<template>
    <section
        v-if="show"
        :class="[
            'group relative mb-6 aspect-video w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70 shadow-xl shadow-slate-950/30',
            {
                'cursor-pointer': canOpen,
            },
        ]"
        @click="onOpen"
    >
        <div
            v-if="loading"
            class="absolute inset-0 flex items-center justify-center bg-slate-800/90"
        >
            <span class="text-sm font-medium text-slate-300">
                {{ t('preview.loading') }}
            </span>
        </div>

        <img
            v-else-if="src"
            :src="src"
            :alt="alt"
            class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        >

        <div
            v-else
            class="flex h-full items-center justify-center"
        >
            <p class="px-6 text-center text-sm text-slate-400">
                {{ t('preview.empty') }}
            </p>
        </div>

        <div
            v-if="src && !loading"
            class="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20"
        >
            <span
                class="rounded-full bg-slate-950/70 px-4 py-2 text-sm font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
            >
                {{ t('preview.hint') }}
            </span>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue';
import { useLocale } from '../../composables/useLocale';

const props = defineProps({
    alt: {
        type: String,
        default: 'YouTube Thumbnail',
    },
    loading: {
        type: Boolean,
        default: false,
    },
    show: {
        type: Boolean,
        default: false,
    },
    src: {
        type: String,
        default: '',
    },
});

const emit = defineEmits([
    'open',
]);

const { t } = useLocale();
const canOpen = computed(() => Boolean(props.src) && !props.loading);

const onOpen = () => {
    if (!canOpen.value) {
        return;
    }

    emit('open');
};
</script>

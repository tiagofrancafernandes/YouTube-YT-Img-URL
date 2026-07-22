<template>
    <AppLayout>
        <div class="space-y-6">
            <ThumbnailSearchForm
                v-model="inputQuery"
                @search="handleSearch"
            />

            <ThumbnailPreview
                :show="hasAttemptedSearch"
                :loading="isLoading"
                :src="thumbUrl"
                @open="openLightbox"
            />

            <ThumbnailUrlCard
                :src="thumbUrl"
                :loading="isLoading"
                @copy="copyToClipboard"
            />
        </div>
    </AppLayout>

    <ThumbnailLightbox
        :open="isLightboxOpen"
        :src="thumbUrl"
        @close="closeLightbox"
        @copy="copyToClipboard(thumbUrl)"
    />
</template>

<script setup>
import AppLayout from '../layouts/AppLayout.vue';
import ThumbnailLightbox from '../components/youtube/ThumbnailLightbox.vue';
import ThumbnailPreview from '../components/youtube/ThumbnailPreview.vue';
import ThumbnailSearchForm from '../components/youtube/ThumbnailSearchForm.vue';
import ThumbnailUrlCard from '../components/youtube/ThumbnailUrlCard.vue';
import { useYouTubeThumbnail } from '../composables/useYouTubeThumbnail';

const {
    inputQuery,
    thumbUrl,
    isLoading,
    hasAttemptedSearch,
    isLightboxOpen,
    handleSearch,
    copyToClipboard,
    openLightbox,
    closeLightbox,
} = useYouTubeThumbnail();
</script>

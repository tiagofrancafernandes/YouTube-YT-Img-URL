import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { toast } from 'vue3-toastify';
import { useLocale } from './useLocale';
import { buildThumbnailUrl, extractVideoId, preloadImage } from '../utils/youtube';
import { isUrl } from '../utils/data-helpers.js';

export function useYouTubeThumbnail() {
    const route = useRoute();
    const router = useRouter();
    const { t } = useLocale();

    const inputQuery = ref('');
    const thumbUrl = ref('');
    const isLoading = ref(false);
    const hasAttemptedSearch = ref(false);
    const isLightboxOpen = ref(false);

    const currentVideoId = computed(() => {
        const routeVideoId = route.params.videoId;

        if (Array.isArray(routeVideoId)) {
            return routeVideoId[0] ?? '';
        }

        if (typeof routeVideoId === 'string' && routeVideoId) {
            return routeVideoId;
        }

        const queryValue =
            route.query.v || route.query.video || route.query.id || route.query.url || '';

        if (Array.isArray(queryValue)) {
            const firstValue = queryValue[0] ?? '';

            if (isUrl(firstValue)) {
                return extractVideoId(firstValue);
            }

            return firstValue;
        }

        if (typeof queryValue === 'string' && isUrl(queryValue)) {
            return extractVideoId(queryValue);
        }

        if (typeof queryValue === 'string') {
            return queryValue;
        }

        return '';
    });

    const loadThumbnail = async (videoId) => {
        hasAttemptedSearch.value = true;
        isLoading.value = true;
        thumbUrl.value = '';

        const thumbnailUrl = buildThumbnailUrl(videoId);
        const exists = await preloadImage(thumbnailUrl);

        if (exists) {
            thumbUrl.value = thumbnailUrl;
            isLoading.value = false;
            return;
        }

        isLoading.value = false;
        toast.error(t('notifications.noThumbnail'));
    };

    const handleSearch = () => {
        const videoId = extractVideoId(inputQuery.value);

        if (!videoId) {
            toast.warning(t('notifications.invalidInput'));
            return;
        }

        if (currentVideoId.value === videoId) {
            void loadThumbnail(videoId);
            return;
        }

        router.push({
            name: 'video',
            params: {
                videoId,
            },
        });
    };

    const copyToClipboard = async (text) => {
        if (!navigator.clipboard) {
            toast.error(t('notifications.clipboardUnsupported'));
            return;
        }

        try {
            await navigator.clipboard.writeText(text);
            toast.success(t('notifications.copied'));
        } catch (error) {
            toast.error(t('notifications.copyFailed'));
        }
    };

    const openLightbox = () => {
        if (!thumbUrl.value) {
            return;
        }

        isLightboxOpen.value = true;
    };

    const closeLightbox = () => {
        isLightboxOpen.value = false;
    };

    watch(
        currentVideoId,
        (newVideoId) => {
            if (!newVideoId) {
                return;
            }

            inputQuery.value = newVideoId;
            void loadThumbnail(newVideoId);
        },
        {
            immediate: true,
        },
    );

    return {
        currentVideoId,
        inputQuery,
        thumbUrl,
        isLoading,
        hasAttemptedSearch,
        isLightboxOpen,
        handleSearch,
        copyToClipboard,
        openLightbox,
        closeLightbox,
    };
}

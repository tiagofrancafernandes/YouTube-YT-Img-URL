const YOUTUBE_VIDEO_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

export function extractVideoId(value) {
    if (!value) {
        return '';
    }

    const input = String(value).trim();

    if (YOUTUBE_VIDEO_ID_PATTERN.test(input)) {
        return input;
    }

    const match = input.match(
        /(?:youtu\.be\/|youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/,
    );

    if (!match) {
        return '';
    }

    return match[1];
}

export function buildThumbnailUrl(videoId) {
    return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
}

export function preloadImage(url) {
    return new Promise((resolve) => {
        const image = new Image();

        image.onload = () => {
            resolve(true);
        };

        image.onerror = () => {
            resolve(false);
        };

        image.src = url;
    });
}

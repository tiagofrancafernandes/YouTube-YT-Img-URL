export function isUrl(value) {
    if (!value) {
        return false;
    }

    try {
        if (value instanceof URL) {
            return true;
        }

        if (typeof value !== 'string') {
            return false;
        }

        new URL(value);
        return true;
    } catch (error) {
        return false;
    }
}

export function ifUrlOr(value, defaultValue = null) {
    try {
        if (!isUrl(value)) {
            return defaultValue;
        }

        return value instanceof URL ? value : new URL(value);
    } catch (error) {
        return defaultValue;
    }
}

export function ifUrl(value) {
    return ifUrlOr(value, null);
}

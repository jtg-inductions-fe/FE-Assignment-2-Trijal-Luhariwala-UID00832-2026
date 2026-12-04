const SCHEME_REGEX = /^[a-z][a-z\d+.-]*:(?!\d+(?:[/?#]|$))/i;

/**
 * Normalizes a user-provided URL to an https: href returning null if the value is empty or invalid.
 */
export const getSafeHttpUrl = (value?: string | null): string | null => {
    const trimmed = value?.trim();

    if (!trimmed) {
        return null;
    }

    let candidate = trimmed;

    if (!SCHEME_REGEX.test(trimmed)) {
        candidate = trimmed.startsWith('//')
            ? `https:${trimmed}`
            : `https://${trimmed}`;
    }

    try {
        const { protocol, hostname, href } = new URL(candidate);

        if (
            (protocol !== 'http:' && protocol !== 'https:') ||
            !hostname.includes('.')
        ) {
            return null;
        }

        return href;
    } catch {
        return null;
    }
};

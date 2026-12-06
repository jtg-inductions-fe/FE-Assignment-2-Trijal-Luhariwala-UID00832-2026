import { APP_CONFIG } from '@constant';

const MAX_USERS_PAGE = Math.ceil(
    APP_CONFIG.SEARCH_MAX_RESULTS / APP_CONFIG.USERS_PAGE_SIZE,
);

/**
 * Parses a URL page query parameter into a valid, bounded page number.
 * @param value - Raw page number query in URL.
 * @returns A positive integer between 1 and the max page limit.
 */
export const parsePageParam = (value: string | null): number => {
    const parsed = Number(value);

    if (!Number.isInteger(parsed) || parsed < 1) {
        return 1;
    }

    return Math.min(parsed, MAX_USERS_PAGE);
};

/**
 * Extracts the total page count from a GitHub API `Link` response header.
 * @param linkHeader - Raw Link header value from the response.
 * @param currentPage - Current page number.
 * @returns Total number of pages from rel="last, or currentPage as fallback.
 */
export const parseTotalPages = (
    linkHeader: unknown,
    currentPage: number,
): number => {
    if (typeof linkHeader !== 'string') {
        return currentPage;
    }

    const lastLink = linkHeader
        .split(',')
        .find((part) => part.includes('rel="last"'));
    const query = lastLink?.split('?')[1]?.split('>')[0];
    const lastPage = Number(new URLSearchParams(query).get('page'));

    return Number.isInteger(lastPage) && lastPage > 0 ? lastPage : currentPage;
};

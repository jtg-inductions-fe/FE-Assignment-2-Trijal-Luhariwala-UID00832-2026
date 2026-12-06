import { APP_CONFIG } from '@constant';

/**
 * Strips GitHub search string while preserving valid username.
 */
export const cleanUsernameQuery = (query: string): string =>
    query
        .replace(/[:"]/g, ' ')
        .replace(/(^|\s)-+/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();

export const formatUserCount = (
    totalCount: number,
    textSingle: string,
    textMultiple: string,
): string => {
    const accessibleCount = Math.min(totalCount, APP_CONFIG.SEARCH_MAX_RESULTS);
    const isCapped = totalCount > APP_CONFIG.SEARCH_MAX_RESULTS;

    return `${accessibleCount.toLocaleString()}${isCapped ? '+' : ''} ${accessibleCount === 1 ? textSingle : textMultiple}`;
};

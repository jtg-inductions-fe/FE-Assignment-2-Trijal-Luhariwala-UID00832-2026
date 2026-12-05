/**
 * LocalStorage keys for persisting authentication state.
 * @constant
 */
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'github_pat',
    AUTH_USER: 'github_user',
} as const;

/**
 * GitHub REST API endpoint paths.
 * @constant
 */
export const API_ENDPOINTS = {
    AUTH_USER: '/user',
    USERS: '/users',
    SEARCH_USERS: '/search/users',
    FOLLOWING: '/user/following',
    AUTH_USER_FOLLOWERS: '/user/followers',
    AUTH_USER_FOLLOWING: '/user/following',
} as const;

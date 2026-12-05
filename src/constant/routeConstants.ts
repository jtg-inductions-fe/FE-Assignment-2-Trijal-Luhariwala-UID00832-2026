/**
 * Application route paths.
 * @constant
 */
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    PROFILE: '/profile',
    PROFILE_FOLLOWERS: '/profile/followers',
    PROFILE_FOLLOWING: '/profile/following',
    SUGGESTIONS: '/suggestions',
    USER_INFO: '/user/:username',
    NOT_FOUND: '*',
} as const;

/**
 * The route path for a user's detail page.
 *
 * @param username - GitHub login name.
 * @returns Encoded user detail route path.
 */
export const getUserDetailRoute = (username: string): string =>
    ROUTES.USER_INFO.replace(':username', encodeURIComponent(username));

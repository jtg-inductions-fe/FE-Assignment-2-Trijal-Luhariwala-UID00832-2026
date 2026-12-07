export const SUGGESTIONS_CARD = {
    TITLE: 'Who to Follow',
    REFRESH: 'Refresh',
    EMPTY: 'No suggestions available right now. Try refreshing.',
    FOLLOW: 'Follow',
    UNFOLLOW: 'Unfollow',
} as const;

export const SUGGESTIONS_CARD_ARIA = {
    SECTION_LABEL: 'Suggested users to follow',
    LOADING: 'Loading suggestions',
    DISMISS: (username: string) => `Dismiss ${username}`,
    FOLLOW: (username: string) => `Follow ${username}`,
    UNFOLLOW: (username: string) => `Unfollow ${username}`,
} as const;

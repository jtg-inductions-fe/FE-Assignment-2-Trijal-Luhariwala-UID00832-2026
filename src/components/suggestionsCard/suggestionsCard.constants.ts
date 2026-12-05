export const SUGGESTIONS_CARD = {
    TITLE: 'Who to Follow',
    REFRESH: 'Refresh',
    EMPTY: 'No suggestions available right now. Try refreshing.',
    FOLLOW: 'Follow',
    FOLLOWING: 'Following',
} as const;

export const SUGGESTIONS_CARD_ARIA = {
    SECTION_LABEL: 'Who to follow',
    LOADING: 'Loading suggestions',
    DISMISS: (username: string) => `Dismiss ${username}`,
} as const;

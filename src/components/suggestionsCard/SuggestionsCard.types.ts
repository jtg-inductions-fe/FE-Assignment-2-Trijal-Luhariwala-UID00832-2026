import type { UserSummary } from '@types';

/**
 * Props for the SuggestionsCard component.
 */
export interface SuggestionsCardProps {
    users: UserSummary[];
    isLoading: boolean;
    followedLogins: string[];
    pendingLogins: string[];
    onRefresh: () => void;
    onDismiss: (userId: number) => void;
    onToggleFollow: (username: string) => void;
}

/**
 * Props passed to a row of suggested user.
 */
export interface SuggestionRowProps {
    user: UserSummary;
    isFollowed: boolean;
    isPending: boolean;
    onDismiss: (userId: number) => void;
    onToggleFollow: (login: string) => void;
}

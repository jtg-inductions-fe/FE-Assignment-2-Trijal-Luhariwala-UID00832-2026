import type { UserSummary } from '@types';

/**
 * Props for the SuggestionsCard component.
 */
export interface SuggestionsCardProps {
    users: UserSummary[];
    isLoading: boolean;
    error: string | null;
    followedLogins: string[];
    pendingLogins: string[];
    onRefresh: () => void;
    onDismiss: (userId: number) => void;
    onToggleFollow: (username: string) => void;
}

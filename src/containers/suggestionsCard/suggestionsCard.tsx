import { SuggestionsCard } from '@components';
import { useSuggestions } from '@hooks';

/**
 * Container managing random GitHub user suggestions, local buffering, and refilling.
 *
 * Hook: Uses useSuggestions to manage visible users, pool refilling, error state and follow.
 * Handlers: handleRefresh, handleDismiss, handleToggleFollow.
 * Renders: <SuggestionsCard /> with suggested users, flags and action handlers.
 */
export const SuggestionsCardContainer = () => {
    const {
        visibleUsers,
        isLoading,
        error,
        followedLogins,
        pendingLogins,
        handleRefresh,
        handleDismiss,
        handleToggleFollow,
    } = useSuggestions();

    return (
        <SuggestionsCard
            users={visibleUsers}
            isLoading={isLoading}
            error={error}
            followedLogins={followedLogins}
            pendingLogins={pendingLogins}
            onRefresh={handleRefresh}
            onDismiss={handleDismiss}
            onToggleFollow={handleToggleFollow}
        />
    );
};

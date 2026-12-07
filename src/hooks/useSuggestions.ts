import { useEffect } from 'react';

import { APP_CONFIG } from '@constant';
import {
    dismissSuggestion,
    fetchSuggestionsBatch,
    refreshSuggestions,
    toggleFollowUser,
    useAppDispatch,
    useAppSelector,
} from '@store';

/**
 * Connects the suggestions feature to Redux state, hydrating once on first visit and managing follow toggles using shared thunk.
 */
export const useSuggestions = () => {
    const dispatch = useAppDispatch();
    const {
        visibleUsers,
        pool,
        hasInitialized,
        isLoading,
        error,
        followedLogins,
        pendingLogins,
    } = useAppSelector((state) => state.suggestions);

    useEffect(() => {
        if (!hasInitialized && visibleUsers.length === 0) {
            void dispatch(fetchSuggestionsBatch({ background: false }));
        }
    }, [dispatch, hasInitialized, visibleUsers.length]);

    const handleRefresh = () => {
        const needsForegroundFetch =
            pool.length < APP_CONFIG.SUGGESTIONS_VISIBLE;
        const remainingAfterRefresh =
            pool.length - APP_CONFIG.SUGGESTIONS_VISIBLE;

        dispatch(refreshSuggestions());

        if (needsForegroundFetch) {
            void dispatch(fetchSuggestionsBatch({ background: false }));
        } else if (
            remainingAfterRefresh <= APP_CONFIG.SUGGESTIONS_REFILL_THRESHOLD
        ) {
            void dispatch(fetchSuggestionsBatch({ background: true }));
        }
    };

    const handleDismiss = (userId: number) => {
        if (!visibleUsers.some((user) => user.id === userId)) {
            return;
        }

        const poolWasEmpty = pool.length === 0;
        const remainingAfterDismiss = Math.max(0, pool.length - 1);

        dispatch(dismissSuggestion(userId));

        if (poolWasEmpty) {
            void dispatch(fetchSuggestionsBatch({ background: false }));
        } else if (
            remainingAfterDismiss <= APP_CONFIG.SUGGESTIONS_REFILL_THRESHOLD
        ) {
            void dispatch(fetchSuggestionsBatch({ background: true }));
        }
    };

    const handleToggleFollow = (username: string) => {
        if (pendingLogins.includes(username)) {
            return;
        }

        const isFollowing = followedLogins.includes(username);
        void dispatch(toggleFollowUser({ username, isFollowing }));
    };

    return {
        visibleUsers,
        isLoading,
        error,
        followedLogins,
        pendingLogins,
        handleRefresh,
        handleDismiss,
        handleToggleFollow,
    };
};

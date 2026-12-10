import { PageSection } from '@layouts';

import { Alert } from '@mui/material';

import { SuggestionsCard } from '@components';
import { useSuggestions } from '@hooks';

import { SUGGESTIONS_CONTAINER_ARIA } from './Suggestions.constants';

/**
 * Coordinates the user suggestions feature, owning page-level section layout so SuggestionsCard remains reusable.
 */
export const SuggestionsContainer = () => {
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
        <PageSection
            component="section"
            spacing={4}
            aria-label={SUGGESTIONS_CONTAINER_ARIA.SECTION_LABEL}
        >
            {error && (
                <Alert severity="error" variant="outlined">
                    {error}
                </Alert>
            )}

            <SuggestionsCard
                users={visibleUsers}
                isLoading={isLoading}
                followedLogins={followedLogins}
                pendingLogins={pendingLogins}
                onRefresh={handleRefresh}
                onDismiss={handleDismiss}
                onToggleFollow={handleToggleFollow}
            />
        </PageSection>
    );
};

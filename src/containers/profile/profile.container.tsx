import { useEffect, useState } from 'react';

import { PageSection } from '@layouts';

import { Alert, Button, CircularProgress, Stack } from '@mui/material';

import { UserInfoCard } from '@components';
import { ERROR_MESSAGES, ROUTES } from '@constant';
import { refreshAuthUser, useAppDispatch, useAuth } from '@store';

import { PROFILE_ARIA, PROFILE_CARD } from './profile.constants';

/**
 * Container fetching and displaying the authenticated user's profile.
 *
 * Store: Reads the authenticated user from useAuth.
 * Dispatch: Uses useAppDispatch refreshAuthUser on mount.
 * State: Tracks local isLoading, error, and retryCount for profile refresh.
 * Effects: Refreshes GET /user on mount, aborting in-flight requests on unmount.
 * Handlers: handleRetry.
 * Renders: Loading spinner, or <PageSection /> with retryable error <Alert /> and <UserInfoCard />.
 */
export const ProfileContainer = () => {
    const dispatch = useAppDispatch();
    const { user } = useAuth();

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        let isCancelled = false;
        const request = dispatch(refreshAuthUser());

        const loadProfile = async () => {
            setIsLoading(true);
            setError(null);

            try {
                await request.unwrap();
            } catch (err) {
                if (!isCancelled) {
                    setError(
                        typeof err === 'string' ? err : ERROR_MESSAGES.GENERIC,
                    );
                }
            } finally {
                if (!isCancelled) {
                    setIsLoading(false);
                }
            }
        };

        void loadProfile();

        return () => {
            isCancelled = true;
            request.abort();
        };
    }, [dispatch, retryCount]);

    const handleRetry = () => {
        setRetryCount((prev) => prev + 1);
    };

    if (!user && isLoading) {
        return (
            <Stack
                flex={1}
                alignItems="center"
                justifyContent="center"
                role="status"
                aria-label={PROFILE_ARIA.LOADING}
            >
                <CircularProgress color="secondary" />
            </Stack>
        );
    }

    return (
        <PageSection
            component="section"
            spacing={4}
            aria-label={PROFILE_ARIA.SECTION_LABEL}
            aria-busy={isLoading}
        >
            {error && (
                <Alert
                    severity="error"
                    variant="outlined"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={handleRetry}
                        >
                            {PROFILE_CARD.RETRY}
                        </Button>
                    }
                >
                    {error}
                </Alert>
            )}

            {user && (
                <UserInfoCard
                    user={user}
                    followersLink={ROUTES.PROFILE_FOLLOWERS}
                    followingLink={ROUTES.PROFILE_FOLLOWING}
                />
            )}
        </PageSection>
    );
};

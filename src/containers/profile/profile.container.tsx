import { useCallback, useEffect, useRef } from 'react';

import { PageSection } from '@layouts';

import { Alert, Button, CircularProgress, Stack } from '@mui/material';

import { UserInfoCard } from '@components';
import { COMMON_ACTIONS, ROUTES } from '@constant';
import {
    clearProfileError,
    refreshAuthUser,
    useAppDispatch,
    useAuth,
} from '@store';

import { PROFILE_ARIA } from './profile.constants';

/**
 * Container fetching and displaying the authenticated user's profile.
 *
 * Store: Reads user, isProfileLoading, and profileError from useAuth.
 * Dispatch: Uses useAppDispatch to dispatch refreshAuthUser and clearProfileError.
 * Effects: Refreshes GET /user on mount and clearing errors on unmount.
 * Handlers: loadProfile
 * Renders: Loading spinner, or <PageSection /> with retryable error <Alert /> and <UserInfoCard />.
 */
export const ProfileContainer = () => {
    const dispatch = useAppDispatch();
    const { user, isProfileLoading, profileError } = useAuth();
    const requestRef = useRef<{ abort: () => void } | null>(null);

    const loadProfile = useCallback(() => {
        requestRef.current?.abort();
        requestRef.current = dispatch(refreshAuthUser());
    }, [dispatch]);

    useEffect(() => {
        loadProfile();

        return () => {
            requestRef.current?.abort();
            dispatch(clearProfileError());
        };
    }, [dispatch, loadProfile]);

    const showLoader = !user && (isProfileLoading || !profileError);

    if (showLoader) {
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
            aria-busy={isProfileLoading}
        >
            {profileError && (
                <Alert
                    severity="error"
                    variant="outlined"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={loadProfile}
                        >
                            {COMMON_ACTIONS.RETRY}
                        </Button>
                    }
                >
                    {profileError}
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

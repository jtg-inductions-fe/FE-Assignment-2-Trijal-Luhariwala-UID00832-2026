import { useCallback, useEffect, useRef } from 'react';

import { PageSection } from '@layouts';

import { Alert, Button } from '@mui/material';

import { PageLoader, UserInfoCard } from '@components';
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
 */
export const ProfileContainer = () => {
    /**
     * Dispatchers
     */
    const dispatch = useAppDispatch();

    /**
     * Hooks
     */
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
        return <PageLoader message={PROFILE_ARIA.LOADING} />;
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

import { useEffect } from 'react';

import { useLocation, useNavigate, useParams } from 'react-router-dom';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Alert, Button, CircularProgress, Stack } from '@mui/material';

import { NotFoundState, UserInfoCard } from '@components';
import { ROUTES } from '@constant';
import {
    clearUserDetail,
    fetchUserDetail,
    selectUserDetail,
    toggleFollowUser,
    useAppDispatch,
    useAppSelector,
    useAuth,
} from '@store';

import { NOT_FOUND, USER_ACTIONS, USER_INFO_ARIA } from './userInfo.constants';

/**
 * Container fetching and displaying a GitHub user's profile and follow state.
 *
 * Router: Reads username via useParams and uses useLocation with useNavigate for back navigation.
 * Store: Reads auth state from useAuth and profile state (user, isFollowing, loading, error, isNotFound) via selectUserDetail.
 * Dispatch: Uses useAppDispatch to dispatch fetchUserDetail, clearUserDetail, and toggleFollowUser.
 * Derived Values: Computes isOwnProfile, canFollow, showLoader, and optional followButton.
 * Effects: Fetches user details when username or canFollow changes, aborting and clearing state on cleanup.
 * Handlers: handleBack (navigates to previous route or falls back to ROUTES.HOME) and follow toggle click.
 * Renders: Loading spinner, or profile section with back button, <NotFoundState />, error <Alert />, and <UserInfoCard />.
 */
export const UserInfoContainer = () => {
    const { username } = useParams<{ username: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const { isAuthenticated, user: authUser } = useAuth();
    const { user, isFollowing, isLoading, isFollowLoading, isNotFound, error } =
        useAppSelector(selectUserDetail);

    const isOwnProfile = Boolean(
        authUser &&
            username &&
            authUser.login.toLowerCase() === username.toLowerCase(),
    );
    const canFollow = isAuthenticated && !isOwnProfile;

    useEffect(() => {
        if (!username) {
            return;
        }

        const request = dispatch(
            fetchUserDetail({
                username,
                checkFollow: canFollow,
            }),
        );

        return () => {
            request.abort();
            dispatch(clearUserDetail());
        };
    }, [canFollow, dispatch, username]);

    const handleBack = () => {
        if (location.key !== 'default') {
            void navigate(-1);
            return;
        }

        void navigate(ROUTES.HOME, { replace: true });
    };

    const showLoader =
        !user && (isLoading || (Boolean(username) && !error && !isNotFound));

    if (showLoader) {
        return (
            <Stack
                flex={1}
                alignItems="center"
                justifyContent="center"
                role="status"
                aria-label={USER_INFO_ARIA.LOADING}
            >
                <CircularProgress color="secondary" />
            </Stack>
        );
    }

    const followButton =
        user && canFollow ? (
            <Button
                variant={isFollowing ? 'outlined' : 'contained'}
                color="primary"
                disabled={isFollowLoading}
                onClick={() =>
                    void dispatch(
                        toggleFollowUser({
                            username: user.login,
                            isFollowing,
                        }),
                    )
                }
            >
                {isFollowing ? USER_ACTIONS.UNFOLLOW : USER_ACTIONS.FOLLOW}
            </Button>
        ) : undefined;

    return (
        <Stack
            component="section"
            flex={1}
            spacing={4}
            width="100%"
            mx="auto"
            sx={({ mixins }) => ({ maxWidth: mixins.toRem(720) })}
            aria-label={USER_INFO_ARIA.PROFILE}
        >
            <Stack direction="row" alignItems="center">
                <Button
                    variant="text"
                    color="secondary"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                >
                    {USER_ACTIONS.BACK}
                </Button>
            </Stack>

            {(!username || isNotFound) && (
                <NotFoundState
                    title={NOT_FOUND.TITLE}
                    description={NOT_FOUND.DESCRIPTION}
                />
            )}

            {error && (
                <Alert severity="error" variant="outlined">
                    {error}
                </Alert>
            )}

            {user && <UserInfoCard user={user} actions={followButton} />}
        </Stack>
    );
};

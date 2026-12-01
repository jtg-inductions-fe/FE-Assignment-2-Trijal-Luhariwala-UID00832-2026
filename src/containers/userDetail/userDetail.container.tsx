import { useEffect } from 'react';

import { useNavigate, useParams } from 'react-router-dom';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Alert, Button, CircularProgress, Stack } from '@mui/material';

import { UserInfoCard } from '@components';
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

export const UserDetailContainer = () => {
    const { username } = useParams<{ username: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const { isAuthenticated, user: authUser } = useAuth();
    const { user, isFollowing, isLoading, isFollowLoading, error } =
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

        void dispatch(
            fetchUserDetail({
                username,
                checkFollow: canFollow,
            }),
        );
    }, [canFollow, dispatch, username]);

    useEffect(
        () => () => {
            dispatch(clearUserDetail());
        },
        [dispatch, username],
    );

    const handleBack = () => {
        const historyState = window.history.state as { idx?: number } | null;

        if ((historyState?.idx ?? 0) > 0) {
            void navigate(-1);
            return;
        }

        void navigate(ROUTES.HOME, { replace: true });
    };

    const showLoader = !user && (isLoading || (Boolean(username) && !error));

    if (showLoader) {
        return (
            <Stack flex={1} alignItems="center" justifyContent="center">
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
                {isFollowing ? 'Unfollow' : 'Follow'}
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
            aria-label="User profile"
        >
            <Stack direction="row" alignItems="center">
                <Button
                    variant="text"
                    color="secondary"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                >
                    Back
                </Button>
            </Stack>

            {error && (
                <Alert severity="error" variant="outlined">
                    {error}
                </Alert>
            )}

            {user && <UserInfoCard user={user} actions={followButton} />}
        </Stack>
    );
};

import CloseIcon from '@mui/icons-material/Close';
import {
    Alert,
    Button,
    CircularProgress,
    Divider,
    IconButton,
    Skeleton,
    Stack,
    Typography,
} from '@mui/material';

import { APP_CONFIG, ROUTES } from '@constant';

import { CardRoot, ProfileLink, UserAvatar } from './suggestionsCard.styles';
import type { SuggestionsCardProps } from './suggestionsCard.types';

const SKELETON_ROWS = Array.from(
    { length: Number(APP_CONFIG.SUGGESTIONS_VISIBLE) },
    (_, index) => index,
);

/**
 * Presentational card displaying suggested users to follow.
 */
export const SuggestionsCard = ({
    users,
    isLoading,
    error,
    followedLogins,
    pendingLogins,
    onRefresh,
    onDismiss,
    onToggleFollow,
}: SuggestionsCardProps) => (
    <Stack
        component="section"
        spacing={2}
        width="100%"
        mx="auto"
        mt={4}
        sx={({ mixins }) => ({ maxWidth: mixins.toRem(560) })}
        aria-label="Who to follow"
    >
        {error && (
            <Alert severity="error" variant="outlined">
                {error}
            </Alert>
        )}

        <CardRoot elevation={0}>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                px={2.5}
                py={2}
            >
                <Typography variant="h6" component="h1">
                    Who to Follow
                </Typography>

                <Button
                    variant="outlined"
                    color="inherit"
                    size="small"
                    onClick={onRefresh}
                    disabled={isLoading}
                >
                    Refresh
                </Button>
            </Stack>

            <Divider />

            {isLoading ? (
                <Stack divider={<Divider />} aria-label="Loading suggestions">
                    {SKELETON_ROWS.map((item) => (
                        <Stack
                            key={item}
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                            spacing={2}
                            px={2.5}
                            py={2}
                        >
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={2}
                            >
                                <Skeleton
                                    variant="circular"
                                    sx={({ mixins }) => ({
                                        width: mixins.toRem(48),
                                        height: mixins.toRem(48),
                                    })}
                                />
                                <Stack spacing={0.5}>
                                    <Skeleton
                                        variant="text"
                                        sx={({ mixins }) => ({
                                            width: mixins.toRem(120),
                                        })}
                                    />
                                    <Skeleton
                                        variant="text"
                                        sx={({ mixins }) => ({
                                            width: mixins.toRem(64),
                                        })}
                                    />
                                </Stack>
                            </Stack>

                            <Skeleton
                                variant="rounded"
                                sx={({ mixins }) => ({
                                    width: mixins.toRem(80),
                                    height: mixins.toRem(32),
                                })}
                            />
                        </Stack>
                    ))}
                </Stack>
            ) : users.length === 0 ? (
                <Typography
                    variant="body2"
                    color="text.secondary"
                    textAlign="center"
                    px={2.5}
                    py={4}
                >
                    No suggestions available right now. Try refreshing.
                </Typography>
            ) : (
                <Stack
                    component="ul"
                    divider={<Divider />}
                    sx={{ listStyle: 'none' }}
                >
                    {users.map((user) => {
                        const isFollowed = followedLogins.includes(user.login);
                        const isPending = pendingLogins.includes(user.login);

                        return (
                            <Stack
                                key={user.id}
                                component="li"
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                                spacing={2}
                                px={2.5}
                                py={2}
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={2}
                                    minWidth={0}
                                >
                                    <UserAvatar
                                        src={user.avatarUrl}
                                        alt={user.login}
                                    />
                                    <Stack minWidth={0}>
                                        <Typography variant="subtitle1" noWrap>
                                            {user.login}
                                        </Typography>
                                        <ProfileLink
                                            to={`${ROUTES.USER_INFO}/${encodeURIComponent(user.login)}`}
                                            aria-label={`View ${user.login}'s profile`}
                                        >
                                            profile
                                        </ProfileLink>
                                    </Stack>
                                </Stack>

                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={1}
                                    flexShrink={0}
                                >
                                    <Button
                                        variant={
                                            isFollowed
                                                ? 'contained'
                                                : 'outlined'
                                        }
                                        color={
                                            isFollowed ? 'primary' : 'inherit'
                                        }
                                        size="small"
                                        disabled={isPending}
                                        onClick={() =>
                                            onToggleFollow(user.login)
                                        }
                                        startIcon={
                                            isPending ? (
                                                <CircularProgress
                                                    size="1em"
                                                    color="inherit"
                                                />
                                            ) : undefined
                                        }
                                    >
                                        {isFollowed ? 'Following' : 'Follow'}
                                    </Button>

                                    <IconButton
                                        size="small"
                                        aria-label={`Dismiss ${user.login}`}
                                        onClick={() => onDismiss(user.id)}
                                    >
                                        <CloseIcon fontSize="small" />
                                    </IconButton>
                                </Stack>
                            </Stack>
                        );
                    })}
                </Stack>
            )}
        </CardRoot>
    </Stack>
);

import { PageSection } from '@layouts';

import CloseIcon from '@mui/icons-material/Close';
import {
    Alert,
    Button,
    CircularProgress,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material';

import { getUserDetailRoute } from '@constant';

import {
    SUGGESTIONS_CARD,
    SUGGESTIONS_CARD_ARIA,
} from './suggestionsCard.constants';
import {
    CardRoot,
    SuggestionList,
    UserAvatar,
    UsernameLink,
} from './suggestionsCard.styles';
import type { SuggestionsCardProps } from './suggestionsCard.types';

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
    <PageSection
        component="section"
        spacing={4}
        aria-label={SUGGESTIONS_CARD_ARIA.SECTION_LABEL}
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
                    {SUGGESTIONS_CARD.TITLE}
                </Typography>

                <Button
                    variant="outlined"
                    color="inherit"
                    size="small"
                    onClick={onRefresh}
                    disabled={isLoading}
                >
                    {SUGGESTIONS_CARD.REFRESH}
                </Button>
            </Stack>

            <Divider />

            {isLoading ? (
                <Stack
                    alignItems="center"
                    justifyContent="center"
                    py={6}
                    role="status"
                    aria-label={SUGGESTIONS_CARD_ARIA.LOADING}
                >
                    <CircularProgress color="secondary" />
                </Stack>
            ) : users.length === 0 ? (
                <Typography
                    variant="body2"
                    color="text.secondary"
                    textAlign="center"
                    px={2.5}
                    py={4}
                    role="status"
                >
                    {SUGGESTIONS_CARD.EMPTY}
                </Typography>
            ) : (
                <SuggestionList component="ul" divider={<Divider />}>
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
                                    <UserAvatar src={user.avatarUrl} alt="" />
                                    <UsernameLink
                                        to={getUserDetailRoute(user.login)}
                                    >
                                        <Typography
                                            variant="subtitle1"
                                            color="inherit"
                                            noWrap
                                        >
                                            {user.login}
                                        </Typography>
                                    </UsernameLink>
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
                                        {isFollowed
                                            ? SUGGESTIONS_CARD.FOLLOWING
                                            : SUGGESTIONS_CARD.FOLLOW}
                                    </Button>

                                    <IconButton
                                        size="small"
                                        aria-label={SUGGESTIONS_CARD_ARIA.DISMISS(
                                            user.login,
                                        )}
                                        onClick={() => onDismiss(user.id)}
                                    >
                                        <CloseIcon fontSize="small" />
                                    </IconButton>
                                </Stack>
                            </Stack>
                        );
                    })}
                </SuggestionList>
            )}
        </CardRoot>
    </PageSection>
);

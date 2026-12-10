import CloseIcon from '@mui/icons-material/Close';
import { CircularProgress, IconButton, Typography } from '@mui/material';

import { getUserDetailRoute } from '@constant';

import { UserAvatar } from '../userAvatar';

import {
    SUGGESTIONS_CARD,
    SUGGESTIONS_CARD_ARIA,
} from './SuggestionsCard.constants';
import {
    CardRow,
    FollowButton,
    InlineGroup,
    UsernameLink,
} from './SuggestionsCard.styles';
import type { SuggestionRowProps } from './SuggestionsCard.types';

/**
 * Presentational row displaying a single suggested user with follow and dismiss actions.
 */
export const SuggestionRow = ({
    user,
    isFollowed,
    isPending,
    onDismiss,
    onToggleFollow,
}: SuggestionRowProps) => (
    <CardRow component="li">
        <InlineGroup gap={2} minWidth={0}>
            <UserAvatar src={user.avatarUrl} alt="" size={48} />
            <UsernameLink to={getUserDetailRoute(user.login)}>
                <Typography variant="subtitle1" color="inherit" noWrap>
                    {user.login}
                </Typography>
            </UsernameLink>
        </InlineGroup>

        <InlineGroup gap={1.5} flexShrink={0}>
            <FollowButton
                variant={isFollowed ? 'contained' : 'outlined'}
                color={isFollowed ? 'primary' : 'inherit'}
                disabled={isPending}
                aria-label={
                    isFollowed
                        ? SUGGESTIONS_CARD_ARIA.UNFOLLOW(user.login)
                        : SUGGESTIONS_CARD_ARIA.FOLLOW(user.login)
                }
                onClick={() => onToggleFollow(user.login)}
                startIcon={
                    isPending ? (
                        <CircularProgress size="1em" color="inherit" />
                    ) : undefined
                }
            >
                {isFollowed
                    ? SUGGESTIONS_CARD.UNFOLLOW
                    : SUGGESTIONS_CARD.FOLLOW}
            </FollowButton>

            <IconButton
                aria-label={SUGGESTIONS_CARD_ARIA.DISMISS(user.login)}
                onClick={() => onDismiss(user.id)}
            >
                <CloseIcon fontSize="small" />
            </IconButton>
        </InlineGroup>
    </CardRow>
);

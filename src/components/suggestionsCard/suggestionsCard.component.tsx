import {
    Button,
    CircularProgress,
    Divider,
    Stack,
    Typography,
} from '@mui/material';

import {
    SUGGESTIONS_CARD,
    SUGGESTIONS_CARD_ARIA,
} from './suggestionsCard.constants';
import { CardRoot, CardRow, SuggestionList } from './suggestionsCard.styles';
import type { SuggestionsCardProps } from './suggestionsCard.types';
import { SuggestionRow } from './suggestionsRow.component';

/**
 * Presentational card displaying suggested users to follow.
 */
export const SuggestionsCard = ({
    users,
    isLoading,
    followedLogins,
    pendingLogins,
    onRefresh,
    onDismiss,
    onToggleFollow,
}: SuggestionsCardProps) => (
    <CardRoot elevation={0}>
        <CardRow>
            <Typography variant="h2" component="h1">
                {SUGGESTIONS_CARD.TITLE}
            </Typography>

            <Button
                variant="outlined"
                color="inherit"
                onClick={onRefresh}
                disabled={isLoading}
            >
                {SUGGESTIONS_CARD.REFRESH}
            </Button>
        </CardRow>

        <Divider />

        {isLoading ? (
            <Stack
                alignItems="center"
                justifyContent="center"
                py={8}
                role="status"
                aria-label={SUGGESTIONS_CARD_ARIA.LOADING}
            >
                <CircularProgress color="secondary" />
            </Stack>
        ) : users.length === 0 ? (
            <Typography
                variant="body1"
                color="text.secondary"
                textAlign="center"
                px={3}
                py={6}
                role="status"
            >
                {SUGGESTIONS_CARD.EMPTY}
            </Typography>
        ) : (
            <SuggestionList
                component="ul"
                divider={<Divider />}
                aria-label={SUGGESTIONS_CARD_ARIA.SECTION_LABEL}
            >
                {users.map((user) => (
                    <SuggestionRow
                        key={user.id}
                        user={user}
                        isFollowed={followedLogins.includes(user.login)}
                        isPending={pendingLogins.includes(user.login)}
                        onDismiss={onDismiss}
                        onToggleFollow={onToggleFollow}
                    />
                ))}
            </SuggestionList>
        )}
    </CardRoot>
);

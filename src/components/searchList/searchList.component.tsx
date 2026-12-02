import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Button, CircularProgress, Typography } from '@mui/material';

import { APP_CONFIG, getUserDetailRoute } from '@constant';

import {
    ListContainer,
    LoadingOverlay,
    PaginationBar,
    ResultRow,
    ResultsWrapper,
    StatusBox,
    UserAvatar,
    UserGroup,
    UsernameText,
} from './searchList.styles';

import type { SearchUserItem } from '@types';

export interface SearchResultListProps {
    users: SearchUserItem[];
    totalCount: number;
    query: string;
    isLoading: boolean;
    hasSearched: boolean;
    currentPage: number;
    totalPages: number;
    onPrevPage: () => void;
    onNextPage: () => void;
}

export const SearchResultList = ({
    users,
    totalCount,
    query,
    isLoading,
    hasSearched,
    currentPage,
    totalPages,
    onPrevPage,
    onNextPage,
}: SearchResultListProps) => {
    if (isLoading && users.length === 0) {
        return (
            <ResultsWrapper>
                <StatusBox role="status" aria-label="Loading users">
                    <CircularProgress color="secondary" />
                </StatusBox>
            </ResultsWrapper>
        );
    }

    if (!hasSearched) {
        return null;
    }

    if (users.length === 0) {
        return (
            <ResultsWrapper>
                <StatusBox role="status">
                    <Typography variant="subtitle1">
                        No users found for &ldquo;{query}&rdquo;
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Try a different username.
                    </Typography>
                </StatusBox>
            </ResultsWrapper>
        );
    }

    const accessibleCount = Math.min(totalCount, APP_CONFIG.SEARCH_MAX_RESULTS);
    const isCapped = totalCount > APP_CONFIG.SEARCH_MAX_RESULTS;

    return (
        <ResultsWrapper>
            <Typography variant="body2" color="text.secondary" role="status">
                {accessibleCount.toLocaleString()}
                {isCapped ? '+' : ''} {accessibleCount === 1 ? 'user' : 'users'}
            </Typography>

            <ListContainer isLoading={isLoading} aria-busy={isLoading}>
                {isLoading && (
                    <LoadingOverlay role="status" aria-label="Loading page">
                        <CircularProgress color="secondary" />
                    </LoadingOverlay>
                )}

                {users.map((user) => (
                    <ResultRow
                        key={user.id}
                        to={getUserDetailRoute(user.login)}
                    >
                        <UserGroup>
                            <UserAvatar src={user.avatarUrl} alt="" />
                            <UsernameText variant="subtitle1">
                                {user.login}
                            </UsernameText>
                        </UserGroup>
                        <ChevronRightIcon aria-hidden="true" />
                    </ResultRow>
                ))}
            </ListContainer>

            {totalPages > 1 && (
                <PaginationBar aria-label="Search results pagination">
                    <Button
                        variant="outlined"
                        color="secondary"
                        startIcon={<ChevronLeftIcon />}
                        onClick={onPrevPage}
                        disabled={isLoading || currentPage <= 1}
                    >
                        Prev
                    </Button>
                    <Typography variant="body2" color="text.secondary">
                        Page {currentPage} of {totalPages}
                    </Typography>
                    <Button
                        variant="outlined"
                        color="secondary"
                        endIcon={<ChevronRightIcon />}
                        onClick={onNextPage}
                        disabled={isLoading || currentPage >= totalPages}
                    >
                        Next
                    </Button>
                </PaginationBar>
            )}
        </ResultsWrapper>
    );
};

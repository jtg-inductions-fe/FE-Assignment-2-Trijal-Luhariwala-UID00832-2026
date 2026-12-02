import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Button, CircularProgress, Typography } from '@mui/material';

import { getUserDetailRoute } from '@constant';

import {
    ListContainer,
    ListWrapper,
    LoadingOverlay,
    PaginationBar,
    StatusBox,
    UserAvatar,
    UserGroup,
    UsernameText,
} from './userList.styles';
import type { SearchResultListProps } from './searchList.types';

/**
 * Reusable paginated list of GitHub user rows linking to each user's detail page.
 */
export const UserList = ({
    users,
    isLoading,
    currentPage,
    totalPages,
    headerText,
    emptyTitle,
    emptySubtitle,
    paginationLabel = 'Pagination',
    onPrevPage,
    onNextPage,
}: UserListProps) => {
    if (isLoading && users.length === 0) {
        return (
            <ListWrapper>
                <StatusBox role="status" aria-label="Loading users">
                    <CircularProgress color="secondary" />
                </StatusBox>
            </ListWrapper>
        );
    }

    if (users.length === 0) {
        return (
            <ListWrapper>
                <StatusBox>
                    <Typography variant="subtitle1">{emptyTitle}</Typography>
                    {emptySubtitle && (
                        <Typography variant="body2" color="text.secondary">
                            {emptySubtitle}
                        </Typography>
                    )}
                </StatusBox>
            </ListWrapper>
        );
    }

    return (
        <ListWrapper>
            {headerText && (
                <Typography variant="body2" color="text.secondary">
                    {headerText}
                </Typography>
            )}

            <ListContainer isLoading={isLoading} aria-busy={isLoading}>
                {isLoading && (
                    <LoadingOverlay role="status" aria-label="Loading page">
                        <CircularProgress color="secondary" />
                    </LoadingOverlay>
                )}

                {users.map((user) => (
                    <UserRow key={user.id} to={getUserDetailRoute(user.login)}>
                        <UserGroup>
                            <UserAvatar src={user.avatarUrl} alt="" />
                            <UsernameText variant="subtitle1">
                                {user.login}
                            </UsernameText>
                        </UserGroup>
                        <ChevronRightIcon aria-hidden="true" />
                    </UserRow>
                ))}
            </ListContainer>

            {totalPages > 1 && (
                <PaginationBar aria-label={paginationLabel}>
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
        </ListWrapper>
    );
};

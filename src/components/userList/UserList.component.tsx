import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Button, CircularProgress, Typography } from '@mui/material';

import { getUserDetailRoute } from '@constant';

import { USER_LIST, USER_LIST_ARIA } from './UserList.constants';
import {
    ListContainer,
    ListWrapper,
    LoadingOverlay,
    PaginationBar,
    StatusBox,
    UserAvatar,
    UserGroup,
    UsernameText,
    UserRow,
} from './UserList.styles';
import type { UserListProps } from './UserList.types';

/**
 * Reusable paginated list of GitHub user rows linking user's detail page.
 */
export const UserList = ({
    users,
    isLoading,
    currentPage,
    totalPages,
    headerText,
    emptyTitle,
    emptySubtitle,
    paginationLabel = USER_LIST.PAGINATION,
    onPrevPage,
    onNextPage,
}: UserListProps) => {
    if (isLoading && users.length === 0) {
        return (
            <ListWrapper>
                <StatusBox
                    role="status"
                    aria-label={USER_LIST_ARIA.LOADING_USER}
                >
                    <CircularProgress color="secondary" />
                </StatusBox>
            </ListWrapper>
        );
    }

    if (users.length === 0) {
        return (
            <ListWrapper>
                <StatusBox role="status">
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
                <Typography
                    variant="body2"
                    color="text.secondary"
                    role="status"
                >
                    {headerText}
                </Typography>
            )}

            <ListContainer isLoading={isLoading} aria-busy={isLoading}>
                {isLoading && (
                    <LoadingOverlay
                        role="status"
                        aria-label={USER_LIST_ARIA.LOADING_PAGE}
                    >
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
                        {USER_LIST.PREV}
                    </Button>
                    <Typography variant="body2" color="text.secondary">
                        {USER_LIST.PAGE_NUMBER(currentPage, totalPages)}
                    </Typography>
                    <Button
                        variant="outlined"
                        color="secondary"
                        endIcon={<ChevronRightIcon />}
                        onClick={onNextPage}
                        disabled={isLoading || currentPage >= totalPages}
                    >
                        {USER_LIST.NEXT}
                    </Button>
                </PaginationBar>
            )}
        </ListWrapper>
    );
};

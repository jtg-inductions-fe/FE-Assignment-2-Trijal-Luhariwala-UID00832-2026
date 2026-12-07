import { PageSection } from '@layouts';

import { Alert, Typography } from '@mui/material';

import { SearchBox, UserList } from '@components';
import { APP_CONFIG } from '@constant';
import { useUserSearch } from '@hooks';
import { formatUserCount } from '@utils';

import { SEARCH_ARIA, SEARCH_RESULT } from './userSearch.constants';

/**
 * Container for Github user search with search box and users list.
 *
 * Hook: Uses useUserSearch to manage search query, results, pagination, loading, validation, and error state.
 * Renders: Search section with SearchBox, short-query status hint, error Alert, and UserList.
 */
export const UserSearchContainer = () => {
    const {
        inputValue,
        query,
        items,
        totalCount,
        currentPage,
        totalPages,
        hasSearched,
        isLoading,
        error,
        isQueryTooShort,
        handleInputChange,
        handleClear,
        handleSubmit,
        handlePageChange,
    } = useUserSearch();

    const headerText = formatUserCount(
        totalCount,
        SEARCH_RESULT.USER,
        SEARCH_RESULT.USERS,
    );

    return (
        <PageSection
            component="section"
            spacing={6}
            aria-label={SEARCH_ARIA.GITHUB_SEARCH}
        >
            <SearchBox
                value={inputValue}
                onChange={handleInputChange}
                onClear={handleClear}
                onSubmit={handleSubmit}
            />

            {isQueryTooShort && (
                <Typography
                    variant="body2"
                    color="text.secondary"
                    role="status"
                >
                    {SEARCH_RESULT.MIN_LENGTH_TEXT(
                        APP_CONFIG.SEARCH_MIN_LENGTH,
                    )}
                </Typography>
            )}

            {error && (
                <Alert severity="error" variant="outlined">
                    {error}
                </Alert>
            )}

            {(isLoading || hasSearched) && (
                <UserList
                    users={items}
                    isLoading={isLoading}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    headerText={headerText}
                    emptyTitle={SEARCH_RESULT.USERNAME_NOT_FOUND(query)}
                    emptySubtitle={SEARCH_RESULT.NOT_FOUND_SUBTITLE}
                    paginationLabel={SEARCH_RESULT.PAGINATION_LABEL}
                    onPrevPage={() => handlePageChange(currentPage - 1)}
                    onNextPage={() => handlePageChange(currentPage + 1)}
                />
            )}
        </PageSection>
    );
};

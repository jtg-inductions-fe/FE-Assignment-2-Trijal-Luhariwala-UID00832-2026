import { Alert, Stack, Typography } from '@mui/material';

import { SearchBox, SearchResultList } from '@components';
import { APP_CONFIG } from '@constant';
import { useUserSearch } from '@hooks';

/**
 * Container for Github user search with search box and results list.
 *
 * Hook: Uses useUserSearch to manage search query, results, pagination, loading, validation, and error state.
 * Handlers: handleInputChange, handleClear, handleSubmit, handlePageChange wired page actions.
 * Renders: Search section with <SearchBox />, short-query status hint, error <Alert />, and <SearchResultList />.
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

    return (
        <Stack
            component="section"
            spacing={6}
            width="100%"
            mx="auto"
            sx={({ mixins }) => ({ maxWidth: mixins.toRem(640) })}
            aria-label="GitHub user search"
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
                    Type at least {APP_CONFIG.SEARCH_MIN_LENGTH} characters to
                    search.
                </Typography>
            )}

            {error && (
                <Alert severity="error" variant="outlined">
                    {error}
                </Alert>
            )}

            <SearchResultList
                users={items}
                totalCount={totalCount}
                query={query}
                isLoading={isLoading}
                hasSearched={hasSearched}
                currentPage={currentPage}
                totalPages={totalPages}
                onPrevPage={() => handlePageChange(currentPage - 1)}
                onNextPage={() => handlePageChange(currentPage + 1)}
            />
        </Stack>
    );
};

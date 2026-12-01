import { useCallback, useEffect, useRef, useState } from 'react';

import { Alert, Stack } from '@mui/material';

import { SearchBox, SearchResultList } from '@components';
import { APP_CONFIG } from '@constant';
import {
    clearSearch,
    searchGitHubUsers,
    selectSearchTotalPages,
    selectUserSearch,
    useAppDispatch,
    useAppSelector,
} from '@store';

export const UserSearchContainer = () => {
    const dispatch = useAppDispatch();
    const {
        query,
        items,
        totalCount,
        currentPage,
        hasSearched,
        isLoading,
        error,
    } = useAppSelector(selectUserSearch);
    const totalPages = useAppSelector(selectSearchTotalPages);

    const [inputValue, setInputValue] = useState(query);
    const activeRequestRef = useRef<{ abort: () => void } | null>(null);

    const abortActiveRequest = useCallback(() => {
        activeRequestRef.current?.abort();
        activeRequestRef.current = null;
    }, []);

    useEffect(() => abortActiveRequest, [abortActiveRequest]);

    useEffect(() => {
        const trimmed = inputValue.trim();

        if (!trimmed) {
            return;
        }

        if (trimmed === query && hasSearched) {
            return;
        }

        const timer = setTimeout(() => {
            abortActiveRequest();
            const request = dispatch(
                searchGitHubUsers({ query: trimmed, page: 1 }),
            );
            activeRequestRef.current = request;
        }, APP_CONFIG.SEARCH_DEBOUNCE_MS);

        return () => clearTimeout(timer);
    }, [abortActiveRequest, dispatch, hasSearched, inputValue, query]);

    const handleInputChange = (value: string) => {
        abortActiveRequest();
        setInputValue(value);

        if (!value.trim()) {
            dispatch(clearSearch());
        }
    };

    const handleClear = () => {
        abortActiveRequest();
        setInputValue('');
        dispatch(clearSearch());
    };

    const handlePageChange = (page: number) => {
        abortActiveRequest();
        const request = dispatch(searchGitHubUsers({ query, page }));
        activeRequestRef.current = request;
    };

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
            />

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

import { useCallback, useEffect, useRef, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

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

const parsePageParam = (value: string | null): number => {
    const parsed = Number(value);
    return parsed > 0 ? parsed : 1;
};

/**
 * Container managing debounced Github user search synced with URL query params.
 */
export const UserSearchContainer = () => {
    const dispatch = useAppDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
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

    const urlQuery = (searchParams.get('q') ?? '').trim();
    const urlPage = parsePageParam(searchParams.get('page'));

    const [inputValue, setInputValue] = useState(urlQuery);
    const activeRequestRef = useRef<{ abort: () => void } | null>(null);
    const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const latestSearchRef = useRef({ query, currentPage, hasSearched, error });
    useEffect(() => {
        latestSearchRef.current = { query, currentPage, hasSearched, error };
    }, [query, currentPage, hasSearched, error]);

    const abortActiveRequest = useCallback(() => {
        activeRequestRef.current?.abort();
        activeRequestRef.current = null;
    }, []);

    const clearDebounceTimer = useCallback(() => {
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
            debounceTimerRef.current = null;
        }
    }, []);

    const executeSearch = useCallback(
        (searchQuery: string, page: number) => {
            abortActiveRequest();
            const request = dispatch(
                searchGitHubUsers({ query: searchQuery, page }),
            );
            activeRequestRef.current = request;
        },
        [abortActiveRequest, dispatch],
    );

    const updateUrlParams = useCallback(
        (nextQuery: string, nextPage = 1, replace = false) => {
            if (!nextQuery) {
                setSearchParams({}, { replace });
                return;
            }

            const params: Record<string, string> = { q: nextQuery };
            if (nextPage > 1) {
                params.page = String(nextPage);
            }
            setSearchParams(params, { replace });
        },
        [setSearchParams],
    );

    useEffect(
        () => () => {
            clearDebounceTimer();
            abortActiveRequest();
        },
        [abortActiveRequest, clearDebounceTimer],
    );

    useEffect(() => {
        setInputValue((prev) => (prev.trim() === urlQuery ? prev : urlQuery));
    }, [urlQuery]);

    useEffect(() => {
        clearDebounceTimer();

        const trimmed = inputValue.trim();

        if (!trimmed || trimmed === urlQuery) {
            return;
        }

        debounceTimerRef.current = setTimeout(() => {
            debounceTimerRef.current = null;
            updateUrlParams(trimmed, 1, true);
        }, APP_CONFIG.SEARCH_DEBOUNCE_MS);

        return clearDebounceTimer;
    }, [clearDebounceTimer, inputValue, updateUrlParams, urlQuery]);

    useEffect(() => {
        const latest = latestSearchRef.current;

        if (!urlQuery) {
            abortActiveRequest();
            if (latest.hasSearched || latest.query || latest.error) {
                dispatch(clearSearch());
            }
            return;
        }

        if (
            urlQuery === latest.query &&
            urlPage === latest.currentPage &&
            latest.hasSearched &&
            !latest.error
        ) {
            return;
        }

        executeSearch(urlQuery, urlPage);
    }, [abortActiveRequest, dispatch, executeSearch, urlPage, urlQuery]);

    const handleInputChange = (value: string) => {
        clearDebounceTimer();
        abortActiveRequest();
        setInputValue(value);

        if (!value.trim()) {
            updateUrlParams('', 1, true);
            dispatch(clearSearch());
        }
    };

    const handleClear = () => {
        clearDebounceTimer();
        abortActiveRequest();
        setInputValue('');
        updateUrlParams('', 1, true);
        dispatch(clearSearch());
    };

    const handleSubmit = () => {
        clearDebounceTimer();
        const trimmed = inputValue.trim();

        if (!trimmed) {
            abortActiveRequest();
            updateUrlParams('', 1, true);
            dispatch(clearSearch());
            return;
        }

        if (trimmed !== urlQuery || urlPage !== 1) {
            updateUrlParams(trimmed, 1, false);
            return;
        }

        if (!isLoading) {
            executeSearch(trimmed, 1);
        }
    };

    const handlePageChange = (page: number) => {
        if (!urlQuery || page < 1) {
            return;
        }

        clearDebounceTimer();
        updateUrlParams(urlQuery, page, false);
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
                onSubmit={handleSubmit}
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

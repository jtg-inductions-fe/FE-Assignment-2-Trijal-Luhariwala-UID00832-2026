import { useCallback, useEffect, useRef, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import { APP_CONFIG } from '@constant';
import {
    clearSearch,
    searchGitHubUsers,
    selectSearchTotalPages,
    selectUserSearch,
    useAppDispatch,
    useAppSelector,
} from '@store';
import { parsePageParam } from '@utils';

import { useDebouncedValue } from './useDebouncedValue';

type UrlHistoryMode = 'push' | 'replace' | 'debounce';

/**
 * Manages GitHub user search state, query params, and pagination.
 * @returns Search results, loading or error state, and input/pagination handlers.
 */
export const useUserSearch = () => {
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
    const currentUrlKey = `${urlQuery}\0${urlPage}`;

    const [inputValue, setInputValue] = useState(urlQuery);
    const [retryCount, setRetryCount] = useState(0);
    const isUserTypingRef = useRef(false);
    const canReplaceRef = useRef(false);
    const pendingUrlKeyRef = useRef<string | null>(null);

    const debouncedInput = useDebouncedValue(
        inputValue,
        APP_CONFIG.SEARCH_DEBOUNCE_MS,
    );

    const trimmedInput = inputValue.trim();
    const isQueryTooShort =
        trimmedInput.length > 0 &&
        trimmedInput.length < APP_CONFIG.SEARCH_MIN_LENGTH;

    const syncUrl = useCallback(
        (
            nextQuery: string,
            nextPage = 1,
            mode: UrlHistoryMode = 'push',
        ): boolean => {
            const normalizedPage = nextQuery ? nextPage : 1;
            const nextUrlKey = `${nextQuery}\0${normalizedPage}`;
            const replace =
                mode === 'debounce'
                    ? canReplaceRef.current
                    : mode === 'replace';

            isUserTypingRef.current = false;

            if (nextUrlKey === currentUrlKey) {
                if (mode !== 'debounce') {
                    canReplaceRef.current = false;
                }
                return false;
            }

            canReplaceRef.current = mode === 'debounce';
            pendingUrlKeyRef.current = nextUrlKey;

            if (!nextQuery) {
                setSearchParams({}, { replace });
                return true;
            }

            const params: Record<string, string> = { q: nextQuery };
            if (nextPage > 1) {
                params.page = String(nextPage);
            }
            setSearchParams(params, { replace });
            return true;
        },
        [currentUrlKey, setSearchParams],
    );

    useEffect(() => {
        if (pendingUrlKeyRef.current === currentUrlKey) {
            pendingUrlKeyRef.current = null;
            return;
        }

        pendingUrlKeyRef.current = null;
        isUserTypingRef.current = false;
        canReplaceRef.current = false;
        setInputValue(urlQuery);
    }, [currentUrlKey, urlQuery]);

    useEffect(() => {
        if (!isUserTypingRef.current) {
            return;
        }

        const debouncedTrimmed = debouncedInput.trim();

        if (debouncedTrimmed !== trimmedInput) {
            return;
        }

        if (
            debouncedTrimmed.length < APP_CONFIG.SEARCH_MIN_LENGTH ||
            debouncedTrimmed === urlQuery
        ) {
            return;
        }

        syncUrl(debouncedTrimmed, 1, 'debounce');
    }, [debouncedInput, syncUrl, trimmedInput, urlQuery]);

    useEffect(() => {
        if (urlQuery.length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            dispatch(clearSearch());
            return;
        }

        const request = dispatch(
            searchGitHubUsers({ query: urlQuery, page: urlPage }),
        );

        return () => {
            request.abort();
        };
    }, [dispatch, retryCount, urlPage, urlQuery]);

    const handleInputChange = (value: string) => {
        setInputValue(value);

        if (value.trim().length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            syncUrl('', 1, 'replace');
            dispatch(clearSearch());
            return;
        }

        isUserTypingRef.current = true;
    };

    const handleClear = () => {
        setInputValue('');
        syncUrl('', 1, 'replace');
        dispatch(clearSearch());
    };

    const handleSubmit = () => {
        if (trimmedInput.length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            syncUrl('', 1, 'replace');
            dispatch(clearSearch());
            return;
        }

        const didNavigate = syncUrl(trimmedInput, 1, 'push');
        if (!didNavigate && error && !isLoading) {
            setRetryCount((count) => count + 1);
        }
    };

    const handlePageChange = (page: number) => {
        if (urlQuery.length < APP_CONFIG.SEARCH_MIN_LENGTH || page < 1) {
            return;
        }

        syncUrl(urlQuery, page, 'push');
    };

    return {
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
    };
};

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

/**
 * Manages Github user search state, query params, and pagination.
 * @returns Search results, loading or error state, and input/pagination handler.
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

    const [inputValue, setInputValue] = useState(urlQuery);
    const [retryCount, setRetryCount] = useState(0);
    const isUserTypingRef = useRef(false);
    const canReplaceRef = useRef(false);

    const debouncedInput = useDebouncedValue(
        inputValue,
        APP_CONFIG.SEARCH_DEBOUNCE_MS,
    );

    const trimmedInput = inputValue.trim();
    const isQueryTooShort =
        trimmedInput.length > 0 &&
        trimmedInput.length < APP_CONFIG.SEARCH_MIN_LENGTH;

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

    useEffect(() => {
        isUserTypingRef.current = false;
        setInputValue((prev) => {
            const trimmedPrev = prev.trim();
            if (trimmedPrev === urlQuery) {
                return prev;
            }
            if (
                !urlQuery &&
                trimmedPrev.length > 0 &&
                trimmedPrev.length < APP_CONFIG.SEARCH_MIN_LENGTH
            ) {
                return prev;
            }
            return urlQuery;
        });
    }, [urlQuery]);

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

        isUserTypingRef.current = false;
        updateUrlParams(debouncedTrimmed, 1, canReplaceRef.current);
        canReplaceRef.current = true;
    }, [debouncedInput, trimmedInput, updateUrlParams, urlQuery]);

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
        isUserTypingRef.current = true;
        setInputValue(value);

        if (value.trim().length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            if (urlQuery) {
                updateUrlParams('', 1, true);
                canReplaceRef.current = false;
            }
            dispatch(clearSearch());
        }
    };

    const handleClear = () => {
        isUserTypingRef.current = false;
        canReplaceRef.current = false;
        setInputValue('');
        if (urlQuery) {
            updateUrlParams('', 1, true);
        }
        dispatch(clearSearch());
    };

    const handleSubmit = () => {
        isUserTypingRef.current = false;

        if (trimmedInput.length < APP_CONFIG.SEARCH_MIN_LENGTH) {
            if (urlQuery) {
                updateUrlParams('', 1, true);
                canReplaceRef.current = false;
            }
            dispatch(clearSearch());
            return;
        }

        if (trimmedInput !== urlQuery || urlPage !== 1) {
            updateUrlParams(trimmedInput, 1, false);
            canReplaceRef.current = false;
            return;
        }

        canReplaceRef.current = false;

        if (error && !isLoading) {
            setRetryCount((count) => count + 1);
        }
    };

    const handlePageChange = (page: number) => {
        if (urlQuery.length < APP_CONFIG.SEARCH_MIN_LENGTH || page < 1) {
            return;
        }

        isUserTypingRef.current = false;
        canReplaceRef.current = false;
        updateUrlParams(urlQuery, page, false);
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

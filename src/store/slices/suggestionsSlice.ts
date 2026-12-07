import {
    createAsyncThunk,
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';

import { APP_CONFIG, ERROR_MESSAGES } from '@constant';
import { getErrorMessage, getUserSuggestions } from '@services';
import { getRandomSinceId } from '@utils';

import { logout } from './authSlice';
import { toggleFollowUser } from './userSlice';

import type { UserSummary } from '@types';

interface SuggestionsState {
    visibleUsers: UserSummary[];
    pool: UserSummary[];
    seenIds: number[];
    followedLogins: string[];
    pendingLogins: string[];
    hasInitialized: boolean;
    isLoading: boolean;
    isRefilling: boolean;
    pendingRefresh: boolean;
    error: string | null;
}

interface FetchSuggestionsArgs {
    background: boolean;
}

interface FetchSuggestionsResult {
    users: UserSummary[];
    currentLogin: string;
}

interface SuggestionsThunkState {
    auth: { user: { login: string } | null };
    suggestions: SuggestionsState;
}

const initialState: SuggestionsState = {
    visibleUsers: [],
    pool: [],
    seenIds: [],
    followedLogins: [],
    pendingLogins: [],
    hasInitialized: false,
    isLoading: false,
    isRefilling: false,
    pendingRefresh: false,
    error: null,
};

/**
 * Fetches a random batch of GitHub users to populate or refill the suggestions pool.Skips when another request is already in flight.
 */
export const fetchSuggestionsBatch = createAsyncThunk<
    FetchSuggestionsResult,
    FetchSuggestionsArgs,
    { state: SuggestionsThunkState; rejectValue: string }
>(
    'suggestions/fetchBatch',
    async (_, { getState, rejectWithValue, signal }) => {
        try {
            const currentLogin =
                getState().auth.user?.login.toLowerCase() ?? '';
            const users = await getUserSuggestions(getRandomSinceId(), signal);
            return { users, currentLogin };
        } catch (err) {
            return rejectWithValue(getErrorMessage(err));
        }
    },
    {
        condition: (_, { getState }) => !getState().suggestions.isRefilling,
    },
);

const suggestionsSlice = createSlice({
    name: 'suggestions',
    initialState,
    reducers: {
        refreshSuggestions(state) {
            state.error = null;

            if (state.pool.length >= APP_CONFIG.SUGGESTIONS_VISIBLE) {
                state.visibleUsers = state.pool.splice(
                    0,
                    APP_CONFIG.SUGGESTIONS_VISIBLE,
                );
                state.pendingRefresh = false;
                state.isLoading = false;
            } else {
                state.pendingRefresh = true;
                state.isLoading = true;
            }
        },
        dismissSuggestion(state, action: PayloadAction<number>) {
            const targetIndex = state.visibleUsers.findIndex(
                (user) => user.id === action.payload,
            );

            if (targetIndex === -1) {
                return;
            }

            state.error = null;

            if (state.pool.length > 0) {
                const replacement = state.pool.shift();
                if (replacement) {
                    state.visibleUsers[targetIndex] = replacement;
                }
            } else {
                state.visibleUsers.splice(targetIndex, 1);
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSuggestionsBatch.pending, (state, action) => {
                state.hasInitialized = true;
                state.isRefilling = true;

                if (!action.meta.arg.background) {
                    state.error = null;

                    if (
                        state.visibleUsers.length === 0 ||
                        state.pendingRefresh
                    ) {
                        state.isLoading = true;
                    }
                }
            })
            .addCase(fetchSuggestionsBatch.fulfilled, (state, action) => {
                if (!state.isRefilling) {
                    return;
                }

                const { users, currentLogin } = action.payload;
                const seenSet = new Set(state.seenIds);

                for (const item of users) {
                    if (
                        item.login.toLowerCase() === currentLogin ||
                        seenSet.has(item.id)
                    ) {
                        continue;
                    }

                    seenSet.add(item.id);
                    state.seenIds.push(item.id);
                    state.pool.push(item);
                }

                if (state.pendingRefresh) {
                    state.visibleUsers = state.pool.splice(
                        0,
                        APP_CONFIG.SUGGESTIONS_VISIBLE,
                    );
                    state.pendingRefresh = false;
                } else if (
                    state.visibleUsers.length < APP_CONFIG.SUGGESTIONS_VISIBLE
                ) {
                    const needed =
                        APP_CONFIG.SUGGESTIONS_VISIBLE -
                        state.visibleUsers.length;
                    state.visibleUsers.push(...state.pool.splice(0, needed));
                }

                state.isLoading = false;
                state.isRefilling = false;
            })
            .addCase(fetchSuggestionsBatch.rejected, (state, action) => {
                if (!state.isRefilling) {
                    return;
                }

                const isForeground =
                    !action.meta.arg.background ||
                    state.pendingRefresh ||
                    state.visibleUsers.length < APP_CONFIG.SUGGESTIONS_VISIBLE;

                state.isLoading = false;
                state.isRefilling = false;
                state.pendingRefresh = false;

                if (isForeground && !action.meta.aborted) {
                    state.error = action.payload ?? ERROR_MESSAGES.GENERIC;
                }
            })
            .addCase(toggleFollowUser.pending, (state, action) => {
                const { username } = action.meta.arg;
                state.error = null;

                if (!state.pendingLogins.includes(username)) {
                    state.pendingLogins.push(username);
                }
            })
            .addCase(toggleFollowUser.fulfilled, (state, action) => {
                const { username, isFollowing } = action.meta.arg;
                state.pendingLogins = state.pendingLogins.filter(
                    (login) => login !== username,
                );

                const nextFollowed =
                    typeof action.payload === 'boolean'
                        ? action.payload
                        : !isFollowing;

                if (nextFollowed) {
                    if (!state.followedLogins.includes(username)) {
                        state.followedLogins.push(username);
                    }
                } else {
                    state.followedLogins = state.followedLogins.filter(
                        (login) => login !== username,
                    );
                }
            })
            .addCase(toggleFollowUser.rejected, (state, action) => {
                const { username } = action.meta.arg;
                state.pendingLogins = state.pendingLogins.filter(
                    (login) => login !== username,
                );

                if (!action.meta.aborted) {
                    state.error = action.payload ?? ERROR_MESSAGES.GENERIC;
                }
            })
            .addCase(logout, () => initialState);
    },
});

export const { refreshSuggestions, dismissSuggestion } =
    suggestionsSlice.actions;

export const suggestionsReducer = suggestionsSlice.reducer;

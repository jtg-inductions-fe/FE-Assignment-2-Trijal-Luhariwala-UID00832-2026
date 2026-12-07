import type { RootState } from '../index';

export const selectVisibleSuggestions = (state: RootState) =>
    state.suggestions.visibleUsers;

export const selectSuggestionsLoading = (state: RootState) =>
    state.suggestions.isLoading;

export const selectSuggestionsError = (state: RootState) =>
    state.suggestions.error;

export const selectSuggestionsInitialized = (state: RootState) =>
    state.suggestions.hasInitialized;

export const selectFollowedLogins = (state: RootState) =>
    state.suggestions.followedLogins;

export const selectPendingLogins = (state: RootState) =>
    state.suggestions.pendingLogins;

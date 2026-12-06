import type { RootState } from '../index';

export const selectAuthToken = (state: RootState) => state.auth.token;
export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) =>
    Boolean(state.auth.token);
export const selectIsLoggingOut = (state: RootState) => state.auth.isLoggingOut;
export const selectIsProfileLoading = (state: RootState) =>
    state.auth.isProfileLoading;
export const selectProfileError = (state: RootState) => state.auth.profileError;

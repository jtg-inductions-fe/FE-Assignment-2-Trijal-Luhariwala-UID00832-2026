import { configureStore } from '@reduxjs/toolkit';

import { ERROR_MESSAGES, STORAGE_KEYS } from '@constant';
import { ApiError, fetchAuthenticatedUser } from '@services';
import {
    authReducer,
    type AuthState,
    clearLoggingOut,
    clearProfileError,
    logout,
    refreshAuthUser,
    setCredentials,
} from '@store';

import type { User } from '@types';

vi.mock('@services', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@services')>();
    return {
        ...actual,
        fetchAuthenticatedUser: vi.fn(),
    };
});

const mockFetchUser = vi.mocked(fetchAuthenticatedUser);

const fakeUser: User = {
    id: 1,
    login: 'octocat',
    name: 'Octocat',
    avatarUrl: 'https://avatars.githubusercontent.com/u/1',
    profileUrl: 'https://github.com/octocat',
    bio: null,
    location: null,
    blog: '',
    email: null,
    createdAt: '2020-01-01T00:00:00Z',
    followers: 10,
    following: 5,
    publicRepos: 2,
};

const baseState: AuthState = {
    token: null,
    user: null,
    isLoggingOut: false,
    isProfileLoading: false,
    profileError: null,
    profileRequestId: null,
};

const makeStore = (overrides?: Partial<AuthState>) =>
    configureStore({
        reducer: { auth: authReducer },
        preloadedState: {
            auth: { ...baseState, ...overrides },
        },
    });

describe('authSlice', () => {
    beforeEach(() => {
        localStorage.clear();
        mockFetchUser.mockReset();
    });

    describe('initial state', () => {
        afterEach(() => {
            vi.resetModules();
        });

        it('starts empty when storage is empty', async () => {
            vi.resetModules();
            const { authReducer: reducer } = await import(
                '../src/store/slices/authSlice'
            );

            const state = reducer(undefined, { type: '@@INIT' });

            expect(state.token).toBeNull();
            expect(state.user).toBeNull();
        });

        it('loads saved token and user from storage', async () => {
            localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, 'token-123');
            localStorage.setItem(
                STORAGE_KEYS.AUTH_USER,
                JSON.stringify(fakeUser),
            );

            vi.resetModules();
            const { authReducer: reducer } = await import(
                '../src/store/slices/authSlice'
            );

            const state = reducer(undefined, { type: '@@INIT' });

            expect(state.token).toBe('token-123');
            expect(state.user).toEqual(fakeUser);
        });

        it('clears invalid user JSON from storage', async () => {
            localStorage.setItem(STORAGE_KEYS.AUTH_USER, 'bad-json');

            vi.resetModules();
            const { authReducer: reducer } = await import(
                '../src/store/slices/authSlice'
            );

            const state = reducer(undefined, { type: '@@INIT' });

            expect(state.user).toBeNull();
            expect(localStorage.getItem(STORAGE_KEYS.AUTH_USER)).toBeNull();
        });
    });

    describe('reducers', () => {
        it('saves credentials on login', () => {
            const store = makeStore({
                isLoggingOut: true,
                profileError: 'err',
            });

            store.dispatch(
                setCredentials({ token: 'token-123', user: fakeUser }),
            );

            expect(store.getState().auth).toMatchObject({
                token: 'token-123',
                user: fakeUser,
                isLoggingOut: false,
                profileError: null,
            });
        });

        it('resets auth state on logout', () => {
            const store = makeStore({
                token: 'token-123',
                user: fakeUser,
                isProfileLoading: true,
                profileError: 'err',
                profileRequestId: 'req-1',
            });

            store.dispatch(logout());

            expect(store.getState().auth).toEqual({
                ...baseState,
                isLoggingOut: true,
            });
        });

        it('resets isLoggingOut', () => {
            const store = makeStore({ isLoggingOut: true });
            store.dispatch(clearLoggingOut());
            expect(store.getState().auth.isLoggingOut).toBe(false);
        });

        it('clears profileError', () => {
            const store = makeStore({ profileError: 'something failed' });
            store.dispatch(clearProfileError());
            expect(store.getState().auth.profileError).toBeNull();
        });
    });

    describe('refreshAuthUser', () => {
        it('updates user on success', async () => {
            const updated = { ...fakeUser, name: 'New Name' };
            mockFetchUser.mockResolvedValueOnce(updated);

            const store = makeStore({ token: 'token-123', user: fakeUser });
            await store.dispatch(refreshAuthUser());

            expect(store.getState().auth.user).toEqual(updated);
            expect(store.getState().auth.isProfileLoading).toBe(false);
            expect(store.getState().auth.profileError).toBeNull();
        });

        it('stores ApiError message on failure', async () => {
            mockFetchUser.mockRejectedValueOnce(
                new ApiError('Unauthorized', 401),
            );

            const store = makeStore({ token: 'token-123' });
            await store.dispatch(refreshAuthUser());

            expect(store.getState().auth.profileError).toBe('Unauthorized');
            expect(store.getState().auth.isProfileLoading).toBe(false);
        });

        it('uses generic error for unknown failures', async () => {
            mockFetchUser.mockRejectedValueOnce(new Error('network error'));

            const store = makeStore({ token: 'token-123' });
            await store.dispatch(refreshAuthUser());

            expect(store.getState().auth.profileError).toBe(
                ERROR_MESSAGES.GENERIC,
            );
        });

        it('ignores stale responses', () => {
            const state: AuthState = {
                ...baseState,
                user: fakeUser,
                isProfileLoading: true,
                profileRequestId: 'req-2',
            };

            const next = authReducer(
                state,
                refreshAuthUser.fulfilled(
                    { ...fakeUser, name: 'Old' },
                    'req-1',
                    undefined,
                ),
            );

            expect(next.user).toEqual(fakeUser);
            expect(next.isProfileLoading).toBe(true);
        });

        it('does not set error when aborted', () => {
            const state: AuthState = {
                ...baseState,
                isProfileLoading: true,
                profileRequestId: 'req-1',
            };

            const next = authReducer(state, {
                type: refreshAuthUser.rejected.type,
                payload: undefined,
                meta: { requestId: 'req-1', aborted: true },
            });

            expect(next.isProfileLoading).toBe(false);
            expect(next.profileError).toBeNull();
        });
    });
});

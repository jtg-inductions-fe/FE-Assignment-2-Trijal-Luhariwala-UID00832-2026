import { ERROR_MESSAGES, STORAGE_KEYS } from '@constant';
import { ApiError, fetchAuthenticatedUser } from '@services';
import { store as appStore } from '@store';

import {
    authReducer,
    type AuthState,
    clearLoggingOut,
    clearProfileError,
    logout,
    refreshAuthUser,
    setCredentials,
} from '../src/store/slices/authSlice';

import { baseAuthState, fakeUser } from './fixtures/auth.fixtures';
import { makeAuthStore } from './utils/testStore';

vi.mock('@services', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@services')>();
    return {
        ...actual,
        fetchAuthenticatedUser: vi.fn(),
    };
});

const mockFetchUser = vi.mocked(fetchAuthenticatedUser);

const loadInitialState = async () => {
    vi.resetModules();
    const { authReducer: reducer } = await import(
        '../src/store/slices/authSlice'
    );
    return reducer(undefined, { type: '@@INIT' });
};

describe('authSlice', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    describe('initial state', () => {
        afterEach(() => {
            vi.resetModules();
        });

        it('starts empty when storage is empty', async () => {
            const state = await loadInitialState();

            expect(state.token).toBeNull();
            expect(state.user).toBeNull();
        });

        it('loads saved token and user from storage', async () => {
            localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, 'token-123');
            localStorage.setItem(
                STORAGE_KEYS.AUTH_USER,
                JSON.stringify(fakeUser),
            );

            const state = await loadInitialState();

            expect(state.token).toBe('token-123');
            expect(state.user).toEqual(fakeUser);
        });

        it('clears invalid user JSON from storage', async () => {
            localStorage.setItem(STORAGE_KEYS.AUTH_USER, 'bad-json');

            const state = await loadInitialState();

            expect(state.user).toBeNull();
            expect(localStorage.getItem(STORAGE_KEYS.AUTH_USER)).toBeNull();
        });
    });

    describe('reducers', () => {
        it('saves credentials on login', () => {
            const store = makeAuthStore({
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
            const store = makeAuthStore({
                token: 'token-123',
                user: fakeUser,
                isProfileLoading: true,
                profileError: 'err',
                profileRequestId: 'req-1',
            });

            store.dispatch(logout());

            expect(store.getState().auth).toEqual({
                ...baseAuthState,
                isLoggingOut: true,
            });
        });

        it('resets isLoggingOut', () => {
            const store = makeAuthStore({ isLoggingOut: true });
            store.dispatch(clearLoggingOut());
            expect(store.getState().auth.isLoggingOut).toBe(false);
        });

        it('clears profileError', () => {
            const store = makeAuthStore({ profileError: 'something failed' });
            store.dispatch(clearProfileError());
            expect(store.getState().auth.profileError).toBeNull();
        });
    });

    describe('localStorage listener (real store)', () => {
        afterEach(() => {
            appStore.dispatch(logout());
            appStore.dispatch(clearLoggingOut());
        });

        it('saves token and user to localStorage on login', () => {
            appStore.dispatch(
                setCredentials({ token: 'token-123', user: fakeUser }),
            );

            expect(localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)).toBe(
                'token-123',
            );
            expect(localStorage.getItem(STORAGE_KEYS.AUTH_USER)).toBe(
                JSON.stringify(fakeUser),
            );
        });

        it('removes token and user from localStorage on logout', () => {
            appStore.dispatch(
                setCredentials({ token: 'token-123', user: fakeUser }),
            );
            appStore.dispatch(logout());

            expect(localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)).toBeNull();
            expect(localStorage.getItem(STORAGE_KEYS.AUTH_USER)).toBeNull();
        });
    });

    describe('refreshAuthUser', () => {
        it('sets isProfileLoading and clears previous error while pending', async () => {
            let resolveFetch!: (user: typeof fakeUser) => void;
            mockFetchUser.mockReturnValueOnce(
                new Promise((resolve) => {
                    resolveFetch = resolve;
                }),
            );

            const store = makeAuthStore({
                token: 'token-123',
                profileError: 'stale error',
            });

            const request = store.dispatch(refreshAuthUser());

            expect(store.getState().auth.isProfileLoading).toBe(true);
            expect(store.getState().auth.profileError).toBeNull();

            resolveFetch(fakeUser);
            await request;
        });

        it('updates user on success', async () => {
            const updated = { ...fakeUser, name: 'New Name' };
            mockFetchUser.mockResolvedValueOnce(updated);

            const store = makeAuthStore({ token: 'token-123', user: fakeUser });
            await store.dispatch(refreshAuthUser());

            expect(store.getState().auth.user).toEqual(updated);
            expect(store.getState().auth.isProfileLoading).toBe(false);
            expect(store.getState().auth.profileError).toBeNull();
        });

        it('stores ApiError message on failure', async () => {
            mockFetchUser.mockRejectedValueOnce(
                new ApiError('Unauthorized', 401),
            );

            const store = makeAuthStore({ token: 'token-123' });
            await store.dispatch(refreshAuthUser());

            expect(store.getState().auth.profileError).toBe('Unauthorized');
            expect(store.getState().auth.isProfileLoading).toBe(false);
        });

        it('uses generic error for unknown failures', async () => {
            mockFetchUser.mockRejectedValueOnce(new Error('network error'));

            const store = makeAuthStore({ token: 'token-123' });
            await store.dispatch(refreshAuthUser());

            expect(store.getState().auth.profileError).toBe(
                ERROR_MESSAGES.GENERIC,
            );
        });

        it('ignores stale fulfilled responses', () => {
            const state: AuthState = {
                ...baseAuthState,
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

        it('ignores stale rejected responses', () => {
            const state: AuthState = {
                ...baseAuthState,
                isProfileLoading: true,
                profileError: null,
                profileRequestId: 'req-2',
            };

            const next = authReducer(
                state,
                refreshAuthUser.rejected(
                    null,
                    'req-1',
                    undefined,
                    'Stale error',
                ),
            );

            expect(next.isProfileLoading).toBe(true);
            expect(next.profileError).toBeNull();
        });

        it('does not set error when aborted', async () => {
            mockFetchUser.mockImplementationOnce(
                (_token, signal) =>
                    new Promise((_resolve, reject) => {
                        signal?.addEventListener('abort', () => {
                            reject(new DOMException('Aborted', 'AbortError'));
                        });
                    }),
            );

            const store = makeAuthStore({ token: 'token-123' });
            const request = store.dispatch(refreshAuthUser());

            request.abort();
            const result = await request;

            expect(result.meta).toMatchObject({
                requestStatus: 'rejected',
                aborted: true,
            });
            expect(store.getState().auth.isProfileLoading).toBe(false);
            expect(store.getState().auth.profileError).toBeNull();
        });
    });
});

import type { AuthState } from '../../src/store/slices/authSlice';

import type { User } from '@types';

export const fakeUser: User = {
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

export const baseAuthState: AuthState = {
    token: null,
    user: null,
    isLoggingOut: false,
    isProfileLoading: false,
    profileError: null,
    profileRequestId: null,
};

export interface SearchUserItem {
    id: number;
    login: string;
    avatarUrl: string;
    profileUrl: string;
}

export interface User extends SearchUserItem {
    name: string | null;
    bio: string | null;
    location: string | null;
    blog: string | null;
    email: string | null;
    followers: number;
    following: number;
    publicRepos: number;
    createdAt: string;
}

export interface SearchUsersResponse {
    totalCount: number;
    items: SearchUserItem[];
}

export interface PaginatedUsersResponse {
    items: SearchUserItem[];
    totalPages: number;
}

export type UserConnectionType = 'followers' | 'following';

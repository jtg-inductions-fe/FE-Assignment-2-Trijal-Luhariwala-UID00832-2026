export interface UserSummary {
    id: number;
    login: string;
    avatarUrl: string;
    profileUrl: string;
}

export interface User extends UserSummary {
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

export interface PaginatedUsersResponse {
    items: UserSummary[];
    totalPages: number;
    totalCount?: number;
}

export type UserConnectionType = 'FOLLOWERS' | 'FOLLOWING';

export interface GitHubUserResponse {
    id: number;
    login: string;
    name: string | null;
    avatar_url: string;
    html_url: string;
    bio: string | null;
    location: string | null;
    blog: string | null;
    email: string | null;
    followers: number;
    following: number;
    public_repos: number;
    created_at: string;
}

export interface GitHubSearchUsersResponse {
    total_count: number;
    items: {
        id: number;
        login: string;
        avatar_url: string;
        html_url: string;
    }[];
}

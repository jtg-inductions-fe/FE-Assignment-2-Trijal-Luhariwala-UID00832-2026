export interface GitHubSearchUserItem {
    id: number;
    login: string;
    avatar_url: string;
    html_url: string;
}

export interface GitHubUserResponse extends GitHubSearchUserItem {
    name: string | null;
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
    items: GitHubSearchUserItem[];
}

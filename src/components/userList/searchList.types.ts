import type { SearchUserItem } from '@types';

export interface SearchResultListProps {
    users: SearchUserItem[];
    totalCount: number;
    query: string;
    isLoading: boolean;
    hasSearched: boolean;
    currentPage: number;
    totalPages: number;
    onPrevPage: () => void;
    onNextPage: () => void;
}

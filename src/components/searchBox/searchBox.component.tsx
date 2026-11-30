import type { ChangeEvent } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import { IconButton, InputAdornment } from '@mui/material';

import { SearchInput, SearchWrapper } from './searchBox.styles';

export interface SearchBoxProps {
    value: string;
    onChange: (value: string) => void;
    onClear: () => void;
    placeholder?: string;
}

export const SearchBox = ({
    value,
    onChange,
    onClear,
    placeholder = 'Search GitHub users...',
}: SearchBoxProps) => {
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        onChange(event.target.value);
    };

    return (
        <SearchWrapper role="search">
            <SearchInput
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                inputProps={{ 'aria-label': 'Search GitHub users' }}
                startAdornment={
                    <InputAdornment position="start">
                        <SearchIcon />
                    </InputAdornment>
                }
                endAdornment={
                    value ? (
                        <InputAdornment position="end">
                            <IconButton
                                onClick={onClear}
                                aria-label="Clear search"
                                size="small"
                            >
                                <CloseIcon />
                            </IconButton>
                        </InputAdornment>
                    ) : undefined
                }
            />
        </SearchWrapper>
    );
};

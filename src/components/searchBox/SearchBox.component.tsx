import type { ChangeEvent, FormEvent } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import { IconButton, InputAdornment } from '@mui/material';

import { SEARCH_BOX_PLACEHOLDER, SEARCHBOX_ARIA } from './SearchBox.constants';
import { SearchInput, SearchWrapper } from './SearchBox.styles';
import type { SearchBoxProps } from './SearchBox.types';

export const SearchBox = ({
    value,
    onChange,
    onClear,
    placeholder = SEARCH_BOX_PLACEHOLDER,
    onSubmit,
}: SearchBoxProps) => {
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        onChange(event.target.value);
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit?.();
    };

    return (
        <SearchWrapper role="search" onSubmit={handleSubmit}>
            <SearchInput
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                inputProps={{ 'aria-label': SEARCHBOX_ARIA.INPUT }}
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
                                aria-label={SEARCHBOX_ARIA.CLEAR}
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

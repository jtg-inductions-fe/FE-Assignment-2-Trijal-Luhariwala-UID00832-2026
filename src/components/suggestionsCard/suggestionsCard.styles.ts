import { Link as RouterLink } from 'react-router-dom';

import { Avatar, Paper, Stack, type StackProps } from '@mui/material';
import { styled } from '@mui/material/styles';

export const CardRoot = styled(Paper)(({ theme }) => ({
    width: '100%',
    overflow: 'hidden',
    border: `${theme.mixins.toRem(1)} solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
}));

export const UserAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.mixins.toRem(48),
    height: theme.mixins.toRem(48),
    flexShrink: 0,
}));

export const SuggestionList = styled(Stack)<StackProps<'ul'>>({
    listStyle: 'none',
    margin: 0,
    padding: 0,
});

export const UsernameLink = styled(RouterLink)(({ theme }) => ({
    minWidth: 0,
    color: theme.palette.text.primary,
    textDecoration: 'none',
    borderRadius: theme.shape.borderRadius,
    transition: theme.transitions.create('color'),
    '&:hover': {
        color: theme.palette.primary.main,
        textDecoration: 'underline',
    },
    '&:focus-visible': {
        outline: `${theme.mixins.toRem(2)} solid ${theme.palette.primary.main}`,
        outlineOffset: theme.mixins.toRem(2),
    },
}));

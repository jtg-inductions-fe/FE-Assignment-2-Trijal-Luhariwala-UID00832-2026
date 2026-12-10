import { Link as RouterLink } from 'react-router-dom';

import { Button, Paper, Stack, type StackProps } from '@mui/material';
import { styled } from '@mui/material/styles';

export const CardRoot = styled(Paper)(({ theme }) => ({
    width: '100%',
    overflow: 'hidden',
    border: `${theme.mixins.toRem(1)} solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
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
}));

export const FollowButton = styled(Button)(({ theme }) => ({
    minWidth: theme.mixins.toRem(108),
}));

export const CardRow = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    padding: theme.spacing(2.5, 3),
})) as typeof Stack;

export const InlineGroup = styled(Stack)({
    flexDirection: 'row',
    alignItems: 'center',
});

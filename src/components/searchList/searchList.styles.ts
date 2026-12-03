import { Link } from 'react-router-dom';

import { Avatar, Box, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const ResultsWrapper = styled('div')(({ theme }) => ({
    width: '100%',
    gap: theme.spacing(2),
    ...theme.mixins.flex('flex-start', 'stretch', 'column'),
}));

export const ListContainer = styled('div', {
    shouldForwardProp: (prop) => prop !== 'isLoading',
})<{ isLoading?: boolean }>(({ theme, isLoading }) => ({
    position: 'relative',
    gap: theme.spacing(2),
    opacity: isLoading ? 0.6 : 1,
    pointerEvents: isLoading ? 'none' : 'auto',
    transition: theme.transitions.create('opacity'),
    ...theme.mixins.flex('flex-start', 'stretch', 'column'),
}));

export const LoadingOverlay = styled('div')(({ theme }) => ({
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.background.default, 0.35),
    ...theme.mixins.flex('center', 'center'),
}));

export const ResultRow = styled(Link)(({ theme }) => ({
    textDecoration: 'none',
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    border: `${theme.mixins.toRem(1)} solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(2, 3),
    transition: theme.transitions.create(['border-color', 'background-color']),
    ...theme.mixins.flex('space-between', 'center'),
    '&:hover': {
        borderColor: theme.palette.primary.main,
        backgroundColor: theme.palette.action.hover,
    },
    '&:focus-visible': {
        outline: `${theme.mixins.toRem(2)} solid ${theme.palette.primary.main}`,
        outlineOffset: theme.mixins.toRem(2),
    },
}));

export const UserGroup = styled('div')(({ theme }) => ({
    gap: theme.spacing(2),
    minWidth: 0,
    ...theme.mixins.flex('flex-start', 'center'),
}));

export const UserAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.mixins.toRem(40),
    height: theme.mixins.toRem(40),
}));

export const UsernameText = styled(Typography)(({ theme }) => ({
    fontWeight: theme.typography.fontWeightMedium,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
}));

export const StatusBox = styled(Box)(({ theme }) => ({
    padding: theme.spacing(6, 2),
    textAlign: 'center',
    gap: theme.spacing(1),
    ...theme.mixins.flex('center', 'center', 'column'),
}));

export const PaginationBar = styled('nav')(({ theme }) => ({
    marginTop: theme.spacing(2),
    gap: theme.spacing(2),
    ...theme.mixins.flex('space-between', 'center'),
}));

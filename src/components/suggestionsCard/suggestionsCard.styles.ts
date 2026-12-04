import { Link as RouterLink } from 'react-router-dom';

import { Avatar, Paper } from '@mui/material';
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

export const ProfileLink = styled(RouterLink)(({ theme }) => ({
    color: theme.palette.text.secondary,
    fontSize: theme.typography.body2.fontSize,
    textDecoration: 'underline',
    '&:hover': {
        color: theme.palette.primary.main,
    },
}));

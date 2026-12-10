import { Avatar } from '@mui/material';
import { styled } from '@mui/material/styles';

import { type UserAvatarProps } from './UserAvatar.types';

export const UserAvatar = styled(Avatar, {
    shouldForwardProp: (prop) => prop !== 'size',
})<UserAvatarProps>(({ theme, size = 40 }) => ({
    width: theme.mixins.toRem(size),
    height: theme.mixins.toRem(size),
    flexShrink: 0,
}));

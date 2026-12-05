import { Typography } from '@mui/material';

import { StatItem, StatLink } from './userInfo.styles';
import type { UserStatProps } from './userInfo.types';

/**
 * Displays a single profile statistic, optionally rendered as a navigation link.
 */
export const UserStat = ({ count, label, link, icon }: UserStatProps) => {
    const content = (
        <>
            {icon}
            <Typography variant="subtitle1" color="inherit">
                {count.toLocaleString()}
            </Typography>
            <Typography
                variant="body2"
                color={link ? 'inherit' : 'text.secondary'}
            >
                {label}
            </Typography>
        </>
    );

    if (link) {
        return <StatLink to={link}>{content}</StatLink>;
    }

    return <StatItem>{content}</StatItem>;
};

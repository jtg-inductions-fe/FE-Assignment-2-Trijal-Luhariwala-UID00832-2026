import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import { Typography } from '@mui/material';

import { getSafeHttpUrl } from '@utils';

import { MISSING_DETAIL_TEXT } from './userInfo.constants';
import {
    CardHeader,
    CardRoot,
    IdentityGroup,
    MetaLink,
    MetaList,
    MetaRow,
    ProfileAvatar,
    StatItem,
    StatLink,
    StatsRow,
} from './userInfo.styles';
import { UserInfoCardProps } from './userInfo.types';

/**
 * Card displaying a GitHub user's info and metadata links.
 * @param props - Component props.
 * @param props.user - GitHub user profile data.
 * @param props.actions - Optional header actions slot.
 */
export const UserInfoCard = ({
    user,
    actions,
    followersLink,
}: UserInfoCardProps) => {
    const blogLabel = user.blog?.trim() ?? '';
    const blogUrl = getSafeHttpUrl(blogLabel);
    const followersContent = (
        <>
            <PeopleOutlineIcon aria-hidden="true" />
            <Typography variant="subtitle1">
                {user.followers.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Followers
            </Typography>
        </>
    );

    return (
        <CardRoot elevation={0}>
            <CardHeader>
                <IdentityGroup>
                    <ProfileAvatar
                        src={user.avatarUrl}
                        alt={user.name ?? user.login}
                    />
                    <div>
                        <Typography variant="h2">
                            {user.name ?? user.login}
                        </Typography>
                        <Typography variant="subtitle1" color="text.secondary">
                            @{user.login}
                        </Typography>
                    </div>
                </IdentityGroup>
                {actions}
            </CardHeader>

            {user.bio && <Typography variant="body1">{user.bio}</Typography>}

            <StatsRow>
                {followersLink ? (
                    <StatLink to={followersLink}>{followersContent}</StatLink>
                ) : (
                    <StatItem>{followersContent}</StatItem>
                )}

                <StatItem>
                    <Typography variant="subtitle1">
                        {user.following.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Following
                    </Typography>
                </StatItem>

                <StatItem>
                    <FolderOutlinedIcon aria-hidden="true" />
                    <Typography variant="subtitle1">
                        {user.publicRepos.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Repos
                    </Typography>
                </StatItem>
            </StatsRow>

            <MetaList>
                <MetaRow>
                    <LocationOnOutlinedIcon aria-hidden="true" />
                    <Typography
                        variant="body2"
                        color={
                            user.location ? 'text.primary' : 'text.secondary'
                        }
                    >
                        {user.location ?? MISSING_DETAIL_TEXT}
                    </Typography>
                </MetaRow>

                <MetaRow>
                    <OpenInNewOutlinedIcon aria-hidden="true" />
                    <MetaLink
                        href={user.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {user.profileUrl}
                    </MetaLink>
                </MetaRow>

                <MetaRow>
                    <LinkOutlinedIcon aria-hidden="true" />
                    {blogUrl ? (
                        <MetaLink
                            href={blogUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {blogLabel}
                        </MetaLink>
                    ) : (
                        <Typography variant="body2" color="text.secondary">
                            {MISSING_DETAIL_TEXT}
                        </Typography>
                    )}
                </MetaRow>

                <MetaRow>
                    <EmailOutlinedIcon aria-hidden="true" />
                    {user.email ? (
                        <MetaLink href={`mailto:${user.email}`}>
                            {user.email}
                        </MetaLink>
                    ) : (
                        <Typography variant="body2" color="text.secondary">
                            {MISSING_DETAIL_TEXT}
                        </Typography>
                    )}
                </MetaRow>
            </MetaList>
        </CardRoot>
    );
};

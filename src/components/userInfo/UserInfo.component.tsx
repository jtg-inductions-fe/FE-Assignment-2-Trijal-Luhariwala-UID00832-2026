import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import { Typography } from '@mui/material';

import { getSafeHttpUrl } from '@utils';

import { MISSING_DETAIL_TEXT, USER_STAT_LABEL } from './UserInfo.constants';
import {
    CardHeader,
    CardRoot,
    IdentityGroup,
    MetaLink,
    MetaList,
    MetaRow,
    ProfileAvatar,
    StatsRow,
} from './UserInfo.styles';
import type { UserInfoCardProps } from './UserInfo.types';
import { UserStat } from './UserStat.component';

/**
 * Card displaying a GitHub user's info and metadata links.
 */
export const UserInfoCard = ({
    user,
    actions,
    followersLink,
    followingLink,
}: UserInfoCardProps) => {
    const bio = user.bio?.trim() ?? '';
    const location = user.location?.trim() ?? '';
    const email = user.email?.trim() ?? '';
    const blogLabel = user.blog?.trim() ?? '';
    const blogUrl = getSafeHttpUrl(blogLabel);

    return (
        <CardRoot elevation={0}>
            <CardHeader>
                <IdentityGroup>
                    <ProfileAvatar
                        src={user.avatarUrl}
                        alt={user.name ?? user.login}
                    />
                    <div>
                        <Typography variant="h2" component="h1">
                            {user.name ?? user.login}
                        </Typography>
                        <Typography variant="subtitle1" color="text.secondary">
                            @{user.login}
                        </Typography>
                    </div>
                </IdentityGroup>
                {actions}
            </CardHeader>

            {bio && <Typography variant="body1">{bio}</Typography>}

            <StatsRow>
                <UserStat
                    count={user.followers}
                    label={USER_STAT_LABEL.FOLLOWERS}
                    link={followersLink}
                    icon={<PeopleOutlineIcon aria-hidden="true" />}
                />

                <UserStat
                    count={user.following}
                    label={USER_STAT_LABEL.FOLLOWING}
                    link={followingLink}
                />

                <UserStat
                    count={user.publicRepos}
                    label={USER_STAT_LABEL.REPOS}
                    icon={<FolderOutlinedIcon aria-hidden="true" />}
                />
            </StatsRow>

            <MetaList>
                <MetaRow>
                    <LocationOnOutlinedIcon aria-hidden="true" />
                    <Typography
                        variant="body2"
                        color={location ? 'text.primary' : 'text.secondary'}
                    >
                        {location || MISSING_DETAIL_TEXT}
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
                    {email ? (
                        <MetaLink href={`mailto:${email}`}>{email}</MetaLink>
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

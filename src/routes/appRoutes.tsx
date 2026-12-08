import { lazy } from 'react';

import { MainLayout } from '@layouts';
import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constant';

import { GuestRoute } from './guestRoute';
import { ProtectedRoute } from './protectedRoute';

const Home = lazy(() =>
    import('../pages/home').then((module) => ({ default: module.Home })),
);
const Login = lazy(() =>
    import('../pages/login').then((module) => ({ default: module.Login })),
);
const UserInfo = lazy(() =>
    import('../pages/userInfo').then((module) => ({
        default: module.UserInfo,
    })),
);
const Profile = lazy(() =>
    import('../pages/profile').then((module) => ({ default: module.Profile })),
);
const Followers = lazy(() =>
    import('../pages/followers').then((module) => ({
        default: module.Followers,
    })),
);
const Following = lazy(() =>
    import('../pages/following').then((module) => ({
        default: module.Following,
    })),
);
const Suggestions = lazy(() =>
    import('../pages/suggestions').then((module) => ({
        default: module.Suggestions,
    })),
);
const NotFound = lazy(() =>
    import('../pages/notFound').then((module) => ({
        default: module.NotFound,
    })),
);

export const AppRoutes = () => (
    <Routes>
        <Route element={<MainLayout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route element={<GuestRoute />}>
                <Route path={ROUTES.LOGIN} element={<Login />} />
            </Route>
            <Route path={ROUTES.USER_INFO} element={<UserInfo />} />

            <Route element={<ProtectedRoute />}>
                <Route path={ROUTES.PROFILE} element={<Profile />} />
                <Route
                    path={ROUTES.PROFILE_FOLLOWERS}
                    element={<Followers />}
                />
                <Route
                    path={ROUTES.PROFILE_FOLLOWING}
                    element={<Following />}
                />
                <Route path={ROUTES.SUGGESTIONS} element={<Suggestions />} />
            </Route>

            <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
        </Route>
    </Routes>
);

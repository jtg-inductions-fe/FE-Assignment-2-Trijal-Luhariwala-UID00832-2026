import { lazy } from 'react';

import { MainLayout } from '@layouts';
import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constant';

import { GuestRoute } from './GuestRoute';
import { ProtectedRoute } from './ProtectedRoute';

const Home = lazy(() => import('../pages/home'));
const Login = lazy(() => import('../pages/login'));
const UserInfo = lazy(() => import('../pages/userInfo'));
const Profile = lazy(() => import('../pages/profile'));
const Followers = lazy(() => import('../pages/followers'));
const Following = lazy(() => import('../pages/following'));
const Suggestions = lazy(() => import('../pages/suggestions'));
const NotFound = lazy(() => import('../pages/notFound'));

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

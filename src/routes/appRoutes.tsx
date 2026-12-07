import { MainLayout } from '@layouts';
import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '@constant';
import { lazyPage } from '@utils';

import { GuestRoute } from './guestRoute';
import { ProtectedRoute } from './protectedRoute';

const Home = lazyPage('Home');
const Login = lazyPage('Login');
const UserInfo = lazyPage('UserInfo');
const Profile = lazyPage('Profile');
const Followers = lazyPage('Followers');
const Following = lazyPage('Following');
const Suggestions = lazyPage('Suggestions');
const NotFound = lazyPage('NotFound');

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

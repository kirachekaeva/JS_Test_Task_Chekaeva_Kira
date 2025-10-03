import { createBrowserRouter, Navigate } from 'react-router-dom';
import { UserListPage } from '@/pages/UserListPage/UserListPage';
import { UserPage } from '@/pages/UserPage/UserPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Navigate to="/users" replace />,
    },
    {
        path: '/users',
        element: <UserListPage />,
    },
    {
        path: '/users/:userId',
        element: <UserPage />,
    },
]);
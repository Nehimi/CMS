import React from 'react';
import { Navigate } from 'react-router-dom';
import { useIsAdmin } from '../hooks/useIsAdmin';

const AdminRoute = ({ children }) => {
    const isAdmin = useIsAdmin();

    if (isAdmin === null) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!isAdmin) {
        return <Navigate to="/news" replace />;
    }

    return children;
};

export default AdminRoute;

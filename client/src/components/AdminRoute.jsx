import React, { useEffect, useState } from 'react';
import { useUser, useAuth } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
    const { isLoaded, isSignedIn } = useUser();
    const { getToken } = useAuth();
    const [isAdmin, setIsAdmin] = useState(null);

    useEffect(() => {
        const checkAdmin = async () => {
            if (isSignedIn) {
                try {
                    const token = await getToken();
                    const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://alpha-cms-server.vercel.app';
                    const res = await fetch(`${API_BASE}/api/users/me`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    const data = await res.json();
                    if (data.success && (data.user.role === 'admin' || data.user.role === 'editor')) {
                        setIsAdmin(true);
                    } else {
                        setIsAdmin(false);
                    }
                } catch (err) {
                    setIsAdmin(false);
                }
            } else if (isLoaded) {
                setIsAdmin(false);
            }
        };
        checkAdmin();
    }, [isSignedIn, isLoaded, getToken]);

    if (!isLoaded || isAdmin === null) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!isAdmin) {
        return <Navigate to="/home" replace />;
    }

    return children;
};

export default AdminRoute;

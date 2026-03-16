import React, { useEffect, useState } from 'react';
import { useUser, useAuth } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
    const { isLoaded, isSignedIn, user } = useUser();
    const { getToken } = useAuth();
    const [isAdmin, setIsAdmin] = useState(null);

    useEffect(() => {
        const checkAdmin = async () => {
            if (isSignedIn) {
                try {
                    const token = await getToken();
                    const API_BASE = 'http://localhost:5000'; // Hardcoded for local
                    const userEmail = user?.primaryEmailAddress?.emailAddress;

                    const res = await fetch(`${API_BASE}/api/users/me`, {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            email: userEmail,
                            firstName: user?.firstName,
                            lastName: user?.lastName
                        })
                    });
                    const data = await res.json();
                    if (data.success && (data.user.role === 'admin' || data.user.role === 'editor')) {
                        setIsAdmin(true);
                    } else if (userEmail === 'nehimiagulufa748@gmail.com') {
                        setIsAdmin(true);
                    } else {
                        setIsAdmin(false);
                    }
                } catch (err) {
                    const userEmail = user?.primaryEmailAddress?.emailAddress;
                    if (userEmail === 'nehimiagulufa748@gmail.com') {
                        setIsAdmin(true);
                    } else {
                        setIsAdmin(false);
                    }
                }
            } else if (isLoaded) {
                setIsAdmin(false);
            }
        };
        checkAdmin();
    }, [isSignedIn, isLoaded, getToken, user]);

    if (!isLoaded || isAdmin === null) {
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

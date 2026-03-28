import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: string[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
    // Simulate role-based auth checking localStorage
    const currentRole = localStorage.getItem('neo_admin_role');

    if (!currentRole) {
        return <Navigate to="/login" replace />;
    }

    // Role checking constraint
    if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(currentRole)) {
        // Redirect gracefully to the correct dashboard based on role
        if (currentRole === 'marketing') return <Navigate to="/admin/marketing" replace />;
        if (currentRole === 'pr') return <Navigate to="/admin/pr" replace />;
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

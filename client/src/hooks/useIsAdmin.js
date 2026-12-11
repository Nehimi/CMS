import { useAuth } from '../context/AuthContext';

/**
 * Resolves whether the signed-in user has admin/editor access.
 *
 * Returns `null` while the check is in progress, then `true` / `false`.
 * Shared by AdminRoute (route guard) and Navbar (dashboard link).
 */
export function useIsAdmin() {
  const { isLoaded, isSignedIn, user } = useAuth();

  if (!isLoaded) return null;
  if (!isSignedIn) return false;

  return user?.role === 'admin' || user?.role === 'editor';
}

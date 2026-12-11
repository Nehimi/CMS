import React, { useEffect } from 'react'
import { Menu, X, UserPlus, Heart, Sun, Moon, LayoutDashboard, LogOut, Bell } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { useIsAdmin } from '../hooks/useIsAdmin'

const Navbar = ({ isMenuOpen, setIsMenuOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, isSignedIn, logout } = useAuth();
  const isAdmin = useIsAdmin();
  const location = useLocation();

  useEffect(() => {
    if (isMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'ዜና', path: '/news' },
    { name: 'ምስክርነቶች', path: '/testimonies' },
    { name: 'ራዕያችን', path: '/vision' },
    { name: 'ቪዲዮዎች', path: '/sermons' },
    { name: 'ኩነቶች', path: '/events' },
    { name: 'ያግኙን', path: '/contact' }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/news"
            className="text-base font-bold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors shrink-0"
          >
            ኢትዮጵያ<span className="text-[var(--accent-primary)]">.</span>ሙሉወንጌል
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)] font-semibold'
                      : 'hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/offerings"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>ለመስጠት</span>
            </Link>

            {isSignedIn && (
              <Link
                to="/subscriptions"
                title="የተከታተልኳቸው"
                className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <Bell className="w-4 h-4" />
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin"
                title="ዳሽቦርድ"
                className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
              </Link>
            )}

            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {!isSignedIn && (
              <Link
                to="/auth"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>ይመዝገቡ</span>
              </Link>
            )}

            {isSignedIn && (
              <button
                onClick={logout}
                title="Sign out"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign out</span>
              </button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
            >
              {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)} />
          <div
            className="absolute right-0 top-0 h-full w-72 max-w-[85vw] bg-[var(--bg-primary)] border-l border-[var(--border-subtle)] flex flex-col p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
              <span className="text-sm font-bold text-[var(--text-primary)]">ማውጫ</span>
              <button onClick={() => setIsMenuOpen(false)} className="p-1.5 text-[var(--text-secondary)]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 space-y-1">
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                      isActive
                        ? 'bg-[var(--bg-secondary)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
              <Link
                to="/offerings"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-sm font-semibold"
              >
                <Heart className="w-4 h-4" />
                <span>ለመስጠት</span>
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm font-medium"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>ዳሽቦርድ</span>
                </Link>
              )}
              {!isSignedIn && (
                <Link
                  to="/auth"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm font-medium"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>ይመዝገቡ</span>
                </Link>
              )}
              {isSignedIn && (
                <Link
                  to="/subscriptions"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm font-medium"
                >
                  <Bell className="w-4 h-4" />
                  <span>የተከታተልኳቸው</span>
                </Link>
              )}
              {isSignedIn && (
                <div className="flex items-center gap-3 px-2 py-1">
                  <button
                    onClick={() => { logout(); setIsMenuOpen(false); }}
                    title="Sign out"
                    className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-[var(--text-secondary)] truncate">
                    {user?.firstName || user?.email}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

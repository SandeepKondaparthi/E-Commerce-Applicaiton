import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ cartCount = 0 }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-primary text-on-primary sticky top-0 z-40">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-2 flex items-center gap-3 md:gap-6">
        <Link to="/" className="flex items-center gap-1.5 shrink-0 py-1">
          <span className="material-symbols-outlined text-[28px] text-secondary">shopping_bag</span>
          <span className="font-bold text-xl tracking-tight text-on-primary">
            One<span className="text-secondary">Store</span>
          </span>
        </Link>

        <button
          type="button"
          className="hidden sm:flex items-center gap-1 px-2 py-1 rounded hover:bg-navy-subnav transition-colors shrink-0 text-left"
        >
          <span className="material-symbols-outlined text-[20px] text-secondary">location_on</span>
          <div className="flex flex-col">
            <span className="text-xs text-primary-container leading-tight">Deliver to</span>
            <span className="text-sm font-semibold text-on-primary leading-tight">Mumbai 400001</span>
          </div>
        </button>

        <form
          onSubmit={handleSearch}
          className="flex items-stretch flex-1 max-w-2xl rounded overflow-hidden bg-surface border-2 border-transparent focus-within:border-secondary"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search OneStore"
            className="flex-1 px-4 py-2 text-on-surface text-sm outline-none bg-transparent placeholder:text-on-surface-variant"
          />
          <button
            type="submit"
            className="bg-secondary text-on-secondary px-4 flex items-center justify-center hover:opacity-90 transition"
            aria-label="Search"
          >
            <span className="material-symbols-outlined text-[22px]">search</span>
          </button>
        </form>

        <div className="flex items-center gap-1 md:gap-2 shrink-0">
          {isAuthenticated ? (
            <div className="hidden md:flex flex-col px-2 py-1 rounded hover:bg-navy-subnav transition-colors group relative">
              <Link to="/profile">
                <span className="text-l text-primary-container leading-tight">
                  Hello, {user?.name?.split(' ')[0] || 'User'}
                </span>
              </Link>
            </div>
          ) : (
            <Link
              to="/auth"
              className="hidden md:flex flex-col px-2 py-1 rounded hover:bg-navy-subnav transition-colors"
            >
              <span className="text-xs text-primary-container leading-tight">Hello, Sign in</span>
              <span className="text-sm font-semibold text-on-primary leading-tight">Account & Orders</span>
            </Link>
          )}

          <Link
            to="/wishlist"
            className="hidden sm:flex items-center gap-1 px-2 py-1.5 rounded hover:bg-navy-subnav transition-colors"
            aria-label="Wishlist"
          >
            <span className="material-symbols-outlined text-[22px]">favorite</span>
            <span className="hidden lg:inline text-sm font-semibold">Wishlist</span>
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-navy-subnav transition-colors relative"
            aria-label={`Cart with ${cartCount} items`}
          >
            <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 left-5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-secondary text-on-secondary text-xs font-bold">
                {cartCount}
              </span>
            )}
            <span className="hidden lg:inline text-sm font-semibold">Cart</span>
          </Link>

          {isAuthenticated && isAdmin && (
            <Link
              to="/admin"
              className="hidden sm:flex items-center gap-1 px-2 py-1.5 rounded hover:bg-navy-subnav transition-colors text-sm"
              title="Admin"
            >
              <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
              <span className="hidden lg:inline font-semibold">Admin</span>
            </Link>
          )}

          {isAuthenticated && (
            <button
              type="button"
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-1 px-2 py-1.5 rounded hover:bg-navy-subnav transition-colors text-sm"
              title="Sign out"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

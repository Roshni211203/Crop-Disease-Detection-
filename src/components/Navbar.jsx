import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'detect', label: 'Detect', path: '/detect' },
  { id: 'crop-care', label: 'Crop Care', path: '/crop-care' },
  { id: 'history', label: 'History', path: '/history' },
];

export default function Navbar({ activeSection, onNavigate, user, onOpenAuth, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#125629] text-white shadow-md">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Curved White Brand Wing matching the reference */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="relative z-10 -ml-4 flex h-full items-center gap-3 bg-white pl-4 pr-10 text-[#14532d] shadow-sm sm:-ml-6 sm:pl-6 sm:pr-14"
          style={{
            borderBottomRightRadius: '64px',
            clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0% 100%)',
          }}
        >
          {/* Dual Leaf Logo */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 ring-1 ring-emerald-200">
            <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none">
              <path
                d="M19 32C11 30 6 22 7 11C15 12 20 18 19 32Z"
                fill="#16a34a"
              />
              <path
                d="M21 32C29 30 34 22 33 11C25 12 20 18 21 32Z"
                fill="#4ade80"
              />
              <path
                d="M20 33V16"
                stroke="#ffffff"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-extrabold tracking-tight text-[#14532d] sm:text-xl">
              Smart Crop Doctor
            </div>
            <div className="text-[11px] font-medium text-emerald-700/80 sm:text-xs">
              AI-Powered Crop Disease Prediction
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 text-sm font-medium transition-colors hover:text-lime-300 ${
                  isActive ? 'text-white font-semibold' : 'text-emerald-100/90'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-amber-300" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Auth Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-emerald-800/80 px-3.5 py-1.5 text-xs font-medium text-emerald-100 ring-1 ring-emerald-500/40">
                {user.name}
              </span>
              <button
                onClick={onLogout}
                className="cursor-pointer rounded-full border border-emerald-300/60 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth('login')}
                className="cursor-pointer rounded-full border border-emerald-300/70 bg-emerald-900/40 px-5 py-1.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Login
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="cursor-pointer rounded-full bg-white px-5 py-1.5 text-sm font-semibold text-[#14532d] shadow-sm transition hover:bg-emerald-50"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="cursor-pointer rounded-lg p-2 text-emerald-100 hover:bg-emerald-800 md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-emerald-800 bg-[#0f4722] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`rounded-lg px-3 py-2 text-sm font-medium hover:bg-emerald-800 ${
                  activeSection === item.id ? 'bg-emerald-800 text-white' : 'text-emerald-50'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 pt-2 border-t border-emerald-800">
              {user ? (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className="w-full rounded-full border border-emerald-300/70 py-2 text-sm font-semibold text-white"
                >
                  Logout ({user.name})
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('login');
                    }}
                    className="flex-1 rounded-full border border-emerald-300/70 py-2 text-sm font-semibold text-white"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth('signup');
                    }}
                    className="flex-1 rounded-full bg-white py-2 text-sm font-semibold text-[#14532d]"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Menu, X, ChevronDown, LogOut, LayoutDashboard, Shield, Send } from 'lucide-react';
import Button from '../ui/Button';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  // Detect scroll state to transform navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setProfileOpen(false);
  };

  return (
    <nav className={`
      sticky top-0 z-40 transition-all duration-300 w-full
      ${scrolled 
        ? 'bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm py-3' 
        : 'bg-transparent py-5'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
              <span className="text-white text-xl font-extrabold tracking-wider">M</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800 font-[var(--font-heading)]">
              Mehngai<span className="text-emerald-600 font-extrabold">Check</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-1.5 bg-slate-100/60 p-1.5 rounded-xl border border-slate-200/30">
              <Link 
                to="/" 
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-lg hover:bg-white transition-all duration-300"
              >
                Home
              </Link>
              <Link 
                to="/submit-price" 
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-lg hover:bg-white transition-all duration-300 flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> Share Price
              </Link>
            </div>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-100/50 hover:bg-slate-100 border border-slate-200/20 transition-all duration-300"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-sm">
                    <span className="text-white text-xs font-bold">
                      {user?.name?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-slate-700">{user?.name}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${profileOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
                    <div className="absolute right-0 mt-2.5 w-60 bg-white rounded-2xl shadow-xl border border-slate-100/80 py-1.5 z-20 animate-slide-up">
                      <div className="px-4.5 py-3.5 border-b border-slate-100">
                        <p className="text-sm font-bold text-slate-800 leading-tight">{user?.name}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{user?.email}</p>
                      </div>
                      <div className="p-1 space-y-0.5">
                        <Link
                          to="/dashboard"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-slate-400" /> My Dashboard
                        </Link>
                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-colors"
                          >
                            <Shield className="w-4 h-4 text-slate-400" /> Admin Control
                          </Link>
                        )}
                        <hr className="border-slate-100 my-1" />
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <LogOut className="w-4 h-4" /> Logout
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4.5 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  Log in
                </Link>
                <Link to="/register">
                  <Button size="sm">
                    Sign up
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:hidden items-center">
            <button
              className="p-2 rounded-xl bg-slate-100/50 hover:bg-slate-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5 text-slate-600" /> : <Menu className="w-5 h-5 text-slate-600" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white shadow-xl animate-fade-in absolute w-full left-0 mt-3 p-4">
          <div className="space-y-1">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl">
              Home
            </Link>
            <Link to="/submit-price" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl">
              Share Price
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl">
                  My Dashboard
                </Link>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl">
                    Admin Panel
                  </Link>
                )}
                <hr className="border-slate-100 my-2" />
                <button
                  onClick={() => { handleLogout(); setMobileOpen(false); }}
                  className="block w-full text-left px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <hr className="border-slate-100 my-2" />
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl">
                  Log in
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-bold text-emerald-600 hover:bg-emerald-50 rounded-xl">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

import { Link, Outlet, useLocation } from "react-router";
import { PawPrint, LayoutDashboard, User, Heart, Users, Briefcase } from "lucide-react";

export function Layout() {
  const location = useLocation();
  const isLanding = location.pathname === "/";

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/pet-profile", label: "Pet Profile", icon: User },
    { path: "/health-tracking", label: "Health", icon: Heart },
    { path: "/community", label: "Community", icon: Users },
    { path: "/services", label: "Services", icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      {!isLanding && (
        <nav className="bg-white/80 backdrop-blur-md border-b border-violet-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-2">
                <div className="bg-gradient-to-br from-violet-500 to-purple-600 p-2 rounded-lg">
                  <PawPrint className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-semibold text-gray-900">PawConnect</span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                        isActive
                          ? "bg-violet-100 text-violet-700"
                          : "text-gray-600 hover:bg-violet-50 hover:text-violet-600"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Mobile menu placeholder */}
              <div className="md:hidden">
                <button className="text-gray-600 hover:text-violet-600">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden border-t border-violet-100 bg-white/80 backdrop-blur-md">
            <div className="flex justify-around py-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all ${
                      isActive ? "text-violet-700" : "text-gray-600"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, UserCircle, Activity, Globe, MapPin, Menu, X, Settings, LogOut, Heart } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/profile', label: 'Pet Profile', icon: UserCircle },
  { path: '/health', label: 'Health Tracker', icon: Activity },
  { path: '/community', label: 'Community Feed', icon: Globe },
  { path: '/services', label: 'Services', icon: MapPin },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Toggle */}
      <div className="md:hidden fixed top-6 right-6 z-50">
        <button
          onClick={toggleSidebar}
          className="p-3 rounded-2xl glass shadow-lg text-emerald-600 focus:outline-none hover:scale-105 active:scale-95 transition-all"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 transition-all duration-500 ease-in-out transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:relative md:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div className="p-8">
            <Link to="/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform">
                <Heart size={24} fill="currentColor" />
              </div>
              <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
                PawConnect
              </h1>
            </Link>
          </div>
          
          <nav className="flex-1 px-6 space-y-2 overflow-y-auto py-4">
            <p className="px-4 text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-4">
              Main Menu
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 relative group overflow-hidden ${
                    isActive
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-bold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  {isActive && <div className="absolute left-0 w-1 h-6 bg-emerald-500 rounded-full" />}
                  <Icon size={22} className={isActive ? 'stroke-[2.5px]' : 'stroke-2 group-hover:scale-110 transition-transform'} />
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          
          <div className="p-6 border-t border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center gap-4 bg-slate-50/80 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="w-11 h-11 rounded-xl overflow-hidden shadow-md ring-2 ring-emerald-100 dark:ring-emerald-900/30">
                <img 
                  src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=150&auto=format&fit=crop" 
                  alt="Pet" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 dark:text-white truncate">Max</p>
                <p className="text-[10px] font-semibold text-slate-500 uppercase">Golden Retriever</p>
              </div>
            </div>
            
            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors">
                <Settings size={18} className="mx-auto" />
              </button>
              <button className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                <LogOut size={18} className="mx-auto" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 md:hidden animate-in fade-in duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

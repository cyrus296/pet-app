import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden text-slate-900 dark:text-slate-100 font-inter">
      <Sidebar />
      <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 blur-3xl rounded-full -mr-48 -mt-48 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 blur-3xl rounded-full -ml-32 -mb-32 pointer-events-none"></div>
        <div className="mx-auto max-w-6xl p-6 md:p-10 relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Activity, Clock, Heart, Locate, Plus, LayoutGrid, CalendarDays } from 'lucide-react';
import { mockPet } from '../data/dummyData';

export default function Dashboard() {
  return (
    <div className="animate-fade-in space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Overview</h2>
          <p className="text-slate-500 mt-1">Today is Thursday, March 19</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-4 py-2 rounded-full">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          System Updated: Just Now
        </div>
      </header>

      {/* Hero Pet Card */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-emerald-500/20 border border-white/10 text-white">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="relative group">
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-[2rem] overflow-hidden border-4 border-white/20 group-hover:scale-105 transition-transform duration-500">
              <img src={mockPet.imageUrl} alt={mockPet.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-white text-emerald-600 p-2.5 rounded-2xl shadow-lg animate-bounce duration-3000">
              <Heart size={20} fill="currentColor" />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-4 backdrop-blur-sm border border-white/10">
              <Activity size={14} /> ACTIVE PET
            </div>
            <h3 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">
              {mockPet.name}
            </h3>
            <p className="text-emerald-100 font-semibold text-lg mb-6">
              {mockPet.breed} • {mockPet.age}
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <div className="px-4 py-2 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 text-sm font-bold">
                Weight: {mockPet.weight}
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 text-sm font-bold">
                Vax: {mockPet.vaccinationStatus}
              </div>
            </div>
          </div>
          
          <Link to="/profile" className="px-8 py-3 bg-white text-emerald-600 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform active:scale-95">
            View Profile
          </Link>
        </div>
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-300/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Activity Score', val: '84%', icon: Activity, color: 'emerald' },
          { label: 'Happiness', val: 'Excellent', icon: Heart, color: 'pink' },
          { label: 'Next Meal', val: 'In 45 mins', icon: Clock, color: 'amber' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700/50 shadow-sm flex items-center justify-between group hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className={`p-4 bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-500 rounded-2xl group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black text-slate-900 dark:text-white">{stat.val}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Actions */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-slate-900 dark:text-white">Quick Actions</h3>
          <button className="text-sm font-bold text-emerald-500 hover:underline">Customize</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/health" className="group p-6 bg-emerald-500 hover:bg-emerald-600 text-white rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all shadow-lg shadow-emerald-500/20 hover:-translate-y-1">
            <Plus size={32} className="group-hover:rotate-90 transition-transform" />
            <span className="font-bold">Add Log</span>
          </Link>
          
          <Link to="/health" className="group p-6 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700/50 hover:border-emerald-500 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all">
            <CalendarDays size={32} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
            <span className="font-bold text-slate-700 dark:text-slate-200">History</span>
          </Link>
          
          <button className="group p-6 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700/50 hover:border-blue-500 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all cursor-pointer">
            <Locate size={32} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
            <span className="font-bold text-slate-700 dark:text-slate-200">Locate</span>
          </button>
          
          <Link to="/services" className="group p-6 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700/50 hover:border-violet-500 rounded-[2rem] flex flex-col items-center justify-center gap-3 transition-all">
            <LayoutGrid size={32} className="text-slate-300 group-hover:text-violet-500 transition-colors" />
            <span className="font-bold text-slate-700 dark:text-slate-200">Services</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

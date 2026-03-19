import { useState } from 'react';
import { Camera, Save, Calendar, User, ShieldCheck, Bone, ChevronRight } from 'lucide-react';
import { mockPet } from '../data/dummyData';

export default function PetProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: mockPet.name,
    breed: mockPet.breed,
    age: mockPet.age,
    weight: mockPet.weight,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="animate-fade-in space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Pet Identity</h2>
          <p className="text-slate-500">Manage {mockPet.name}'s details and documents</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold border-2 transition-all ${
            isEditing 
              ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white hover:border-emerald-500'
          }`}
        >
          {isEditing ? <><Save size={18} /> Update Info</> : 'Edit Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Card: Portrait */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-100 dark:border-slate-700/50 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-48 h-48 rounded-[3rem] overflow-hidden ring-8 ring-emerald-50 dark:ring-emerald-900/20 rotate-3 group overflow-hidden shadow-2xl">
                <img src={mockPet.imageUrl} alt={mockPet.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              {isEditing && (
                <button className="absolute -bottom-2 -right-2 p-3 bg-emerald-500 text-white rounded-2xl shadow-xl border-4 border-white dark:border-slate-800 hover:scale-110 active:scale-95 transition-all">
                  <Camera size={24} />
                </button>
              )}
            </div>
            <h3 className="text-3xl font-black dark:text-white leading-tight">{formData.name}</h3>
            <p className="text-emerald-500 font-bold uppercase tracking-widest text-xs mt-2 px-4 py-1 bg-emerald-50 dark:bg-emerald-900/30 rounded-full">
              {formData.breed}
            </p>
            
            <div className="w-full mt-10 grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Age</p>
                <p className="font-black text-slate-700 dark:text-white">{formData.age}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Weight</p>
                <p className="font-black text-slate-700 dark:text-white">{formData.weight}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-[2rem] p-8 shadow-xl relative overflow-hidden">
            <h4 className="font-bold flex items-center gap-2 mb-4">
              <Bone className="text-emerald-400" /> Microchip ID
            </h4>
            <p className="text-2xl font-mono font-bold tracking-tighter opacity-80 mb-2">985 112 003 344 55</p>
            <p className="text-[10px] uppercase font-bold text-emerald-400/60">Registered Worldwide</p>
            <div className="absolute right-[-10%] bottom-[-10%] opacity-10">
              <Bone size={120} />
            </div>
          </div>
        </div>

        {/* Right Card: Info Grid */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-100 dark:border-slate-700/50">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-500 rounded-2xl">
                  <User size={24} />
                </div>
                <h3 className="text-xl font-black">Basic Information</h3>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {[
                { label: 'Display Name', name: 'name', type: 'text' },
                { label: 'Breed / Species', name: 'breed', type: 'text' },
                { label: 'Current Age', name: 'age', type: 'text' },
                { label: 'Current Weight', name: 'weight', type: 'text' },
              ].map((field) => (
                <div key={field.name} className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-5 py-3 rounded-2xl border-2 border-slate-50 dark:border-slate-700 dark:bg-slate-900/50 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all outline-none disabled:bg-slate-50/50 dark:disabled:bg-slate-800/50 dark:text-white font-bold"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700/50 shadow-sm relative group overflow-hidden">
              <h4 className="font-black text-lg mb-6 flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 rounded-xl">
                  <ShieldCheck size={24} />
                </div>
                Vaccinations
              </h4>
              <div className="space-y-4">
                {['Rabies', 'Parvo', 'Distemper'].map(vax => (
                  <div key={vax} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/30 rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors cursor-pointer group">
                    <span className="font-bold text-slate-700 dark:text-slate-200">{vax}</span>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700/50 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-500 rounded-3xl mb-4 animate-pulse">
                <Calendar size={32} />
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Last Visit</p>
              <h4 className="text-3xl font-black text-slate-900 dark:text-white">{mockPet.lastCheckup}</h4>
              <p className="text-sm font-bold text-amber-600 dark:text-amber-400 mt-2">Routine Checkup</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

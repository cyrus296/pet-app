import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Edit2, Save, Camera, Calendar, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";

export function PetProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "Max",
    breed: "Golden Retriever",
    age: "3",
    weight: "32",
    color: "Golden",
    gender: "Male",
    microchipId: "982000123456789",
    owner: "John Smith",
    phone: "+1 (555) 123-4567",
    email: "john.smith@email.com",
    address: "123 Main St, San Francisco, CA",
  });

  const vaccinations = [
    { name: "Rabies", date: "2025-06-15", nextDue: "2026-06-15", status: "Up to date" },
    { name: "Distemper", date: "2025-08-20", nextDue: "2026-08-20", status: "Up to date" },
    { name: "Parvovirus", date: "2025-08-20", nextDue: "2026-08-20", status: "Up to date" },
    { name: "Bordetella", date: "2025-11-10", nextDue: "2026-05-10", status: "Due soon" },
  ];

  const healthRecords = [
    { date: "2026-03-10", type: "Checkup", vet: "Dr. Sarah Johnson", notes: "Healthy, no issues" },
    { date: "2026-02-14", type: "Emergency", vet: "Dr. Mike Chen", notes: "Minor cut on paw, treated" },
    { date: "2026-01-05", type: "Dental", vet: "Dr. Sarah Johnson", notes: "Teeth cleaning completed" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pet Profile</h1>
            <p className="text-gray-600">Manage your pet's information and health records</p>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
              isEditing
                ? "bg-green-500 text-white hover:bg-green-600"
                : "bg-violet-500 text-white hover:bg-violet-600"
            }`}
          >
            {isEditing ? (
              <>
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <Edit2 className="w-4 h-4" />
                <span>Edit Profile</span>
              </>
            )}
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-violet-100 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-violet-500 to-purple-600 h-32"></div>
          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row md:items-end md:space-x-6 -mt-16">
              <div className="relative mb-4 md:mb-0">
                <div className="w-32 h-32 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1719292606971-0916fc62f5b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZ3xlbnwxfHx8fDE3NzM4Nzc4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Max"
                    className="w-full h-full object-cover"
                  />
                </div>
                {isEditing && (
                  <button className="absolute bottom-0 right-0 bg-violet-500 text-white p-2 rounded-lg shadow-lg hover:bg-violet-600 transition-all">
                    <Camera className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">{formData.name}</h2>
                <p className="text-gray-600">{formData.breed}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-violet-100 mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Breed</label>
              <input
                type="text"
                name="breed"
                value={formData.breed}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age (years)</label>
              <input
                type="text"
                name="age"
                value={formData.age}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
              <input
                type="text"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <input
                type="text"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Microchip ID</label>
              <input
                type="text"
                name="microchipId"
                value={formData.microchipId}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>
          </div>
        </div>

        {/* Owner Information */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-violet-100 mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Owner Information</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Owner Name</label>
              <input
                type="text"
                name="owner"
                value={formData.owner}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:bg-gray-50 disabled:text-gray-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Vaccination Status */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-violet-100 mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Vaccination Status</h3>
          <div className="space-y-4">
            {vaccinations.map((vaccine, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-violet-100 rounded-xl">
                    <Calendar className="w-6 h-6 text-violet-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{vaccine.name}</h4>
                    <p className="text-sm text-gray-600">
                      Last: {vaccine.date} • Next: {vaccine.nextDue}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    vaccine.status === "Up to date"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {vaccine.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Health Records */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-violet-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Health Records</h3>
          <div className="space-y-4">
            {healthRecords.map((record, index) => (
              <div
                key={index}
                className="p-4 border-l-4 border-violet-500 bg-violet-50 rounded-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="inline-block px-3 py-1 bg-violet-200 text-violet-800 text-xs font-medium rounded-full mb-2">
                      {record.type}
                    </span>
                    <p className="text-sm text-gray-600">{record.date}</p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">{record.vet}</p>
                </div>
                <p className="text-gray-700">{record.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

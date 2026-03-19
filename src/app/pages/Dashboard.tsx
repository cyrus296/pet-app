import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Heart, Activity, Calendar, MapPin, Plus, Clock, TrendingUp, Droplets } from "lucide-react";

export function Dashboard() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's how your pets are doing today.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Pet Profiles */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pet Profile Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Max - Dog */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100 hover:shadow-lg transition-all">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-violet-100">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1719292606971-0916fc62f5b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZ3xlbnwxfHx8fDE3NzM4Nzc4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Max the dog"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">Max</h3>
                    <p className="text-sm text-gray-600">Golden Retriever</p>
                    <p className="text-sm text-gray-500">3 years old</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <div className="bg-green-500 p-1.5 rounded-lg">
                        <Heart className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Mood</span>
                    </div>
                    <span className="text-sm font-semibold text-green-700">😊 Happy</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-violet-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <div className="bg-violet-500 p-1.5 rounded-lg">
                        <Activity className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Activity</span>
                    </div>
                    <span className="text-sm font-semibold text-violet-700">High</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-amber-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <div className="bg-amber-500 p-1.5 rounded-lg">
                        <Clock className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Last Fed</span>
                    </div>
                    <span className="text-sm font-semibold text-amber-700">2 hours ago</span>
                  </div>
                </div>
              </div>

              {/* Luna - Cat */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100 hover:shadow-lg transition-all">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-purple-100">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1623420797910-c7c3498d74fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcGV0JTIwY2F0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczOTQwNzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Luna the cat"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">Luna</h3>
                    <p className="text-sm text-gray-600">Persian Cat</p>
                    <p className="text-sm text-gray-500">2 years old</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <div className="bg-blue-500 p-1.5 rounded-lg">
                        <Heart className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Mood</span>
                    </div>
                    <span className="text-sm font-semibold text-blue-700">😴 Lazy</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-pink-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <div className="bg-pink-500 p-1.5 rounded-lg">
                        <Activity className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Activity</span>
                    </div>
                    <span className="text-sm font-semibold text-pink-700">Low</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <div className="bg-orange-500 p-1.5 rounded-lg">
                        <Clock className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">Last Fed</span>
                    </div>
                    <span className="text-sm font-semibold text-orange-700">4 hours ago</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Summary Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Weekly Activity</h2>
                <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500">
                  <option>Max</option>
                  <option>Luna</option>
                </select>
              </div>

              <div className="space-y-4">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => {
                  const values = [85, 72, 90, 65, 88, 78, 92];
                  return (
                    <div key={day}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 w-12">{day}</span>
                        <div className="flex-1 mx-4">
                          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-violet-500 to-purple-600 rounded-full"
                              style={{ width: `${values[index]}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 w-16 text-right">
                          {values[index]}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions & Stats */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
                  <Plus className="w-5 h-5" />
                  <span className="font-medium">Add Health Update</span>
                </button>

                <button className="w-full flex items-center space-x-3 p-4 bg-violet-50 text-violet-700 rounded-xl hover:bg-violet-100 transition-all">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">View History</span>
                </button>

                <button className="w-full flex items-center space-x-3 p-4 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-all">
                  <MapPin className="w-5 h-5" />
                  <span className="font-medium">Locate Pet</span>
                </button>
              </div>
            </div>

            {/* Today's Stats */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Stats</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-500 p-2 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Steps</div>
                      <div className="text-xl font-bold text-gray-900">8,432</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-500 p-2 rounded-lg">
                      <Droplets className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Water Intake</div>
                      <div className="text-xl font-bold text-gray-900">750ml</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="bg-amber-500 p-2 rounded-lg">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Active Time</div>
                      <div className="text-xl font-bold text-gray-900">4.5 hrs</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-2 mb-4">
                <Calendar className="w-5 h-5" />
                <h2 className="text-lg font-semibold">Upcoming</h2>
              </div>
              <div className="space-y-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="font-medium mb-1">Vet Checkup</div>
                  <div className="text-sm text-violet-100">Max - Tomorrow, 2:00 PM</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                  <div className="font-medium mb-1">Grooming</div>
                  <div className="text-sm text-violet-100">Luna - Friday, 10:00 AM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

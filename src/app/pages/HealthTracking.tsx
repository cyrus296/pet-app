import { useState } from "react";
import { Plus, TrendingUp, Calendar } from "lucide-react";

type MoodType = "happy" | "lazy" | "sick" | "playful";

export function HealthTracking() {
  const [formData, setFormData] = useState({
    pet: "Max",
    foodIntake: "",
    activityLevel: "medium",
    mood: "happy" as MoodType,
    notes: "",
  });

  const recentLogs = [
    {
      date: "March 19, 2026 - 9:00 AM",
      pet: "Max",
      foodIntake: "400g",
      activityLevel: "High",
      mood: "Happy",
      notes: "Very energetic this morning, played fetch for 30 minutes",
    },
    {
      date: "March 18, 2026 - 6:30 PM",
      pet: "Max",
      foodIntake: "350g",
      activityLevel: "Medium",
      mood: "Happy",
      notes: "Evening walk completed, ate well",
    },
    {
      date: "March 18, 2026 - 8:00 AM",
      pet: "Luna",
      foodIntake: "200g",
      activityLevel: "Low",
      mood: "Lazy",
      notes: "Spent most of the day sleeping",
    },
    {
      date: "March 17, 2026 - 7:00 PM",
      pet: "Max",
      foodIntake: "380g",
      activityLevel: "High",
      mood: "Playful",
      notes: "Very active at the park, played with other dogs",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Health update logged successfully!");
  };

  const moodEmojis = {
    happy: "😊",
    lazy: "😴",
    sick: "🤒",
    playful: "🤗",
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Health Tracking</h1>
          <p className="text-gray-600">Log daily activities and monitor your pet's health</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            {/* Add Health Update Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-violet-100 mb-6">
              <div className="flex items-center space-x-2 mb-6">
                <div className="bg-violet-100 p-2 rounded-lg">
                  <Plus className="w-5 h-5 text-violet-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">Add Health Update</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Pet Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Pet
                  </label>
                  <select
                    value={formData.pet}
                    onChange={(e) => setFormData({ ...formData, pet: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    <option value="Max">Max - Golden Retriever</option>
                    <option value="Luna">Luna - Persian Cat</option>
                  </select>
                </div>

                {/* Food Intake */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Food Intake (grams)
                  </label>
                  <input
                    type="number"
                    value={formData.foodIntake}
                    onChange={(e) => setFormData({ ...formData, foodIntake: e.target.value })}
                    placeholder="Enter amount in grams"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                {/* Activity Level */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Activity Level
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["low", "medium", "high"].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setFormData({ ...formData, activityLevel: level })}
                        className={`px-4 py-3 rounded-xl font-medium capitalize transition-all ${
                          formData.activityLevel === level
                            ? "bg-violet-500 text-white shadow-lg"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mood Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Mood
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {(Object.keys(moodEmojis) as MoodType[]).map((mood) => (
                      <button
                        key={mood}
                        type="button"
                        onClick={() => setFormData({ ...formData, mood })}
                        className={`p-4 rounded-xl font-medium capitalize transition-all ${
                          formData.mood === mood
                            ? "bg-violet-500 text-white shadow-lg scale-105"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        <div className="text-2xl mb-1">{moodEmojis[mood]}</div>
                        <div className="text-xs">{mood}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={4}
                    placeholder="Add any additional observations..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-4 rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  Log Health Update
                </button>
              </form>
            </div>

            {/* Recent Logs */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-violet-100">
              <div className="flex items-center space-x-2 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">Recent Logs</h2>
              </div>

              <div className="space-y-4">
                {recentLogs.map((log, index) => (
                  <div
                    key={index}
                    className="p-5 bg-gradient-to-br from-gray-50 to-violet-50 rounded-xl border border-violet-100 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{log.pet}</h3>
                        <p className="text-sm text-gray-600">{log.date}</p>
                      </div>
                      <span className="px-3 py-1 bg-violet-100 text-violet-700 text-sm font-medium rounded-full">
                        {log.mood}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">Food:</span>
                        <span className="text-sm font-semibold text-gray-900">{log.foodIntake}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">Activity:</span>
                        <span className="text-sm font-semibold text-gray-900">{log.activityLevel}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 leading-relaxed">{log.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Stats */}
          <div className="space-y-6">
            {/* Weekly Summary */}
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="w-5 h-5" />
                <h2 className="text-lg font-semibold">Weekly Summary</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-violet-100 mb-1">Avg. Food Intake</div>
                  <div className="text-2xl font-bold">365g/day</div>
                </div>
                <div>
                  <div className="text-sm text-violet-100 mb-1">Activity Trend</div>
                  <div className="text-2xl font-bold">↑ 12%</div>
                </div>
                <div>
                  <div className="text-sm text-violet-100 mb-1">Mood Score</div>
                  <div className="text-2xl font-bold">8.5/10</div>
                </div>
              </div>
            </div>

            {/* Health Tips */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Health Tips</h2>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="text-green-700 font-medium mb-1">Great Activity!</div>
                  <p className="text-sm text-gray-700">
                    Max's activity level is excellent this week. Keep it up!
                  </p>
                </div>
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="text-blue-700 font-medium mb-1">Hydration</div>
                  <p className="text-sm text-gray-700">
                    Ensure fresh water is always available, especially after activities.
                  </p>
                </div>
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="text-amber-700 font-medium mb-1">Checkup Due</div>
                  <p className="text-sm text-gray-700">
                    Luna's vet checkup is scheduled for tomorrow at 2:00 PM.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-violet-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left px-4 py-3 bg-violet-50 text-violet-700 rounded-xl hover:bg-violet-100 transition-all font-medium text-sm">
                  Export Health Report
                </button>
                <button className="w-full text-left px-4 py-3 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-all font-medium text-sm">
                  Share with Vet
                </button>
                <button className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-all font-medium text-sm">
                  Set Reminders
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

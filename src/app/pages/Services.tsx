import { MapPin, Phone, Clock, Star, Navigation, Heart } from "lucide-react";

export function Services() {
  const vets = [
    {
      name: "Happy Paws Veterinary Clinic",
      specialty: "General Practice",
      rating: 4.9,
      reviews: 245,
      distance: "1.2 km",
      address: "123 Main Street, San Francisco",
      phone: "+1 (555) 123-4567",
      hours: "Mon-Fri: 8AM-6PM",
      image: "https://images.unsplash.com/photo-1770836037275-38b44e4b101f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJpYW4lMjB3aXRoJTIwcGV0fGVufDF8fHx8MTc3Mzk0MDc1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Pet Care Emergency Center",
      specialty: "Emergency & Critical Care",
      rating: 4.8,
      reviews: 189,
      distance: "2.5 km",
      address: "456 Oak Avenue, San Francisco",
      phone: "+1 (555) 234-5678",
      hours: "24/7 Emergency",
      image: "https://images.unsplash.com/photo-1770836037275-38b44e4b101f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJpYW4lMjB3aXRoJTIwcGV0fGVufDF8fHx8MTc3Mzk0MDc1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Sunshine Animal Hospital",
      specialty: "Surgery & Diagnostics",
      rating: 4.7,
      reviews: 156,
      distance: "3.1 km",
      address: "789 Elm Street, San Francisco",
      phone: "+1 (555) 345-6789",
      hours: "Mon-Sat: 9AM-7PM",
      image: "https://images.unsplash.com/photo-1770836037275-38b44e4b101f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJpYW4lMjB3aXRoJTIwcGV0fGVufDF8fHx8MTc3Mzk0MDc1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const grooming = [
    {
      name: "Pampered Paws Grooming",
      services: ["Bath & Brush", "Full Grooming", "Nail Trim"],
      rating: 4.9,
      reviews: 312,
      distance: "0.8 km",
      address: "234 Park Lane, San Francisco",
      phone: "+1 (555) 456-7890",
      price: "$$",
    },
    {
      name: "The Pet Spa",
      services: ["Luxury Spa", "Styling", "Teeth Cleaning"],
      rating: 4.8,
      reviews: 278,
      distance: "1.5 km",
      address: "567 Beach Road, San Francisco",
      phone: "+1 (555) 567-8901",
      price: "$$$",
    },
    {
      name: "Quick Clips Pet Salon",
      services: ["Express Groom", "Wash & Dry", "De-shedding"],
      rating: 4.6,
      reviews: 198,
      distance: "2.0 km",
      address: "890 Market Street, San Francisco",
      phone: "+1 (555) 678-9012",
      price: "$",
    },
  ];

  const boarding = [
    {
      name: "Cozy Paws Pet Hotel",
      features: ["Climate Control", "24/7 Supervision", "Play Areas"],
      rating: 4.9,
      reviews: 425,
      distance: "4.2 km",
      address: "345 Highway 101, San Francisco",
      phone: "+1 (555) 789-0123",
      price: "$50/night",
    },
    {
      name: "Happy Tails Boarding",
      features: ["Individual Rooms", "Outdoor Runs", "Webcam Access"],
      rating: 4.7,
      reviews: 341,
      distance: "5.8 km",
      address: "678 Country Road, San Francisco",
      phone: "+1 (555) 890-1234",
      price: "$45/night",
    },
    {
      name: "Pet Paradise Resort",
      features: ["Luxury Suites", "Pool", "Training Programs"],
      rating: 4.8,
      reviews: 389,
      distance: "6.5 km",
      address: "912 Coastal Drive, San Francisco",
      phone: "+1 (555) 901-2345",
      price: "$75/night",
    },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pet Services</h1>
          <p className="text-gray-600">Find the best care services for your pets nearby</p>
        </div>

        {/* Veterinary Clinics */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">Veterinary Clinics</h2>
            <button className="text-violet-600 hover:text-violet-700 font-medium text-sm">
              View All
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vets.map((vet, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-violet-100 overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                  <div className="text-6xl">🏥</div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{vet.name}</h3>
                      <p className="text-sm text-violet-600">{vet.specialty}</p>
                    </div>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-1 mb-4">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900">{vet.rating}</span>
                    <span className="text-sm text-gray-600">({vet.reviews} reviews)</span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{vet.distance} • {vet.address}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>{vet.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{vet.hours}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button className="flex-1 bg-violet-500 text-white py-2 rounded-lg font-medium hover:bg-violet-600 transition-all text-sm">
                      Book Appointment
                    </button>
                    <button className="p-2 bg-violet-100 text-violet-600 rounded-lg hover:bg-violet-200 transition-all">
                      <Navigation className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Grooming Services */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">Grooming Services</h2>
            <button className="text-violet-600 hover:text-violet-700 font-medium text-sm">
              View All
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grooming.map((salon, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-violet-100 p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 w-14 h-14 rounded-xl flex items-center justify-center text-3xl">
                    ✂️
                  </div>
                  <span className="px-3 py-1 bg-violet-100 text-violet-700 text-sm font-medium rounded-full">
                    {salon.price}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2">{salon.name}</h3>

                <div className="flex items-center space-x-1 mb-4">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-gray-900">{salon.rating}</span>
                  <span className="text-sm text-gray-600">({salon.reviews})</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {salon.services.map((service, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{salon.distance} • {salon.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{salon.phone}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all">
                  Book Grooming
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Pet Boarding */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">Pet Boarding & Hotels</h2>
            <button className="text-violet-600 hover:text-violet-700 font-medium text-sm">
              View All
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boarding.map((hotel, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-violet-100 p-6 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-gradient-to-br from-green-100 to-emerald-100 w-14 h-14 rounded-xl flex items-center justify-center text-3xl">
                    🏨
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                    {hotel.price}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2">{hotel.name}</h3>

                <div className="flex items-center space-x-1 mb-4">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-gray-900">{hotel.rating}</span>
                  <span className="text-sm text-gray-600">({hotel.reviews})</span>
                </div>

                <div className="space-y-2 mb-4">
                  {hotel.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 mb-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{hotel.distance} • {hotel.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{hotel.phone}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all">
                  Reserve Now
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Need Help Section */}
        <section className="mt-12">
          <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-lg text-violet-100 mb-8 max-w-2xl mx-auto">
              Our support team is here to help you find the perfect services for your pet
            </p>
            <button className="bg-white text-violet-600 px-8 py-4 rounded-xl font-medium hover:shadow-xl transition-all">
              Contact Support
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

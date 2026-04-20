'use client'

import Link from 'next/link'

const specialties = [
  { name: 'Cardiology', emoji: '❤️', doctors: 25, color: 'bg-red-50 hover:bg-red-100' },
  { name: 'Neurology', emoji: '🧠', doctors: 18, color: 'bg-purple-50 hover:bg-purple-100' },
  { name: 'Orthopedics', emoji: '🦴', doctors: 22, color: 'bg-blue-50 hover:bg-blue-100' },
  { name: 'Dermatology', emoji: '🧴', doctors: 30, color: 'bg-pink-50 hover:bg-pink-100' },
  { name: 'Pediatrics', emoji: '👶', doctors: 28, color: 'bg-green-50 hover:bg-green-100' },
  { name: 'Ophthalmology', emoji: '👁️', doctors: 15, color: 'bg-cyan-50 hover:bg-cyan-100' },
  { name: 'Dentistry', emoji: '🦷', doctors: 35, color: 'bg-yellow-50 hover:bg-yellow-100' },
  { name: 'Psychiatry', emoji: '🧘', doctors: 12, color: 'bg-indigo-50 hover:bg-indigo-100' },
  { name: 'Gynecology', emoji: '🤰', doctors: 20, color: 'bg-rose-50 hover:bg-rose-100' },
  { name: 'ENT', emoji: '👂', doctors: 16, color: 'bg-orange-50 hover:bg-orange-100' },
  { name: 'Urology', emoji: '🏥', doctors: 14, color: 'bg-teal-50 hover:bg-teal-100' },
  { name: 'General Medicine', emoji: '💊', doctors: 40, color: 'bg-emerald-50 hover:bg-emerald-100' },
]

export default function SpecialtiesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full mb-4">
            Specialties
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Browse by <span className="text-indigo-600">Specialty</span>
          </h2>
          <p className="text-lg text-gray-600">
            Find expert doctors across 50+ medical specialties.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {specialties.map((specialty, index) => (
            <Link
              key={index}
              href={`/doctors?specialty=${specialty.name}`}
              className={`${specialty.color} rounded-2xl p-5 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group`}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {specialty.emoji}
              </div>
              <h3 className="text-sm font-bold text-gray-800 mb-1">
                {specialty.name}
              </h3>
              <p className="text-xs text-gray-500">
                {specialty.doctors} Doctors
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
'use client'

export default function VideoSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-white/10 text-blue-200 text-sm font-semibold rounded-full mb-4">
              Watch Video
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
              See How We Make Healthcare{' '}
              <span className="text-blue-300">Simple</span>
            </h2>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Watch our quick overview video to learn how MediBook helps 
              you find the right doctor and book appointments effortlessly.
            </p>
            <div className="space-y-4">
              {[
                'Find verified doctors in seconds',
                'Book appointments 24/7',
                'Secure & private consultations',
                'Digital prescriptions & records',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-100">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* YouTube Embed (Feature #9) */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                width="100%"
                height="350"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="MediBook - Online Doctor Appointment"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full aspect-video"
              />
            </div>
            {/* Decorative */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-purple-500/20 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
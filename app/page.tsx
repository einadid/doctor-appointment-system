import Navbar from '@/components/shared/Navbar'
import HeroSection from '@/components/home/HeroSection'
import FeaturesSection from '@/components/home/FeaturesSection'
import HowItWorks from '@/components/home/HowItWorks'
import TopDoctors from '@/components/home/TopDoctors'
import SpecialtiesSection from '@/components/home/SpecialtiesSection'
import VideoSection from '@/components/home/VideoSection'
import MapSection from '@/components/home/MapSection'
import Footer from '@/components/shared/Footer'

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <TopDoctors />
      <SpecialtiesSection />
      <VideoSection />
      <MapSection />
      <Footer />
    </div>
  )
}
import Navbar from '@/components/shared/Navbar'
import HeroSection from '@/components/home/HeroSection'
import FeaturesSection from '@/components/home/FeaturesSection'
import HowItWorks from '@/components/home/HowItWorks'
import VideoSection from '@/components/home/VideoSection'
import MapSection from '@/components/home/MapSection'
import Footer from '@/components/shared/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />
      <VideoSection />
      <MapSection />
      <Footer />
    </>
  )
}
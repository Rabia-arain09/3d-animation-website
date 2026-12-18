import Navbar from "@/components/Navbar";
import HeadphoneScrollCanvas from "@/components/HeadphoneScrollCanvas";
import FeaturedLineupSection from "@/components/FeaturedLineupSection";
import AudioLabSection from "@/components/AudioLabSection";
import SpecsSection from "@/components/SpecsSection";
import ReviewsAndVipSection from "@/components/ReviewsAndVipSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050505] text-white">
      <Navbar />
      <HeadphoneScrollCanvas />
      <FeaturedLineupSection />
      <AudioLabSection />
      <SpecsSection />
      <ReviewsAndVipSection />
      <Footer />
    </main>
  );
}

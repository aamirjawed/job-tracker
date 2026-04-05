import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero"
import BookmarkSection from "@/components/BookmarkSection"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="bg-[#020617] text-white overflow-x-hidden">

      <Hero />
      <BookmarkSection />

    </div>
  );
}
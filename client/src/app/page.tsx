import HeroSection from "./components/landing/HeroSection";
import FeaturesSection from "./components/landing/FeaturesSection";
import Navbar from "./components/landing/NavBar";
import Benefits from "./components/landing/Benefits";
import TestimonialsFAQ from "./components/landing/Testimanials";
import ChatbotPopup from "./components/landing/ChatBotPopUp";
import Footer from "./components/landing/Footer";

export default function Home() {
  return (
    <main>
      <Navbar/>
      <HeroSection />
      <FeaturesSection />
      <Benefits/>
      <TestimonialsFAQ/>
      <Footer/>
      <ChatbotPopup/>
    </main>
  );
}

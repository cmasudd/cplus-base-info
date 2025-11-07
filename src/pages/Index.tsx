import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectInfo from "@/components/ProjectInfo";
import Stations from "@/components/Stations";
import MapSection from "@/components/MapSection";
import Deliverables from "@/components/Deliverables";
import CenterInfo from "@/components/CenterInfo";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProjectInfo />
        <Stations />
        <MapSection />
        <Deliverables />
        <CenterInfo />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

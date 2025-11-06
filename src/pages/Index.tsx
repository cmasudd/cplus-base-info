import Hero from "@/components/Hero";
import ProjectInfo from "@/components/ProjectInfo";
import Stations from "@/components/Stations";
import Deliverables from "@/components/Deliverables";
import CenterInfo from "@/components/CenterInfo";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProjectInfo />
      <Stations />
      <Deliverables />
      <CenterInfo />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;

import { Button } from "@/components/ui/button";
import logoCmas from "@/assets/logo-proyecto.png";
import heroImage from "@/assets/proyecto-landscape.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Paisaje Región Metropolitana" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex justify-center mb-8">
            <img 
              src={logoCmas} 
              alt="Centro C+ Logo" 
              className="h-32 md:h-40 w-auto drop-shadow-2xl"
            />
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Proyecto <span className="text-secondary">Línea de Bases Públicas</span> <br />
            Región Metropolitana
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
            Sistema integral de monitoreo ambiental continuo para calidad de aire, 
            agua y nivel de agua en la Región Metropolitana
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8"
              onClick={() => scrollToSection("estaciones")}
            >
              Ver Estaciones
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 backdrop-blur-sm"
              onClick={() => scrollToSection("proyecto")}
            >
              Sobre el Proyecto
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg 
            className="w-6 h-6 text-white/60" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { Button } from "@/components/ui/button";
import logoCmas from "@/assets/logo-proyecto.png";
import heroImage from "@/assets/proyecto-landscape.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="flex justify-center w-full" id="hero">
      <div className="w-full max-w-6xl px-4 py-16 sm:py-24">
        <div 
          className="flex min-h-[480px] flex-col gap-6 items-center justify-center text-center p-4 rounded-xl bg-cover bg-center relative overflow-hidden"
          style={{
            backgroundImage: `var(--gradient-hero), url(${heroImage})`
          }}
        >
          <div className="flex flex-col gap-4">
            <div className="flex justify-center mb-4">
              <img 
                src={logoCmas} 
                alt="Proyecto Línea de Bases Públicas Logo" 
                className="h-20 sm:h-24 w-auto drop-shadow-2xl"
              />
            </div>
            <h1 className="text-white text-4xl sm:text-6xl font-black tracking-tighter">
              Monitoreo Ambiental Continuo
            </h1>
            <p className="text-gray-200 text-base sm:text-lg max-w-2xl mx-auto">
              Sistema integral de monitoreo para calidad de aire, agua y nivel de agua en la Región Metropolitana
            </p>
          </div>
          <Button 
            size="lg"
            className="bg-teal-aqua hover:bg-teal-aqua/90 text-deep-blue font-bold px-8"
            onClick={() => scrollToSection("estaciones")}
          >
            Explorar Estaciones
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

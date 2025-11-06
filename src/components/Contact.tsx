import { Mail, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contacto" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              <span className="text-primary">Contáctanos</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              ¿Interesado en nuestros dispositivos o en colaborar con nosotros? 
              Estamos aquí para ayudarte
            </p>
          </div>

          <div className="bg-card rounded-2xl shadow-card p-8 md:p-12 border border-border">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="bg-gradient-primary p-4 rounded-xl">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">Email</h3>
                <a 
                  href="mailto:cmas@udd.cl" 
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  cmas@udd.cl
                </a>
              </div>

              <div className="flex flex-col items-center text-center space-y-3">
                <div className="bg-gradient-primary p-4 rounded-xl">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">Sitio Web</h3>
                <a 
                  href="https://www.cmas.udd.cl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  www.cmas.udd.cl
                </a>
              </div>

              <div className="flex flex-col items-center text-center space-y-3">
                <div className="bg-gradient-primary p-4 rounded-xl">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">Ubicación</h3>
                <p className="text-muted-foreground">
                  Facultad de Ingeniería<br />
                  Universidad del Desarrollo
                </p>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
                onClick={() => window.location.href = 'mailto:cmas@udd.cl'}
              >
                Enviar Consulta
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Target,
      title: "Misión",
      description: "Desarrollar tecnologías innovadoras para el monitoreo y análisis ambiental, contribuyendo a la sostenibilidad y calidad de vida de la sociedad."
    },
    {
      icon: Users,
      title: "Expertise",
      description: "Equipo multidisciplinario de ingenieros e investigadores especializados en diseño de dispositivos y sistemas de medición ambiental."
    },
    {
      icon: Lightbulb,
      title: "Innovación",
      description: "Soluciones autónomas, robustas y personalizables que se adaptan a las necesidades específicas de cada proyecto de investigación."
    }
  ];

  return (
    <section id="sobre-c" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Sobre <span className="text-primary">C+</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              El Centro de Investigación en Tecnologías para la Sociedad (C+) de la 
              Facultad de Ingeniería de la Universidad del Desarrollo es un referente 
              en el desarrollo de dispositivos de monitoreo ambiental.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-2xl shadow-card hover:shadow-lg-custom transition-all duration-300 border border-border"
              >
                <div className="bg-gradient-primary p-4 rounded-xl w-fit mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

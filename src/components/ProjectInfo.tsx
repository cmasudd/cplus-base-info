import mapaEstaciones from "@/assets/mapa-estaciones.jpg";

const ProjectInfo = () => {
  const objetivos = [
    {
      icon: "air",
      title: "Calidad de Aire",
      description: "6 estaciones autónomas para monitoreo continuo de parámetros de calidad de aire con sensores de PM10/2.5, CO2, CO, NO2, NO, O3, SO2 y TVOC."
    },
    {
      icon: "water_drop",
      title: "Nivel de Agua",
      description: "5 estaciones autónomas para monitoreo continuo de nivel de agua con sensores de profundidad y transmisión remota de datos."
    },
    {
      icon: "monitoring",
      title: "Calidad de Agua",
      description: "2 estaciones autónomas para monitoreo continuo de parámetros de calidad de agua: pH, conductividad y temperatura."
    }
  ];

  const ubicaciones = [
    "Yerba Loca",
    "Laguna Batuco", 
    "Laguna Carén",
    "Parque Trapiche",
    "Laguna Aculeo",
    "Diversos puntos RM"
  ];

  return (
    <section id="proyecto" className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Sobre el <span className="text-primary">Proyecto</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Informe 1: Diseño de las estaciones y ubicación de los puntos de muestreo 
              para el proyecto Línea de Bases Públicas RM
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Contexto del Proyecto</h3>
              <p className="text-muted-foreground leading-relaxed">
                Este proyecto entrega información detallada sobre las estaciones diseñadas para 
                el muestreo de parámetros de calidad de aire, agua y nivel de agua en diferentes 
                puntos de la Región Metropolitana.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Las estaciones cuentan con <strong>autonomía energética</strong> basada en paneles solares 
                y baterías, recolectan datos de forma continua, los almacenan en memoria interna y 
                los transmiten a una base de datos para visualización en línea.
              </p>
            </div>

            <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border">
              <img 
                src={mapaEstaciones} 
                alt="Mapa de ubicaciones" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {objetivos.map((objetivo, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-2xl shadow-card hover:shadow-lg-custom transition-all duration-300 border border-border"
              >
                <div className="flex items-center justify-center w-16 h-16 rounded-xl mb-6" style={{ background: 'linear-gradient(135deg, hsl(204 83% 22%), hsl(168 56% 54%))' }}>
                  <span className="material-symbols-outlined text-white text-4xl">{objetivo.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {objetivo.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {objetivo.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-muted/50 rounded-xl p-8 border border-border">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-primary text-3xl flex-shrink-0 mt-1">location_on</span>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  Ubicaciones de Monitoreo
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {ubicaciones.map((ubicacion, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-secondary">●</span>
                      <span className="text-sm text-muted-foreground">{ubicacion}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectInfo;

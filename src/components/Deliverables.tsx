import { CheckCircle2, Database, MapPinned, FileText } from "lucide-react";

const Deliverables = () => {
  const entregables = [
    {
      icon: CheckCircle2,
      title: "Estaciones de Monitoreo Remoto",
      description: "13 estaciones autónomas distribuidas en la Región Metropolitana",
      items: [
        "6 estaciones de calidad de aire",
        "5 estaciones de nivel de agua",
        "2 estaciones de calidad de agua"
      ]
    },
    {
      icon: Database,
      title: "Visor de Datos Remotos",
      description: "Plataforma de visualización online de datos transmitidos",
      items: [
        "Acceso en tiempo real a mediciones",
        "Gráficos y análisis de tendencias",
        "Exportación de datos históricos"
      ]
    },
    {
      icon: MapPinned,
      title: "Ubicación e Instalación",
      description: "Determinación y ejecución de instalación de estaciones",
      items: [
        "Análisis de ubicaciones óptimas",
        "Instalación profesional en terreno",
        "Verificación de operación continua"
      ]
    },
    {
      icon: FileText,
      title: "Informes Mensuales",
      description: "Seguimiento y análisis durante 1 año",
      items: [
        "Recepción y análisis de datos mensuales",
        "Revisión de sistemas y sensores",
        "Asistencia para mantención de estaciones"
      ]
    }
  ];

  return (
    <section id="entregables" className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              <span className="text-primary">Entregables</span> del Proyecto
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Componentes y servicios incluidos en el proyecto de Línea de Bases Públicas RM
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {entregables.map((entregable, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-2xl shadow-card hover:shadow-lg-custom transition-all duration-300 border border-border group"
              >
                <div className="flex items-start gap-6">
                  <div className="bg-gradient-primary p-4 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <entregable.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {entregable.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {entregable.description}
                    </p>
                    <ul className="space-y-2">
                      {entregable.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-secondary mt-1">●</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-primary text-white p-8 rounded-2xl shadow-lg-custom">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-3">Compromiso a Largo Plazo</h3>
              <p className="text-white/90 max-w-2xl mx-auto">
                El Centro C+ garantiza aseguramiento de recepción y análisis de datos durante 
                <strong> 1 año completo</strong> después de la instalación, con revisión continua 
                de sistemas y asistencia técnica para la mantención de todas las estaciones.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deliverables;

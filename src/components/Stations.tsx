import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import estacionAireDetalle from "@/assets/estacion-aire-detalle.jpg";
import estacionAireAbierta from "@/assets/estacion-aire-abierta.jpg";
import estacionAgua from "@/assets/estacion-agua-3d.jpg";
import estacionNivel from "@/assets/estacion-nivel.jpg";

const Stations = () => {
  const stations = [
    {
      name: "Estaciones de Calidad de Aire",
      count: "6 unidades",
      image: estacionAireAbierta,
      description: "Estaciones autónomas para monitoreo continuo de parámetros de calidad de aire en ambientes no controlados",
      specs: {
        "Energía": "Módulo 12-24Vdc, panel solar 100W/12V, banco litio/plomo",
        "Procesamiento": "Microcontrolador ESP32",
        "Datalogger": "Registro en microSD cada 1 minuto",
        "Transmisión": "Antena GSM/4G, envío cada 1 hora",
        "Sensores Aire": "PM10/2.5, CO2, CO, NO2, NO, O3, SO2, TVOC",
        "Meteorológicos": "Velocidad/dirección viento, T°, humedad, lluvia, radiación solar"
      },
      badges: ["Autónoma", "Solar", "Telemetría 4G"]
    },
    {
      name: "Estaciones de Calidad de Agua",
      count: "2 unidades",
      image: estacionAgua,
      description: "Estaciones para medición continua de parámetros fisicoquímicos del agua",
      specs: {
        "Energía": "Módulo 12-24Vdc, panel solar 50W/12V, banco litio",
        "Procesamiento": "Microcontrolador ESP32",
        "Datalogger": "Registro en microSD cada 30 minutos",
        "Transmisión": "Antena GSM/4G, envío cada 12 horas",
        "Sensores": "pH (Atlas Scientific mini), Conductividad (Atlas K0.1), Temperatura (DS18b20)",
        "Interfaz": "Placa con reset, slot SD, indicadores LED"
      },
      badges: ["Autónoma", "Solar", "Multiparamétrica"]
    },
    {
      name: "Estaciones de Nivel de Agua",
      count: "5 unidades",
      image: estacionNivel,
      description: "Medición continua de nivel de agua en diversos cuerpos hídricos de la RM",
      specs: {
        "Energía": "Módulo 12-24Vdc, panel solar 50W/12V, banco litio",
        "Procesamiento": "Microcontrolador ESP32",
        "Datalogger": "Registro en microSD cada 1 hora",
        "Transmisión": "Antena GSM/4G, envío cada 12 horas",
        "Sensores": "Sensor de profundidad (CWT-WLS), Sensor distancia (A01A-15)",
        "Timer": "Reloj digital o por telemetría"
      },
      badges: ["Autónoma", "Solar", "Alta Precisión"]
    }
  ];

  return (
    <section id="estaciones" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Estaciones de <span className="text-primary">Monitoreo</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Sistemas diseñados por el Centro C+ para monitoreo ambiental continuo 
              con autonomía energética y transmisión remota de datos
            </p>
          </div>

          <div className="space-y-12">
            {stations.map((station, index) => (
              <Card 
                key={index}
                className="overflow-hidden hover:shadow-lg-custom transition-all duration-300 border-2 hover:border-primary/30"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="aspect-square md:aspect-auto overflow-hidden bg-muted">
                    <img 
                      src={station.image} 
                      alt={station.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex flex-col">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-2xl font-bold text-foreground">
                          {station.name}
                        </CardTitle>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                          {station.count}
                        </Badge>
                        {station.badges.map((badge, i) => (
                          <Badge key={i} variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                      <CardDescription className="text-base">
                        {station.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="flex-1">
                      <h4 className="font-semibold text-foreground mb-4">Especificaciones Técnicas:</h4>
                      <div className="space-y-3">
                        {Object.entries(station.specs).map(([key, value], i) => (
                          <div key={i} className="grid grid-cols-3 gap-4 text-sm">
                            <div className="font-medium text-foreground col-span-1">{key}:</div>
                            <div className="text-muted-foreground col-span-2">{value}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 p-6 bg-card rounded-xl border border-border shadow-card">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-primary p-3 rounded-lg flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Pruebas y Validación</h4>
                <p className="text-sm text-muted-foreground">
                  Todas las estaciones son sometidas a pruebas exhaustivas en el laboratorio del Centro C+ UDD, 
                  donde se realizan mediciones continuas que son corroboradas con sensores de referencia para 
                  asegurar la precisión y confiabilidad de los datos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stations;

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import eoloMp from "@/assets/eolo-mp.jpg";
import estacionAutonoma from "@/assets/estacion-autonoma.jpg";
import hiriPro from "@/assets/hiri-pro.jpg";
import hiriMini from "@/assets/hiri-mini.jpg";

const Products = () => {
  const products = [
    {
      name: "EOLO MP",
      image: eoloMp,
      description: "Solución flexible y autónoma para monitoreo de calidad del aire",
      features: [
        "Doble alimentación: Red eléctrica 24V o batería 100Wh",
        "Autonomía hasta 15 horas con batería",
        "Pantalla OLED con datos en tiempo real",
        "Datalogger con registro en tarjeta SD",
        "Múltiples opciones de cabezal (TSP, MP10/2.5/1)"
      ],
      badges: ["Portátil", "Alta Autonomía", "Datalogger"]
    },
    {
      name: "Estación Autónoma",
      image: estacionAutonoma,
      description: "Solución robusta para medición continua de parámetros ambientales",
      features: [
        "Sistema modular de baterías de litio recargables",
        "Compatible con carga solar y 12-24V",
        "Sensores configurables según proyecto",
        "Transmisión remota vía GSM/4G/RF",
        "Monitoreo de calidad del aire y meteorología"
      ],
      badges: ["Modular", "Telemetría", "Solar Compatible"]
    },
    {
      name: "HIRI PRO",
      image: hiriPro,
      description: "Sensor profesional de material particulado con conectividad avanzada",
      features: [
        "Batería 18650 de 3000 mAh (7 horas de autonomía)",
        "GPS y conectividad 4G integrados",
        "Interfaz local con pantalla y controles",
        "Indicador LED RGB multifuncional",
        "Operación completamente autónoma"
      ],
      badges: ["GPS", "4G", "Profesional"]
    },
    {
      name: "HIRI MINI",
      image: hiriMini,
      description: "Sensor compacto de material particulado para monitoreo continuo",
      features: [
        "Batería 16340 de 700 mAh (3 horas de autonomía)",
        "Alimentación continua vía USB-C",
        "Datalogger local en tarjeta microSD",
        "Integración con app móvil",
        "Registro cada 10 segundos"
      ],
      badges: ["Compacto", "USB-C", "App Móvil"]
    }
  ];

  return (
    <section id="productos" className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Nuestros <span className="text-primary">Productos</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Dispositivos diseñados y desarrollados por C+ para el monitoreo 
              profesional de calidad del aire y parámetros ambientales
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <Card 
                key={index}
                className="overflow-hidden hover:shadow-lg-custom transition-all duration-300 border-2 hover:border-primary/30"
              >
                <div className="aspect-video w-full overflow-hidden bg-muted">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-2xl font-bold text-foreground">
                      {product.name}
                    </CardTitle>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {product.badges.map((badge, i) => (
                      <Badge key={i} variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                  <CardDescription className="text-base">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold text-foreground mb-3">Características principales:</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-secondary mt-1">●</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 p-6 bg-muted/50 rounded-xl border border-border">
            <p className="text-sm text-muted-foreground text-center">
              <strong>Nota:</strong> Estos dispositivos han sido diseñados y desarrollados por el Centro C+ de la Universidad del Desarrollo. 
              Su uso, reproducción o implementación requiere autorización expresa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;

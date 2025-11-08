const CenterInfo = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Centro <span className="text-primary">C+</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Centro de Investigación en Tecnologías para la Sociedad
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-card p-8 rounded-2xl shadow-card border border-border">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6" style={{ background: 'linear-gradient(135deg, hsl(204 83% 22%), hsl(168 56% 54%))' }}>
                <span className="material-symbols-outlined text-white text-3xl">school</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Universidad del Desarrollo</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                La Universidad del Desarrollo es una de las principales instituciones de enseñanza 
                e investigación en Chile. Con más de 30 años formando profesionales y generando 
                conocimiento útil para los desafíos del siglo XXI.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl shadow-card border border-border">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6" style={{ background: 'linear-gradient(135deg, hsl(204 83% 22%), hsl(168 56% 54%))' }}>
                <span className="material-symbols-outlined text-white text-3xl">psychology</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Centro C+</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Fundado en 2022, C+ es un centro de investigación interdisciplinario reconocido 
                por el impacto social de sus proyectos a partir de investigación aplicada, desarrollo 
                tecnológico contextualizado e innovación al servicio de la sociedad.
              </p>
            </div>
          </div>

          <div className="bg-card p-8 rounded-2xl shadow-card border border-border mb-8">
            <div className="flex items-start gap-6">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, hsl(204 83% 22%), hsl(168 56% 54%))' }}>
                <span className="material-symbols-outlined text-white text-3xl">science</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Grupo de Investigación EnviroHealth Dynamics
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  El grupo EnviroHealth Dynamics trabaja en el entendimiento de fenómenos ambientales 
                  dinámicos en la interfaz aire-agua-suelos. Ha desarrollado sistemas de monitoreo y 
                  sensoramiento de variables fisicoquímicas para aumentar la resolución espacial de 
                  fenómenos ambientales.
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-start gap-2">
                    <span className="text-secondary mt-1">●</span>
                    <span className="text-sm text-muted-foreground">
                      Aumento de resolución espacio-temporal de datos ambientales
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-secondary mt-1">●</span>
                    <span className="text-sm text-muted-foreground">
                      Herramientas de gestión hiperlocal de recursos naturales
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-secondary mt-1">●</span>
                    <span className="text-sm text-muted-foreground">
                      Caracterización de sistemas sensoriales ambientales
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-secondary mt-1">●</span>
                    <span className="text-sm text-muted-foreground">
                      Proyectos a lo largo de Chile
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-2xl shadow-card border border-border">
            <div className="flex items-start gap-6">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, hsl(204 83% 22%), hsl(168 56% 54%))' }}>
                <span className="material-symbols-outlined text-white text-3xl">groups</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Servicios de Monitoreo Ambiental
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  El Centro C+ ofrece servicios de monitoreo ambiental remoto para organizaciones 
                  externas. Cuenta con experticia técnica multidisciplinaria y laboratorios especializados:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground text-sm mb-2">Expertise Técnica</h4>
                    <p className="text-xs text-muted-foreground">
                      Química, geológica, bioquímica, mecánica, informática, electrónica y diseño
                    </p>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground text-sm mb-2">Laboratorios</h4>
                    <p className="text-xs text-muted-foreground">
                      Desarrollo tecnológico, calibración de sensores y química analítica
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CenterInfo;

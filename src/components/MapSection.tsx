import StationsMap from "./StationsMap";

const MapSection = () => {
  return (
    <section className="flex justify-center w-full bg-light-gray dark:bg-black/20 py-16 sm:py-24" id="network">
      <div className="flex flex-col gap-8 w-full max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-deep-blue dark:text-white text-3xl sm:text-4xl font-bold tracking-tight">
            Red de Estaciones de Monitoreo
          </h2>
          <p className="mt-2 text-dark-slate dark:text-gray-400 max-w-xl mx-auto">
            Explora nuestra red de 13 estaciones distribuidas en la Región Metropolitana. Haz clic en los marcadores para ver detalles de cada estación.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="flex items-center gap-3 p-4 rounded-lg bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-800">
            <div className="text-3xl">🌪</div>
            <div>
              <p className="font-bold text-deep-blue dark:text-white">Calidad de Aire</p>
              <p className="text-sm text-dark-slate dark:text-gray-400">6 estaciones</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-lg bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-800">
            <div className="text-3xl">💧</div>
            <div>
              <p className="font-bold text-deep-blue dark:text-white">Calidad de Agua</p>
              <p className="text-sm text-dark-slate dark:text-gray-400">2 estaciones</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-lg bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-800">
            <div className="text-3xl">📏</div>
            <div>
              <p className="font-bold text-deep-blue dark:text-white">Nivel de Agua</p>
              <p className="text-sm text-dark-slate dark:text-gray-400">5 estaciones</p>
            </div>
          </div>
        </div>

        <StationsMap />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 rounded-lg bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-800">
            <h3 className="font-bold text-deep-blue dark:text-white mb-2">Ubicaciones</h3>
            <ul className="text-sm text-dark-slate dark:text-gray-400 space-y-1">
              <li>• Santuario Yerba Loca</li>
              <li>• Laguna Batuco</li>
              <li>• Laguna Carén</li>
              <li>• Humedal Parque Trapiche</li>
              <li>• Laguna Aculeo</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-800">
            <h3 className="font-bold text-deep-blue dark:text-white mb-2">Características</h3>
            <ul className="text-sm text-dark-slate dark:text-gray-400 space-y-1">
              <li>• Transmisión de datos cada 12 horas</li>
              <li>• Registro continuo en memoria SD</li>
              <li>• Autonomía con energía solar</li>
              <li>• Acceso remoto a datos en tiempo real</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;

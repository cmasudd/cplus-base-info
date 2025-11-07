const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-center border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="flex items-center justify-between whitespace-nowrap px-4 sm:px-10 py-3 w-full max-w-6xl">
        <a className="flex items-center gap-2 text-deep-blue dark:text-white" href="#hero">
          <span className="material-symbols-outlined text-teal-aqua text-2xl">public</span>
          <h2 className="text-xl font-bold">Línea de Bases RM</h2>
        </a>
        
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <nav className="flex items-center gap-9">
            <a href="#proyecto" className="text-dark-slate dark:text-gray-300 hover:text-deep-blue dark:hover:text-teal-aqua text-sm font-medium transition-colors">Proyecto</a>
            <a href="#estaciones" className="text-dark-slate dark:text-gray-300 hover:text-deep-blue dark:hover:text-teal-aqua text-sm font-medium transition-colors">Estaciones</a>
            <a href="#entregables" className="text-dark-slate dark:text-gray-300 hover:text-deep-blue dark:hover:text-teal-aqua text-sm font-medium transition-colors">Entregables</a>
            <a href="#centro" className="text-dark-slate dark:text-gray-300 hover:text-deep-blue dark:hover:text-teal-aqua text-sm font-medium transition-colors">Centro C+</a>
          </nav>
          <a 
            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-deep-blue hover:bg-deep-blue/90 text-white text-sm font-bold tracking-wide transition-colors" 
            href="#contacto"
          >
            <span className="truncate">Contacto</span>
          </a>
        </div>
        
        <button className="md:hidden p-2 rounded-md text-foreground">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
};

export default Header;

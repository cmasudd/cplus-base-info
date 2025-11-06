const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm opacity-90">
            © {new Date().getFullYear()} Centro de Investigación en Tecnologías para la Sociedad (C+)
          </p>
          <p className="text-xs opacity-75 mt-2">
            Facultad de Ingeniería - Universidad del Desarrollo
          </p>
          <p className="text-xs opacity-60 mt-4 max-w-3xl mx-auto">
            Material confidencial. Su uso, reproducción o difusión está restringida sin 
            autorización del Centro C+ y la Universidad del Desarrollo.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

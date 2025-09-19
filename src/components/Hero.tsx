import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen pt-20 flex items-center">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/hero-background.jpg)',
        }}
      ></div>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Company logo */}
          <div className="mb-8 animate-fadeIn">
            <img 
              src="/logo-mirella-new.png" 
              alt="Mirella Salgados - Salgados Artesanais" 
              className="h-64 md:h-80 w-auto mx-auto drop-shadow-2xl"
            />
          </div>

          {/* H1 - Company name */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fadeIn drop-shadow-lg">
            Mirella Salgados
          </h1>

          {/* H2 - Company description */}
          <h2 className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fadeIn drop-shadow-md">
            Salgados artesanais que transformam qualquer evento em uma experiência inesquecível. 
            Tradição, qualidade e sabor em cada produto.
          </h2>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeIn">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => window.open("https://wa.me/5513988627124", "_blank")}
              className="text-lg px-8 py-6"
            >
              Faça seu pedido agora
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection("servicos")}
              className="text-lg px-8 py-6 border-primary/30 text-primary hover:bg-primary/10"
            >
              Conheça nossos serviços
            </Button>
          </div>

          {/* Key features */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fadeIn">
            <div className="text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-3xl mb-3">🥟</div>
              <h3 className="font-semibold text-gray-800 mb-2">Ingredientes selecionados</h3>
              <p className="text-gray-600 text-sm">Qualidade em cada ingrediente para garantir o melhor sabor</p>
            </div>
            
            <div className="text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-3xl mb-3">🎉</div>
              <h3 className="font-semibold text-gray-800 mb-2">Para todos os eventos</h3>
              <p className="text-gray-600 text-sm">Festas, escolas, hospitais e muito mais</p>
            </div>
            
            <div className="text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-3xl mb-3">⭐</div>
              <h3 className="font-semibold text-gray-800 mb-2">Tradição familiar</h3>
              <p className="text-gray-600 text-sm">Receitas tradicionais passadas de geração em geração</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
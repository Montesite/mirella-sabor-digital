import { ProductCarousel } from "@/components/ProductCarousel";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-muted/30 to-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Sobre nós
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Uma história de paixão, tradição e dedicação aos melhores salgados artesanais
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Nossa história</h3>
              <div className="space-y-6 text-muted-foreground">
                <p>
                  A Mirella Salgados nasceu do desejo de transformar paixão em negócio. O que começou como 
                  uma tradição familiar, preparando salgados caseiros em encontros e comemorações, tornou-se 
                  uma empresa dedicada a oferecer qualidade, sabor e excelência no atendimento.
                </p>
                <p>
                  Desde o início, nosso compromisso sempre foi preparar produtos com ingredientes selecionados, 
                  massas leves e recheios generosos, mantendo o cuidado artesanal em cada detalhe. Cada salgado 
                  é elaborado para proporcionar uma experiência única, unindo sabor e frescor a um atendimento de confiança.
                </p>
                <p>
                  Com dedicação e constante aprimoramento, a Mirella Salgados conquistou espaço no mercado, 
                  atendendo festas, eventos corporativos e celebrações de todos os tipos. Nossa missão é tornar 
                  cada ocasião mais especial, oferecendo produtos que unem tradição, qualidade e carinho.
                </p>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="space-y-8">
              <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 shadow-sm">
                <div className="text-primary text-3xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Missão</h3>
                <p className="text-muted-foreground">
                  Proporcionar momentos especiais através de salgados preparados com qualidade, sabor e dedicação, 
                  tornando cada evento único e inesquecível.
                </p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 shadow-sm">
                <div className="text-accent text-3xl mb-4">👁️</div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Visão</h3>
                <p className="text-muted-foreground">
                  Ser referência em salgados artesanais na região, reconhecida pela excelência no sabor, 
                  inovação e compromisso com nossos clientes.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Qualidade</h3>
              <p className="text-muted-foreground text-sm">Ingredientes selecionados e processos rigorosos</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Tradição</h3>
              <p className="text-muted-foreground text-sm">Receitas familiares com muito carinho</p>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Confiança</h3>
              <p className="text-muted-foreground text-sm">Atendimento de excelência e pontualidade</p>
            </div>
          </div>
        </div>

        {/* Product Gallery Carousel */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Nossos produtos
          </h3>
          <ProductCarousel />
        </div>
      </div>
    </section>
  );
};

export default About;
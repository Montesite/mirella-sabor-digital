import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: "🎉",
      title: "Festas e eventos",
      description: "Salgados especiais para aniversários, casamentos, formuras e celebrações em geral",
      features: ["Variedade completa", "Entrega pontual", "Embalagem especial"]
    },
    {
      icon: "🏫",
      title: "Institucionais",
      description: "Fornecimento para escolas, faculdades, hospitais e empresas",
      features: ["Cardápio personalizado", "Entregas programadas", "Preços especiais"]
    },
    {
      icon: "☕",
      title: "Coffee break",
      description: "Opções para cafés da manhã, tarde e eventos corporativos",
      features: ["Salgados variados", "Apresentação elegante", "Atendimento profissional"]
    },
    {
      icon: "🍽️",
      title: "Lanchonetes",
      description: "Fornecimento regular para lanchonetes e pontos de venda",
      features: ["Produtos frescos", "Entrega diária", "Parceria confiável"]
    }
  ];

  return (
    <section id="servicos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nossos serviços
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Soluções completas em salgados artesanais para diversos segmentos e ocasiões especiais
            </p>
          </div>

          {/* Services grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant="outline" 
                  className="w-full border-primary/30 text-primary hover:bg-primary/10"
                  onClick={() => window.open("https://wa.me/5513988627124", "_blank")}
                >
                  Solicitar orçamento
                </Button>
              </div>
            ))}
          </div>

          {/* Specialties */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/10">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-foreground mb-4">Nossas especialidades</h3>
              <p className="text-muted-foreground">
                Variedade de salgados preparados com ingredientes frescos e receitas tradicionais
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4">
                <div className="text-2xl mb-2">🥟</div>
                <p className="text-sm font-medium">Coxinhas</p>
              </div>
              <div className="p-4">
                <div className="text-2xl mb-2">🧀</div>
                <p className="text-sm font-medium">Pão de queijo</p>
              </div>
              <div className="p-4">
                <div className="text-2xl mb-2">🥙</div>
                <p className="text-sm font-medium">Esfirras</p>
              </div>
              <div className="p-4">
                <div className="text-2xl mb-2">🥐</div>
                <p className="text-sm font-medium">Enroladinhos</p>
              </div>
              <div className="p-4">
                <div className="text-2xl mb-2">🍕</div>
                <p className="text-sm font-medium">Mini pizzas</p>
              </div>
              <div className="p-4">
                <div className="text-2xl mb-2">🥪</div>
                <p className="text-sm font-medium">Sanduíches</p>
              </div>
              <div className="p-4">
                <div className="text-2xl mb-2">🍰</div>
                <p className="text-sm font-medium">Quiches</p>
              </div>
              <div className="p-4">
                <div className="text-2xl mb-2">➕</div>
                <p className="text-sm font-medium">E muito mais</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
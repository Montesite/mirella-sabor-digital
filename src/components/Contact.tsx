import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-gradient-to-b from-muted/30 to-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Entre em contato
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Estamos prontos para atender seu pedido. Entre em contato e faça seu orçamento
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div className="space-y-8">
              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-primary/10 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <span className="text-xl">📱</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                    <p className="text-muted-foreground mb-4">(13) 98862-7124</p>
                    <Button 
                      variant="hero"
                      size="sm"
                      onClick={() => window.open("https://wa.me/5513988627124", "_blank")}
                    >
                      Conversar no WhatsApp
                    </Button>
                  </div>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-primary/10 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Email</h3>
                    <p className="text-muted-foreground">mirellasalgadosfestaspg@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-primary/10 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Endereço</h3>
                    <p className="text-muted-foreground">
                      Av. Frei Vicente Saldos, 365 - Loja 03/04<br />
                      Ribeirópolis - Praia Grande/SP
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-primary/10 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <span className="text-xl">🕒</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Horário de funcionamento</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Segunda: 08:00 às 17:00</p>
                      <p>Terça a Sexta: 08:00 às 18:00</p>
                      <p>Sábado: agendar horário</p>
                      <p>Domingo: Fechado</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-xl border border-primary/10 shadow-sm">
              <h3 className="font-semibold text-foreground mb-4">Nossa localização</h3>
              <div className="bg-muted/30 rounded-lg p-4 text-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.123456789!2d-46.4123456!3d-24.0123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAv.%20Frei%20Vicente%20Saldos%2C%20365%20-%20Ribeir%C3%B3polis%2C%20Praia%20Grande%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                  title="Localização da Mirella Salgados"
                />
              </div>
            </div>
          </div>

          {/* Social media */}
          <div className="mt-12 text-center">
            <h3 className="font-semibold text-foreground mb-6">Siga-nos nas redes sociais</h3>
            <div className="flex justify-center space-x-6">
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open("https://instagram.com/mirellasalgadosoficial", "_blank")}
                className="border-primary/30 text-primary hover:bg-primary/10"
              >
                📷 Instagram
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open("https://facebook.com/mirellasalgadosoficial", "_blank")}
                className="border-primary/30 text-primary hover:bg-primary/10"
              >
                👥 Facebook
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
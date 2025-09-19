import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const salgadosImages = [
  { src: "/assets/salgados-1.jpg", alt: "Salgados artesanais Mirella - Coxinhas e esfihas" },
  { src: "/assets/salgados-2.jpg", alt: "Variedade de salgados artesanais frescos" },
  { src: "/assets/salgados-3.jpg", alt: "Salgados assados dourados e crocantes" },
  { src: "/assets/salgados-4.jpg", alt: "Deliciosos salgados para festas e eventos" },
  { src: "/assets/salgados-5.jpg", alt: "Mesa completa com salgados e bebidas" },
  { src: "/assets/salgados-6.jpg", alt: "Cesta de salgados frescos e quentinhos" },
  { src: "/assets/salgados-7.jpg", alt: "Mesa servida com variedades de salgados" },
  { src: "/assets/salgados-8.jpg", alt: "Coxinhas tradicionais em cestinha" },
  { src: "/assets/salgados-9.jpg", alt: "Apresentação elegante de salgados gourmet" },
  { src: "/assets/salgados-10.jpg", alt: "Caixas de salgados organizadas para entrega" },
  { src: "/assets/salgados-11.jpg", alt: "Coxinhas douradas em caixa de transporte" },
  { src: "/assets/salgados-12.jpg", alt: "Mix de coxinhas e rolinhos organizados" },
  { src: "/assets/salgados-13.jpg", alt: "Prato gourmet com salgados especiais" },
  { src: "/assets/salgados-14.jpg", alt: "Torta salgada artesanal decorada" },
  { src: "/assets/salgados-15.jpg", alt: "Mesa de frios e salgados para eventos" },
  { src: "/assets/salgados-16.jpg", alt: "Torta especial cortada e apresentada" },
  { src: "/assets/salgados-17.jpg", alt: "Esfihas frescas com temperos especiais" },
  { src: "/assets/salgados-18.jpg", alt: "Mesa completa para eventos empresariais" },
  { src: "/assets/salgados-19.jpg", alt: "Mesa de doces e salgados para festas" },
  { src: "/assets/salgados-20.jpg", alt: "Apresentação gourmet com variedades especiais" },
  { src: "/assets/salgados-21.jpg", alt: "Mesa de café da manhã com salgados e doces" },
  { src: "/assets/salgados-22.jpg", alt: "Torta especial com frios e petiscos" },
  { src: "/assets/salgados-23.jpg", alt: "Mesa completa com variedades para eventos" },
];

export function ProductCarousel() {
  const [selectedImage, setSelectedImage] = React.useState<string>("");

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="-ml-1">
          {salgadosImages.map((image, index) => (
            <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden border-primary/20 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0">
                    <Dialog>
                      <DialogTrigger asChild>
                        <button 
                          className="w-full h-full focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg"
                          onClick={() => setSelectedImage(image.src)}
                        >
                          <div className="aspect-square overflow-hidden rounded-lg">
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 cursor-pointer"
                            />
                          </div>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl w-[90vw] h-[90vh] p-0 border-none bg-transparent">
                        <div className="relative w-full h-full flex items-center justify-center">
                          <img
                            src={selectedImage}
                            alt="Imagem expandida dos salgados"
                            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                          />
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hover:bg-primary/20 border-primary/30" />
        <CarouselNext className="hover:bg-primary/20 border-primary/30" />
      </Carousel>
      <p className="text-center text-muted-foreground text-sm mt-4">
        Clique nas imagens para ampliar • Carrossel automático
      </p>
    </div>
  );
}
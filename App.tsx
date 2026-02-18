import React, { useState, useEffect } from 'react';
import { MessageCircle, CheckCircle2, Star, Clock, Heart, ShieldCheck, MapPin, Instagram, ChevronRight, X, ZoomIn } from 'lucide-react';
import { EXPERT_DATA, IMAGES, DIFFERENTIALS, STEPS } from './constants';

// --- Reusable Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  fullWidth = false, 
  onClick
}: { 
  children?: React.ReactNode; 
  variant?: 'primary' | 'outline' | 'whatsapp'; 
  className?: string; 
  fullWidth?: boolean;
  onClick?: () => void;
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-semibold transition-all duration-300 transform active:scale-95 shadow-lg text-sm md:text-base tracking-wide";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold-400 to-gold-600 text-white hover:shadow-gold-400/30 hover:-translate-y-1",
    outline: "border-2 border-gold-500 text-gold-600 hover:bg-gold-50",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#20bd5a] hover:shadow-green-400/30 hover:-translate-y-1"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <a 
      href={EXPERT_DATA.whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </a>
  );
};

const Section = ({ 
  children, 
  className = "", 
  id = "" 
}: { 
  children?: React.ReactNode; 
  className?: string; 
  id?: string 
}) => (
  <section id={id} className={`py-16 md:py-24 px-4 md:px-8 relative overflow-hidden ${className}`}>
    {children}
  </section>
);

const Lightbox = ({ 
  isOpen, 
  imageSrc, 
  onClose 
}: { 
  isOpen: boolean; 
  imageSrc: string; 
  onClose: () => void 
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={onClose}>
      <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white p-2">
        <X size={32} />
      </button>
      <img src={imageSrc} alt="Zoom" className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl" onClick={(e) => e.stopPropagation()} />
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openLightbox = (src: string) => {
    setCurrentImage(src);
    setLightboxOpen(true);
  };

  const backstageCaptions = [
    "Reconhecimento e Especialização",
    "Cuidado em cada detalhe",
    "Biossegurança e tecnologia de ponta", // Updated caption
    "A leveza de um novo sorriso"          // Updated caption
  ];

  return (
    <div className="font-sans text-stone-700 bg-stone-50 selection:bg-gold-200">
      <Lightbox isOpen={lightboxOpen} imageSrc={currentImage} onClose={() => setLightboxOpen(false)} />

      {/* Floating Sticky CTA Mobile */}
      <div className={`fixed bottom-4 left-4 right-4 z-40 md:hidden transition-all duration-500 ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <Button variant="whatsapp" fullWidth className="shadow-2xl">
          <MessageCircle size={20} fill="currentColor" />
          Agendar Consulta Gratuita
        </Button>
      </div>

      {/* 1. HERO SECTION */}
      <div className="relative min-h-[90vh] flex items-end bg-luxury-900 text-white overflow-hidden pt-24 md:pt-0 pb-16 md:pb-24">
        {/* Watermark */}
        <div className="absolute top-4 left-4 z-50 opacity-40 text-[10px] tracking-widest uppercase font-light text-white/80 pointer-events-none select-none">
          Material de Teste - Não Republicar
        </div>

        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Dra Michelline Maccari" 
            className="w-full h-full object-cover opacity-60 object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-900 via-luxury-900/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-900/90 via-luxury-900/40 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-3xl animate-fade-in space-y-6">
            
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-gold-500/20 border border-gold-500/30 backdrop-blur-md text-gold-400 text-[10px] uppercase tracking-widest font-bold">
              <Star size={10} fill="currentColor" />
              Cirurgiã Dentista
            </div>
            
            <h1 className="font-serif text-2xl md:text-5xl lg:text-6xl leading-tight font-medium">
              Olá, eu sou a <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-100 to-gold-400">Dra. Michelline Dornelles</span>
            </h1>
            
            <p className="text-lg md:text-xl text-stone-300 font-light leading-relaxed max-w-lg">
              Especialista em transformar sorrisos e resgatar autoestima em Balneário Camboriú. Vamos conversar sobre o seu sorriso?
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button>
                <MessageCircle size={20} />
                Agendar 1ª Consulta Gratuita
              </Button>
            </div>
            
            <p className="text-xs text-stone-400 flex items-center gap-1.5 opacity-80 pl-1">
              <Clock size={12} /> Resposta rápida • Sem compromisso
            </p>
          </div>
        </div>
      </div>

      {/* 2. WHO AM I (AUTHORITY) */}
      <Section className="bg-white">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -inset-4 border-2 border-gold-400/30 rounded-2xl transform rotate-2"></div>
              <img 
                src={IMAGES.profile} 
                alt="Dra. Michelline" 
                className="relative rounded-xl shadow-2xl w-full aspect-[4/5] object-cover object-top"
              />
            </div>
            
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl text-luxury-900">
                Mais do que dentista, sou sua parceira na busca pela sua <span className="text-gold-600 italic">melhor versão</span>.
              </h2>
              
              <p className="text-stone-600 leading-relaxed text-lg">
                Com anos de experiência em estética dental, meu foco não é apenas "tratar dentes", mas entender a pessoa por trás do sorriso. Acredito em um atendimento humano, sem pressa e totalmente transparente.
              </p>

              <ul className="space-y-4 pt-2">
                {[
                  "Atendimento personalizado e acolhedor",
                  "Tecnologia de ponta para resultados naturais",
                  "Ambiente exclusivo em Balneário Camboriú",
                  "Foco total na sua satisfação e conforto"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-gold-500 shrink-0 mt-0.5" size={20} />
                    <span className="text-stone-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                 <div className="rounded-xl overflow-hidden shadow-lg border border-stone-100">
                    <img 
                      src={IMAGES.authority_highlight} 
                      alt="Resultado Destaque" 
                      className="w-full h-auto object-cover" 
                    />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. RESULTS (VISUAL PROOF) */}
      <Section className="bg-stone-100">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl md:text-5xl text-luxury-900 mb-4">Resultados Reais</h2>
            <p className="text-stone-600">
              Veja algumas das transformações que realizamos no consultório.
              Clique nas imagens para ampliar.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {IMAGES.gallery.map((img, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer bg-stone-200 shadow-md hover:shadow-xl transition-all"
                onClick={() => openLightbox(img)}
              >
                <img 
                  src={img} 
                  alt={`Resultado ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                   <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0" />
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-center text-xs text-stone-500 mt-6 italic">
            * Resultados podem variar de pessoa para pessoa. Imagens ilustrativas de casos reais.
          </p>

          <div className="mt-10 text-center">
            <Button>
              Quero um resultado assim
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      </Section>

      {/* 4. WHY TRUST ME */}
      <Section className="bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-900">Por que escolher meu atendimento?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIFFERENTIALS.map((item, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-stone-50 border border-stone-100 hover:border-gold-200 hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-luxury-900 mb-3">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. BASTIDORES */}
      <Section className="bg-stone-50">
        <div className="container mx-auto">
           <h2 className="font-serif text-3xl text-luxury-900 mb-8 text-center">Bastidores e Detalhes</h2>
           <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 no-scrollbar">
             {IMAGES.backstage.map((img, idx) => (
               <div key={idx} className="snap-center shrink-0 w-72 md:w-80 h-96 rounded-xl overflow-hidden relative shadow-lg">
                 <img 
                   src={img} 
                   className={`w-full h-full object-cover ${idx === 0 ? 'object-top' : 'object-center'}`} 
                   alt="Bastidores" 
                 />
                 <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white text-sm font-medium">
                      {backstageCaptions[idx] || "Excelência em cada detalhe"}
                    </p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </Section>

      {/* 6. INTERMEDIATE CTA */}
      <Section className="bg-luxury-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Ainda com dúvidas?
          </h2>
          <p className="text-stone-300 text-lg mb-8">
            Não se preocupe com custos agora. A primeira conversa é totalmente gratuita para que eu possa entender seu caso e te explicar as possibilidades.
          </p>
          <Button variant="whatsapp">
            <MessageCircle size={20} />
            Agendar Primeira Consulta Gratuita
          </Button>
        </div>
      </Section>

      {/* 7. HOW IT WORKS */}
      <Section className="bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-900">Como funciona</h2>
            <p className="text-stone-600 mt-2">Simples, direto e sem burocracia</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-stone-200 -z-10"></div>

            {STEPS.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center bg-white">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-stone-100 flex items-center justify-center mb-6 shadow-sm relative">
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-gold-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </span>
                  <div className="text-gold-600">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-luxury-900 mb-2">{step.title}</h3>
                <p className="text-stone-500 text-sm max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 8. FINAL CTA */}
      <Section className="bg-white">
        <div className="container mx-auto max-w-4xl bg-gradient-to-br from-luxury-900 to-luxury-800 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold-400 via-gold-200 to-gold-400"></div>
          
          <h2 className="font-serif text-3xl md:text-5xl mb-6 relative z-10">
            Seu novo sorriso começa com uma mensagem
          </h2>
          
          <p className="text-stone-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto relative z-10">
            Dê o primeiro passo hoje. Sem compromisso, sem taxas escondidas, apenas uma conversa honesta sobre sua saúde e estética.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Button variant="primary" className="text-lg px-8 py-5">
              <MessageCircle size={24} />
              Quero Agendar Minha Avaliação
            </Button>
          </div>
          
          <p className="mt-6 text-sm text-stone-400">
            Disponibilidade limitada para novos pacientes esta semana.
          </p>
        </div>
      </Section>

      {/* 9. FOOTER */}
      <footer className="bg-stone-100 py-12 border-t border-stone-200">
        <div className="container mx-auto px-6 flex flex-col items-center text-center">
          <h3 className="font-serif text-2xl text-luxury-900 font-bold mb-2">{EXPERT_DATA.name}</h3>
          <p className="text-stone-500 mb-6">{EXPERT_DATA.profession} | {EXPERT_DATA.city}</p>
          
          <div className="flex gap-6 mb-8">
            <a href={EXPERT_DATA.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-sm text-stone-600 hover:text-[#E1306C] hover:shadow-md transition-all">
              <Instagram size={24} />
            </a>
            <a href={EXPERT_DATA.whatsappUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-sm text-stone-600 hover:text-[#25D366] hover:shadow-md transition-all">
              <MessageCircle size={24} />
            </a>
          </div>

          <div className="text-xs text-stone-400 space-y-2">
            <p>&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
            <p>Responsável Técnico: Dra. Michelline Maccari</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

import React from 'react';

const StarRating = () => (
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-sage">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ))}
  </div>
);

const SocialProof: React.FC = () => {
  const testimonials = [
    {
      quote: "Recuperei movimentos que achei que estivessem perdidos. O diferencial do Dr. Schmidt é o olhar cirúrgico: ele não trata apenas a dor, ele reconstrói a estrutura funcional.",
      name: "Ricardo Vasconcellos",
      role: "CEO & Triatleta",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
      size: "large"
    },
    {
      quote: "A precisão do diagnóstico me poupou meses de tratamentos genéricos. Sinto que voltei a ter 30 anos.",
      name: "Dra. Helena Costa",
      role: "Cirurgiã, 52 anos",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
      size: "small"
    },
    {
      quote: "O ambiente e o método transmitem uma segurança que eu nunca encontrei em outras clínicas de SP.",
      name: "Marcello Almeida",
      role: "Empresário",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
      size: "small"
    }
  ];

  return (
    <section className="py-40 md:py-60 bg-pearl relative overflow-hidden">
      {/* Elemento Decorativo de Fundo */}
      <div className="absolute top-20 left-10 text-[25vw] font-serif italic text-linen/20 pointer-events-none select-none leading-none">
        “
      </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 reveal">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.8em] font-bold text-sage mb-8 block">Clinical Results</span>
            <h2 className="text-5xl md:text-7xl font-serif text-ink tracking-tighter leading-none">
              Vozes da <br />
              <span className="italic font-normal text-ink/40">Evolução.</span>
            </h2>
          </div>
          <p className="text-sm font-light text-ink/40 max-w-xs md:text-right mt-8 md:mt-0 font-sans tracking-wide">
            A satisfação de quem não aceitou limites físicos e buscou a excelência técnica.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Depoimento Principal (Destaque) */}
          <div className="lg:col-span-7 reveal">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="w-full md:w-64 aspect-[3/4] overflow-hidden bg-linen flex-shrink-0 grayscale brightness-90 hover:grayscale-0 transition-all duration-1000">
                <img src={testimonials[0].image} alt={testimonials[0].name} className="w-full h-full object-cover" />
              </div>
              <div className="py-4">
                <StarRating />
                <p className="text-3xl md:text-4xl font-serif italic text-ink leading-[1.3] mb-12">
                  "{testimonials[0].quote}"
                </p>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-px bg-sage"></div>
                  <div>
                    <p className="text-sm font-bold text-ink uppercase tracking-widest">{testimonials[0].name}</p>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-ink/30 mt-2">{testimonials[0].role}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Depoimentos de Apoio (Grid Vertical) */}
          <div className="lg:col-span-5 flex flex-col gap-20">
            {testimonials.slice(1).map((item, idx) => (
              <div key={idx} className="reveal group" style={{ transitionDelay: `${(idx + 1) * 200}ms` }}>
                <div className="bg-linen/10 p-10 md:p-12 border-t border-linen hover:bg-linen/20 transition-all duration-500">
                  <div className="flex gap-8 items-start">
                    <div className="w-20 h-20 rounded-full overflow-hidden grayscale brightness-110 flex-shrink-0 border border-linen">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <StarRating />
                      <p className="text-xl font-serif italic text-ink/70 leading-relaxed mb-8">
                        "{item.quote}"
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="w-6 h-px bg-linen group-hover:bg-sage transition-colors"></div>
                        <div>
                          <p className="text-[11px] font-bold text-ink uppercase tracking-widest">{item.name}</p>
                          <p className="text-[9px] uppercase tracking-[0.3em] text-ink/30 mt-1">{item.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Rodapé da Seção */}
        <div className="mt-40 pt-12 border-t border-linen flex justify-between items-center reveal">
          <span className="text-[8px] uppercase tracking-[0.5em] font-bold text-ink/20 italic">Validated Excellence / 2024</span>
          <div className="flex items-center gap-4">
            <span className="text-[9px] uppercase tracking-widest text-sage font-bold">Role: Clinical Proof</span>
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <div key={i} className={`w-1 h-1 rounded-full ${i === 1 ? 'bg-sage' : 'bg-linen'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;

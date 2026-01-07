
import React from 'react';

const FinalCTA: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511988776655?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20na%20Schmidt%20Elite%20Care.";

  return (
    <section id="contact" className="py-40 md:py-64 bg-ink text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="text-[40vw] font-serif italic text-pearl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-black">Elite</div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 reveal">
        <span className="text-[10px] uppercase tracking-[0.8em] font-bold text-pearl/20 mb-12 block">Decision Point</span>
        <h2 className="text-6xl md:text-[9vw] font-serif leading-[0.85] text-pearl mb-20 tracking-tighter">
          Recupere sua <br />
          <span className="italic font-normal text-pearl/60">potência.</span>
        </h2>
        <p className="text-xl md:text-2xl font-light text-pearl/40 mb-20 max-w-xl mx-auto italic font-serif leading-relaxed">
          Você não precisa se adaptar à dor. Nossa consultoria é o primeiro passo para o seu novo padrão físico.
        </p>
        
        <div className="flex flex-col items-center gap-10">
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-sage text-pearl px-20 py-8 rounded-full text-[11px] uppercase tracking-[0.5em] font-bold hover:bg-pearl hover:text-ink transition-all shadow-2xl active:scale-95"
          >
            Falar com Especialista
          </a>
          <div className="w-12 h-px bg-pearl/10 mt-4"></div>
          <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-pearl/10">Private Healthcare — São Paulo</span>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
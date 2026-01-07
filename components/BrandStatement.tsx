
import React from 'react';

const BrandStatement: React.FC = () => {
  return (
    <section id="about" className="py-40 md:py-72 bg-pearl px-6">
      <div className="max-w-6xl mx-auto text-center reveal">
        <span className="text-[9px] uppercase tracking-[0.8em] font-bold text-ink/20 mb-16 block">Our Vision</span>
        <h2 className="text-5xl md:text-[7vw] font-serif text-ink leading-[1.1] mb-24 tracking-tighter">
          Onde a ciência encontra a <br />
          <span className="italic font-normal text-ink/40">alta costura clínica.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 text-left max-w-4xl mx-auto mt-32">
          <div className="reveal">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-sage mb-6">Diagnóstico de Precisão</h4>
            <p className="text-xl font-light text-ink/60 leading-relaxed italic border-l border-linen pl-8">
              Mapeamos cada detalhe da sua biomecânica para encontrar a causa raiz, não apenas o sintoma. Um olhar cirúrgico para uma reabilitação definitiva.
            </p>
          </div>
          <div className="reveal delay-200">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-sage mb-6">Evolução de Elite</h4>
            <p className="text-xl font-light text-ink/60 leading-relaxed italic border-l border-linen pl-8">
              Protocolos individuais que se adaptam ao seu ritmo. No Schmidt Elite, o luxo está na exclusividade do seu plano de tratamento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStatement;

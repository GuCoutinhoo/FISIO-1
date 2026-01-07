
import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { num: "01", title: "Avaliação Profunda", desc: "Mapeamento biomecânico completo para identificar não apenas a dor, mas sua origem estrutural." },
    { num: "02", title: "Plano Personalizado", desc: "Construção de um protocolo exclusivo baseado em seus objetivos de vida e limites fisiológicos." },
    { num: "03", title: "Evolução Dinâmica", desc: "Acompanhamento 1:1 com ajustes constantes conforme seu corpo responde ao tratamento." },
    { num: "04", title: "Alta com Autonomia", desc: "Finalizamos o ciclo garantindo que você tenha as ferramentas para manter o corpo livre de dor." }
  ];

  return (
    <section id="process" className="py-40 bg-off-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="mb-32 reveal">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-[1px] bg-soft-green"></div>
            <h2 className="text-sm uppercase tracking-[0.4em] font-bold text-soft-green">O Método Studio Elite</h2>
          </div>
          <h3 className="text-5xl md:text-7xl font-serif text-deep-blue leading-tight max-w-4xl">Um processo desenhado <br /> para a sua excelência.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-20">
          {steps.map((step, idx) => (
            <div key={idx} className="reveal" style={{transitionDelay: `${idx * 150}ms`}}>
              <div className="text-5xl font-serif italic text-deep-blue/10 mb-8">{step.num}</div>
              <h4 className="text-2xl font-serif text-deep-blue mb-6 border-b border-deep-blue/5 pb-4">{step.title}</h4>
              <p className="text-deep-blue/60 font-light leading-relaxed text-lg">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;

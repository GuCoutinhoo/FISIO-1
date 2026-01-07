
import React from 'react';

const Testimonials: React.FC = () => {
  const feedback = [
    { text: "Recuperei movimentos que achei que estivessem perdidos para sempre. Atendimento impecável.", author: "Luísa Mendes", info: "42 anos, Arquiteta" },
    { text: "Diferente de tudo que já tentei. O foco não é só na dor, é na vida que você quer levar.", author: "Ricardo Silva", info: "35 anos, Atleta Amador" },
    { text: "A elegância do espaço reflete a precisão técnica do tratamento. Recomendo sem ressalvas.", author: "Helena Costa", info: "58 anos, Empresária" }
  ];

  return (
    <section className="py-32 bg-off-white border-t border-deep-blue/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          {feedback.map((item, idx) => (
            <div key={idx} className="flex flex-col">
              <p className="text-lg font-serif italic text-deep-blue mb-8 leading-relaxed">
                "{item.text}"
              </p>
              <div className="mt-auto">
                <p className="text-sm font-bold text-deep-blue">{item.author}</p>
                <p className="text-xs uppercase tracking-widest text-deep-blue/40 font-medium">{item.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

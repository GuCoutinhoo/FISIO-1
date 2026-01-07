
import React from 'react';

const WhoItsFor: React.FC = () => {
  const items = [
    { title: "Dores Crônicas", label: "Persistência" },
    { title: "Lesões Esportivas", label: "Performance" },
    { title: "Pós-Cirurgia", label: "Recuperação" },
    { title: "Limitação de Movimento", label: "Liberdade" }
  ];

  return (
    <section id="who" className="py-32 bg-off-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8 reveal">
          <div className="max-w-xl">
            <h2 className="text-sm uppercase tracking-[0.4em] font-bold text-deep-blue/40 mb-6">Aplicações</h2>
            <p className="text-4xl md:text-5xl font-serif text-deep-blue">Onde o cuidado encontra a precisão técnica.</p>
          </div>
          <p className="text-lg font-light text-deep-blue/60 max-w-xs">Especialidades desenhadas para quem busca resultados mensuráveis e definitivos.</p>
        </div>
        
        <div className="border-t border-deep-blue/10">
          {items.map((item, index) => (
            <div key={index} className="border-b border-deep-blue/10 group reveal" style={{transitionDelay: `${index * 100}ms`}}>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-12 md:py-20 transition-all hover:translate-x-4 cursor-default">
                <div className="flex items-baseline gap-8">
                  <span className="text-xs font-serif italic text-deep-blue/30">0{index + 1}</span>
                  <span className="text-4xl md:text-7xl font-serif text-deep-blue group-hover:italic transition-all duration-500">
                    {item.title}
                  </span>
                </div>
                <div className="mt-4 md:mt-0 opacity-40 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs uppercase tracking-[0.3em] text-soft-green font-bold">{item.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoItsFor;

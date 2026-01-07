
import React from 'react';

const Methodology: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511988776655?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20na%20Schmidt%20Elite%20Care.";
  const steps = [
    { 
      num: "01", 
      title: "Análise Cinética", 
      desc: "Mapeamento infravermelho e clínico de cada padrão de movimento para identificar disfunções imperceptíveis ao olho comum." 
    },
    { 
      num: "02", 
      title: "Descompressão Estrutural", 
      desc: "Técnicas manuais de precisão cirúrgica para liberar tecidos profundos e restaurar a mobilidade articular imediata." 
    },
    { 
      num: "03", 
      title: "Reprogramação Neural", 
      desc: "Protocolos que ensinam o sistema nervoso a recrutar a musculatura correta, eliminando padrões de dor crônica." 
    },
    { 
      num: "04", 
      title: "Performance Sustentável", 
      desc: "Alta performance sem retrocessos através de protocolos de manutenção e fortalecimento biomecânico avançado." 
    }
  ];

  return (
    <section id="method" className="py-40 md:py-60 bg-pearl overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 mb-32 items-end gap-12">
          <div className="lg:col-span-6 reveal">
            <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-sage mb-10 block">The Scientific Approach</span>
            <h2 className="text-6xl md:text-[8vw] font-serif leading-[0.85] text-ink tracking-tighter">
              O Método <br />
              <span className="italic font-normal text-ink/40">Schmidt.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-8 reveal delay-200">
            <p className="text-xl font-light leading-relaxed text-ink/60 italic font-serif">
              "Esqueça a fisioterapia convencional. Nosso processo é cirúrgico em sua precisão e artístico em sua execução, desenhado para quem não aceita menos que a excelência física."
            </p>
          </div>
        </div>

        {/* Grid de Passos Estilo Editorial */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-linen reveal">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className={`group p-12 md:p-24 border-linen hover:bg-sage/5 transition-all duration-700 relative
                ${idx % 2 === 0 ? 'md:border-r' : ''} 
                ${idx < 2 ? 'border-b' : 'md:border-b-0 border-b'}`}
            >
              {/* Número flutuante em Background */}
              <div className="absolute top-12 right-12 text-[120px] font-serif italic text-linen/40 font-black leading-none pointer-events-none group-hover:text-sage/10 transition-colors duration-700">
                {step.num}
              </div>

              <div className="relative z-10">
                <span className="inline-block w-8 h-px bg-sage mb-10 group-hover:w-16 transition-all duration-700"></span>
                <h3 className="text-3xl md:text-4xl font-serif text-ink mb-8 group-hover:italic transition-all">
                  {step.title}
                </h3>
                <p className="text-lg font-light leading-relaxed text-ink/50 max-w-sm font-sans">
                  {step.desc}
                </p>
                
                <div className="mt-12 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
                   <span className="text-[9px] uppercase tracking-widest font-bold text-sage italic">Protocolo Nível {idx + 1}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rodapé da Seção com Linha de Assinatura */}
        <div className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 reveal">
          <div className="flex gap-4">
             <div className="w-2 h-2 rounded-full bg-sage"></div>
             <div className="w-2 h-2 rounded-full bg-linen"></div>
             <div className="w-2 h-2 rounded-full bg-linen"></div>
          </div>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-[0.5em] font-bold text-ink hover:text-sage transition-colors flex items-center gap-4"
          >
            Aprofundar no Tratamento <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Methodology;
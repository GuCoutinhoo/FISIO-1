
import React from 'react';

const Authority: React.FC = () => {
  return (
    <section className="py-32 md:py-48 bg-off-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        
        <div className="order-2 md:order-1">
          <div className="max-w-md">
            <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-soft-green mb-6">Expertise</h3>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 text-deep-blue">Dr. Henrique Schmidt</h2>
            <p className="text-xs uppercase tracking-widest text-deep-blue/50 mb-8 font-bold">Fisioterapia Especializada • CREFITO 123.456-F</p>
            
            <p className="text-lg font-light text-deep-blue/80 leading-relaxed mb-10">
              Com formação internacional e foco em biomecânica avançada, minha abordagem é pautada na ciência e no cuidado individualizado. Avaliação profunda, acompanhamento próximo e evolução mensurável.
            </p>
            
            <div className="grid grid-cols-2 gap-8 py-8 border-y border-deep-blue/10">
              <div>
                <p className="text-2xl font-serif text-deep-blue">12+</p>
                <p className="text-xs uppercase tracking-tighter text-deep-blue/60 font-medium">Anos de experiência</p>
              </div>
              <div>
                <p className="text-2xl font-serif text-deep-blue">3.5k+</p>
                <p className="text-xs uppercase tracking-tighter text-deep-blue/60 font-medium">Vidas restauradas</p>
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="aspect-[4/5] overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
            <img 
              src="https://picsum.photos/id/1012/800/1000" 
              alt="Dr. Henrique Schmidt" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Authority;

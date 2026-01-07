
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[90vh] md:min-h-screen flex items-center relative pt-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7 z-10 reveal">
          <div className="inline-block px-4 py-1 border border-deep-blue/10 rounded-full mb-8">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-deep-blue/60">
              Fisioterapia de Performance & Reabilitação
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl font-serif leading-[1.05] text-deep-blue mb-10">
            Movimento é <span className="italic">liberdade</span>. <br />
            Dor não é normal.
          </h1>
          <p className="text-xl md:text-2xl font-light text-deep-blue/70 max-w-xl mb-14 leading-relaxed">
            Tratamentos focados em recuperação real, devolvendo a você a autonomia que o corpo exige e a vida merece.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-10">
            <a 
              href="https://wa.me/5500000000000"
              className="bg-soft-green text-off-white px-12 py-6 rounded-full text-lg font-medium hover:brightness-110 transition-all shadow-xl shadow-soft-green/10 active:scale-95"
            >
              Agendar avaliação no WhatsApp
            </a>
            <a 
              href="#context"
              className="group flex items-center gap-4 text-lg font-medium py-4 transition-all"
            >
              <span className="border-b border-transparent group-hover:border-deep-blue">Entender o método</span>
              <div className="w-8 h-[1px] bg-deep-blue transition-all group-hover:w-12"></div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative hidden lg:block reveal delay-200">
          <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-3xl relative grayscale hover:grayscale-0 transition-all duration-1000">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
              alt="Physiotherapy precision" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-off-white p-10 border border-deep-blue/5 shadow-sm">
            <p className="font-serif italic text-2xl text-deep-blue">Elite Care</p>
            <p className="text-[10px] uppercase tracking-widest mt-2 font-bold opacity-40">Protocolo Individualizado</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;

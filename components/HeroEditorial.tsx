
import React from 'react';

const HeroEditorial: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511988776655?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20na%20Schmidt%20Elite%20Care.";

  const scrollToMethod = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('method');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-pearl pt-20">
      <div className="absolute left-10 bottom-24 hidden xl:block reveal">
        <p className="text-sideways text-[8px] uppercase tracking-[1.2em] text-ink/20 font-bold rotate-180">
          RECONSTRUCTING HUMAN MOTION — EST. 2024
        </p>
      </div>

      <div className="max-w-[1800px] mx-auto w-full px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-0 items-center">
          
          <div className="lg:col-span-8 z-20 reveal">
            <h1 className="text-[16vw] lg:text-[11vw] font-serif leading-[0.8] text-ink font-black tracking-tighter">
              Sua vida, <br />
              <span className="italic font-normal pl-[6vw] lg:pl-[10vw] text-ink/90">sem limites.</span>
            </h1>
            
            <div className="mt-20 lg:ml-[10vw] flex flex-col md:flex-row items-start md:items-center gap-14">
              <div className="max-w-xs">
                <p className="text-lg font-light leading-relaxed text-ink/60 mb-8 font-sans">
                  Fisioterapia de elite. Redesenhamos sua estrutura biomecânica para que o movimento seja, novamente, uma expressão de liberdade.
                </p>
                <div className="line-accent"></div>
              </div>
              
              <div className="flex flex-col gap-6">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sage text-pearl px-14 py-6 rounded-full text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-ink hover:scale-105 transition-all shadow-2xl text-center active:scale-95"
                >
                  Agendar Avaliação
                </a>
                <a 
                  href="#method"
                  onClick={scrollToMethod}
                  className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/30 hover:text-ink transition-all text-center md:text-left py-2"
                >
                  Conheça o Método <span className="ml-2">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 relative reveal delay-300">
            <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden shadow-[80px_80px_160px_rgba(15,20,25,0.05)] bg-linen">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale brightness-95 hover:grayscale-0 transition-all duration-[2s]"
                alt="Elite Biomechanics"
              />
              <div className="absolute inset-0 bg-ink/5 pointer-events-none"></div>
            </div>
            
            <div className="absolute -bottom-10 -left-10 bg-pearl p-12 border border-linen hidden lg:block shadow-sm">
              <span className="text-[8px] uppercase tracking-[0.6em] font-bold text-sage mb-4 block">Manifesto</span>
              <p className="text-3xl font-serif italic text-ink leading-none font-bold">The <br /> Schmidt <br /> Protocol</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroEditorial;

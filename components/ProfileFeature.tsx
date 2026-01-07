
import React from 'react';

const ProfileFeature: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511988776655?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20na%20Schmidt%20Elite%20Care.";

  return (
    <section id="profile" className="py-40 md:py-64 bg-off-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          
          <div className="lg:col-span-6 relative reveal">
            <div className="aspect-[4/5] w-full overflow-hidden grayscale">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Dr. Henrique Schmidt"
              />
            </div>
            <div className="absolute -bottom-16 -right-16 bg-sage p-16 hidden lg:block shadow-2xl">
              <span className="text-pearl text-5xl font-serif italic">The Specialist</span>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 reveal delay-300">
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-sage mb-10 block">Expertise Profile</span>
            <h2 className="text-5xl md:text-7xl font-serif text-ink leading-none mb-12">Dr. Henrique <br /> Schmidt</h2>
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-ink/40 mb-12 italic">Fisioterapeuta • Especialista em Biomecânica</p>
            
            <p className="text-xl font-light leading-relaxed text-ink/70 mb-12 italic">
              "Minha missão não é consertar o que está quebrado, mas redesenhar o potencial de movimento que cada paciente carrega, eliminando barreiras que a dor impôs ao longo do tempo."
            </p>

            <div className="space-y-12">
              <div className="flex gap-16 border-t border-linen pt-12">
                <div>
                  <p className="text-4xl font-serif text-ink">15+</p>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-ink/40">Anos de Clínica</p>
                </div>
                <div>
                  <p className="text-4xl font-serif text-ink">Elite</p>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-ink/40">Standard Care</p>
                </div>
              </div>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-6 group"
              >
                <div className="w-12 h-12 rounded-full border border-linen flex items-center justify-center group-hover:bg-sage group-hover:text-pearl transition-all">
                  →
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold">Solicitar Diagnóstico</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProfileFeature;

import React from 'react';

const SpecialtiesGrid: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511988776655?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20na%20Schmidt%20Elite%20Care.";
  const categories = [
    { 
      title: "Coluna", 
      label: "Hérnias & Cervicalgia", 
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      title: "Joelho", 
      label: "Reconstrução Ligamentar", 
      img: "https://images.unsplash.com/photo-1591343395082-e120087004b4?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      title: "Performance", 
      label: "Biotipo & Biomecânica", 
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop" 
    },
    { 
      title: "Atletas", 
      label: "Recuperação Acelerada", 
      img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop" 
    }
  ];

  return (
    <section id="specialties" className="py-40 bg-pearl border-y border-linen">
      <div className="max-w-[1800px] mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 reveal">
          <h2 className="text-7xl md:text-[8vw] font-serif italic text-ink leading-none tracking-tighter">
            Expertise.
          </h2>
          <div className="flex flex-col items-end">
            <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-ink/30 mb-4">Focus Areas / Vol 1.</p>
            <div className="w-24 h-px bg-linen"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-[3/4] overflow-hidden bg-linen reveal" 
              style={{transitionDelay: `${idx * 150}ms`}}
            >
              <img 
                src={cat.img} 
                className="w-full h-full object-cover grayscale brightness-105 contrast-75 opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                alt={cat.title}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-pearl/90 via-transparent to-transparent opacity-60"></div>

              <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                <span className="text-[9px] uppercase tracking-[0.6em] font-bold text-ink/40">Method 0{idx+1}</span>
                
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-4xl font-serif text-ink mb-4">{cat.title}</h3>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-ink/50 mb-8">{cat.label}</p>
                  
                  <div className="h-px bg-ink/10 w-full mb-8 group-hover:bg-sage transition-colors"></div>
                  
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[9px] uppercase tracking-widest bg-ink text-pearl px-8 py-4 opacity-0 group-hover:opacity-100 transition-all hover:bg-sage"
                  >
                    Agendar Sessão
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesGrid;
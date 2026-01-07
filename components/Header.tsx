
import React from 'react';

const Header: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511988776655?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20na%20Schmidt%20Elite%20Care.";

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    
    if (id === 'top') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      // Usando scrollIntoView que respeita o scroll-padding-top definido no html/body
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      console.warn(`Elemento com ID #${id} não encontrado.`);
    }
  };

  const navItems = [
    { name: 'Filosofia', id: 'about' },
    { name: 'Método', id: 'method' },
    { name: 'Especialidades', id: 'specialties' },
    { name: 'Especialista', id: 'profile' },
    { name: 'Contato', id: 'contact' }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[100] px-6 md:px-16 py-6 md:py-8 flex justify-between items-center bg-pearl/90 backdrop-blur-md border-b border-linen/50 transition-all duration-500">
      <a 
        href="#" 
        onClick={(e) => scrollToSection(e, 'top')} 
        className="flex flex-col leading-none group cursor-pointer"
        aria-label="Voltar ao topo"
      >
        <span className="text-[9px] uppercase tracking-[0.6em] font-medium text-ink/30 mb-1 group-hover:text-sage transition-colors">Schmidt</span>
        <span className="text-xl font-serif font-black text-ink tracking-tight uppercase italic group-hover:text-sage transition-colors">Elite Care</span>
      </a>
      
      <nav className="hidden lg:flex gap-10">
        {navItems.map((item) => (
          <a 
            key={item.id}
            href={`#${item.id}`} 
            onClick={(e) => scrollToSection(e, item.id)}
            className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 hover:text-sage py-4 transition-all relative group cursor-pointer"
          >
            {item.name}
            <span className="absolute bottom-3 left-0 w-0 h-[1px] bg-sage transition-all group-hover:w-full"></span>
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-8">
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center bg-ink text-pearl px-10 py-4 rounded-full overflow-hidden transition-all hover:bg-sage active:scale-95 shadow-xl shadow-ink/10 cursor-pointer"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold z-10">Agendar</span>
        </a>
      </div>
    </header>
  );
};

export default Header;

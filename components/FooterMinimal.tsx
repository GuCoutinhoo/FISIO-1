
import React from 'react';

const FooterMinimal: React.FC = () => {
  return (
    <footer className="bg-off-white py-32 border-t border-deep-blue/5">
      <div className="max-w-[1800px] mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-4 gap-24">
        
        <div className="lg:col-span-2">
          <div className="text-4xl font-serif tracking-tighter italic mb-12">Schmidt Elite</div>
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-deep-blue/30 leading-relaxed max-w-sm">
            Fisioterapia de alto padrão para quem exige precisão biomecânica e acompanhamento privativo.
          </p>
        </div>

        <div>
          <h5 className="text-[9px] uppercase tracking-[0.5em] font-bold text-deep-blue mb-10">Studio</h5>
          <p className="text-sm font-light text-deep-blue/60 leading-relaxed italic">
            Av. Brigadeiro Faria Lima, 4500 <br />
            Itaim Bibi, São Paulo — SP <br />
            Private Health Center
          </p>
        </div>

        <div>
          <h5 className="text-[9px] uppercase tracking-[0.5em] font-bold text-deep-blue mb-10">Contact</h5>
          <p className="text-sm font-light text-deep-blue/60 leading-relaxed italic">
            +55 11 98877 6655 <br />
            concierge@schmidtphysio.com
          </p>
        </div>

      </div>
      
      <div className="max-w-[1800px] mx-auto px-6 md:px-16 mt-32 pt-12 border-t border-deep-blue/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[8px] uppercase tracking-[0.5em] font-bold text-deep-blue/20">
        <p>© 2024 Schmidt Elite. Built for Excellence.</p>
        <div className="flex gap-12">
          <a href="#" className="hover:text-deep-blue transition-colors">Privacy</a>
          <a href="#" className="hover:text-deep-blue transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default FooterMinimal;

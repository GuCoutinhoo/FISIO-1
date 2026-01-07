
import React from 'react';

const Location: React.FC = () => {
  return (
    <footer className="bg-off-white py-24 border-t border-deep-blue/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16">
        
        <div className="md:col-span-5">
          <div className="text-2xl font-serif font-bold mb-10">STUDIO ELITE</div>
          <div className="space-y-6 text-deep-blue/70">
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-deep-blue mb-1">Endereço</p>
              <p className="text-lg font-light">Av. Brigadeiro Faria Lima, 4500 <br /> Jardim Paulistano, São Paulo — SP</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-deep-blue mb-1">Horário</p>
              <p className="text-lg font-light">Segunda a Sexta • 07:00 às 21:00</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-deep-blue mb-1">Contato</p>
              <p className="text-lg font-light">(11) 98877-6655 • contato@studioelite.com.br</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 h-80 md:h-auto rounded-xl overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all border border-black/5 shadow-inner bg-gray-200">
           {/* Placeholder for a minimalist map or aesthetic image of the clinic */}
           <img 
            src="https://picsum.photos/id/1031/1000/600" 
            alt="Interior da Clínica" 
            className="w-full h-full object-cover"
           />
        </div>

      </div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-24 pt-8 border-t border-deep-blue/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-deep-blue/30">
        <p>© 2024 Studio Elite Physiotherapy. Todos os direitos reservados.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-deep-blue">Privacidade</a>
          <a href="#" className="hover:text-deep-blue">Termos</a>
        </div>
      </div>
    </footer>
  );
};

export default Location;

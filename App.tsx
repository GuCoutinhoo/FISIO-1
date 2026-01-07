
import React from 'react';
import Header from './components/Header';
import HeroEditorial from './components/HeroEditorial';
import BrandStatement from './components/BrandStatement';
import Methodology from './components/Methodology';
import SpecialtiesGrid from './components/SpecialtiesGrid';
import ProfileFeature from './components/ProfileFeature';
import SocialProof from './components/SocialProof';
import FinalCTA from './components/FinalCTA';
import FooterMinimal from './components/FooterMinimal';

const App: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511988776655?text=Olá,%20gostaria%20de%20agendar%20uma%20avaliação%20na%20Schmidt%20Elite%20Care.";

  return (
    <div className="font-sans overflow-x-hidden bg-pearl">
      <Header />
      <HeroEditorial />
      <BrandStatement />
      <Methodology />
      <SpecialtiesGrid />
      <ProfileFeature />
      <SocialProof />
      <FinalCTA />
      <FooterMinimal />
      
      {/* Botão Flutuante Discreto - Somente Mobile */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center bg-ink text-pearl py-5 px-8 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] shadow-2xl active:scale-95 transition-all"
        >
          Agendar Avaliação
        </a>
      </div>
    </div>
  );
};

export default App;
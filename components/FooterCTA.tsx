
import React from 'react';

const FooterCTA: React.FC = () => {
  return (
    <section className="bg-deep-blue py-32 md:py-48 text-off-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-7xl font-serif mb-12 leading-tight">
          Você não precisa se <br />
          <span className="italic font-normal">adaptar à dor.</span>
        </h2>
        <p className="text-xl font-light text-off-white/60 mb-16 max-w-xl mx-auto">
          Recupere seu movimento natural e retome a rotina que você merece. Agende uma conversa diagnóstica.
        </p>
        <a 
          href="https://wa.me/5500000000000"
          className="inline-block bg-soft-green text-off-white px-12 py-6 rounded-full text-xl font-medium hover:scale-105 transition-all shadow-2xl"
        >
          Conversar com um fisioterapeuta
        </a>
      </div>
    </section>
  );
};

export default FooterCTA;

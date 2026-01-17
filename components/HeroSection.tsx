import Image from 'next/image';
import { FaCalendarAlt, FaArrowDown } from 'react-icons/fa';

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-[#1C1C1C] flex items-center justify-center px-4 py-12 md:py-20">
      <div className="max-w-4xl w-full mx-auto text-center">

        {/* Bulle avec logo */}
        <div className="inline-flex items-center gap-2 md:gap-3 lg:gap-4 bg-white rounded-full px-4 py-3 md:px-6 md:py-4 lg:px-8 lg:py-5 shadow-[0_10px_40px_rgba(113,221,174,0.3)] mb-12 md:mb-16 max-w-[95%] md:max-w-none">
          <div className="relative w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 flex-shrink-0">
            <Image
              src="/assets/2_Logo_Bulle.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
          <h2 className="text-black font-bold text-xs md:text-base lg:text-xl whitespace-nowrap">
            CRÉER UN SITE WEB <span className="underline decoration-2 underline-offset-4">VRAIMENT</span> UNIQUE
          </h2>
        </div>

        {/* Headline principal */}
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-8 px-4">
          Votre <span className="text-[#71DDAE]">site</span> doit{' '}
          <span className="text-[#71DDAE]">donner envie</span> de{' '}
          <span className="text-[#71DDAE]">rester</span>, pas de{' '}
          <span className="relative inline-block">
            <span className="text-[#71DDAE]">revenir</span>
            <span className="absolute left-0 top-1/2 w-full h-0.5 bg-[#1C1C1C] border-t-2 border-[#1C1C1C]"></span>
          </span>{' '}
          <span className="relative inline-block">
            <span className="text-[#ffffff]">en</span>
            <span className="absolute left-0 top-1/2 w-full h-0.5 bg-[#1C1C1C] border-t-2 border-[#1C1C1C]"></span>
          </span>{' '}
          <span className="relative inline-block">
            <span className="text-[#71DDAE]">arrière</span>
            <span className="absolute left-0 top-1/2 w-full h-0.5 bg-[#1C1C1C] border-t-2 border-[#1C1C1C]"></span>
          </span>
          .
        </h1>

        {/* Subheadline */}
        <p className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed mb-12 max-w-3xl mx-auto px-4">
          Design moderne, SEO solide, Suivi complet : on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 relative">
          {/* Bouton 1 - Prendre RDV */}
          <div className="relative w-full sm:w-auto flex justify-center">
            <button className="w-full sm:w-auto max-w-[250px] sm:min-w-0 sm:max-w-none lg:w-[280px] bg-gradient-to-r from-[#71DDAE] to-[#387058] text-[#1C1C1C] font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-none">
              <FaCalendarAlt className="text-lg" />
              <span>Prendre RDV</span>
            </button>

            {/* Image "Un ptit click" - visible seulement sur desktop */}
            <div className="hidden lg:block absolute -left-16 top-10 w-32 h-auto">
              <Image
                src="/assets/3_Un_Ptit_Click.png"
                alt="Un ptit click"
                width={120}
                height={70}
                className="object-contain"
              />
            </div>
          </div>

          {/* Bouton 2 - Découvrir nos projets */}
          <button className="w-full sm:w-auto max-w-[250px] sm:min-w-0 sm:max-w-none lg:w-[220px] bg-transparent border-2 border-[#71DDAE] text-[#71DDAE] font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 whitespace-nowrap transition-none">
            <span>Découvrir nos projets</span>
            <FaArrowDown className="text-lg animate-bounce"  />
          </button>
        </div>

      </div>
    </section>
  );
}

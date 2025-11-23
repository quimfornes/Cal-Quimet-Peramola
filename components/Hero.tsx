import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="inici" className="relative pt-20 pb-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#c2c2b7_0%,#fcfcfb_40%,#efeee5_100%)] opacity-70"></div>
      
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="md:col-span-7 space-y-6">
            <p className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">
              Casa rural al Prepirineu
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-dark leading-tight">
              Cal Quimet: pau, natura i llar al peu del Rombau
            </h1>
            <p className="text-lg text-stone-600 leading-relaxed max-w-xl">
              Entre Peramola i les parets daurades del Rombau, una casa rural íntima, 
              restaurada amb afecte per a qui busca silenci i nits plenes d’estrelles.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {['Fins a 10 persones', 'Ideal famílies i escaladors', 'Wi-Fi i Llenya'].map((badge) => (
                <span key={badge} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-terracotta/10 text-terracotta text-xs font-bold tracking-wide">
                  <CheckCircle2 size={14} />
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#disponibilitat" 
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-terracotta text-white font-bold shadow-soft hover:bg-terracotta-hover transform hover:-translate-y-0.5 transition-all"
              >
                Consulta disponibilitat
              </a>
              <a 
                href="#galeria" 
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-olive-400 text-stone-dark font-bold hover:bg-olive-50 transform hover:-translate-y-0.5 transition-all"
              >
                Mira la casa <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </div>

          {/* Hero Image / Highlight */}
          <div className="md:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-soft rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
              <img 
                src="https://picsum.photos/seed/calquimet_hero/800/1000" 
                alt="Vistes de Cal Quimet" 
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="font-bold text-xl mb-2">Desconnectar per reconnectar</h3>
                <p className="text-sm text-white/90">Una experiència autèntica a l'Alt Urgell.</p>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 md:-left-12 bg-olive-50/95 backdrop-blur p-6 rounded-soft shadow-lg max-w-xs border border-olive-100">
               <h4 className="font-bold text-stone-dark mb-2 text-sm">Per què venir?</h4>
               <ul className="text-xs space-y-2 text-stone-600 list-disc list-inside">
                 <li>Casa sencera per a tu i els teus.</li>
                 <li>A tocar de sectors d’escalada.</li>
                 <li>Silenci i aire pur garantits.</li>
               </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
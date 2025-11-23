import React from 'react';
import { Tent, Flame, Gamepad2, CloudMoon, Signal, Utensils } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    { icon: <Tent />, text: "Caminades i escalada a 5 minuts" },
    { icon: <Flame />, text: "Llar de foc amb llenya inclosa" },
    { icon: <Gamepad2 />, text: "Jocs de taula i lectura" },
    { icon: <CloudMoon />, text: "Silenci i cels estrellats" },
    { icon: <Utensils />, text: "Cuina completament equipada" },
    { icon: <Signal />, text: "Wi-Fi (per si el necessites)" },
  ];

  return (
    <section id="serveis" className="py-16 md:py-24 bg-stone-surface">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">Serveis</span>
            <h2 className="text-3xl font-bold text-stone-dark mt-2 mb-8">Tot el que necessites</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {services.map((s, idx) => (
                <div key={idx} className="flex items-center gap-3 text-stone-700">
                  <div className="p-2 bg-white rounded-full text-olive-600 shadow-sm">
                    {React.cloneElement(s.icon as React.ReactElement, { size: 20 })}
                  </div>
                  <span className="text-sm font-medium">{s.text}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">Entorn</span>
            <h2 className="text-3xl font-bold text-stone-dark mt-2 mb-6">Prepirineu autèntic</h2>
            <p className="text-stone-600 mb-6">
              Des de Cal Quimet tens a tocar camins, cingles i racons de riu. 
              L’Alt Urgell és territori de parets, ermites penjades i pobles petits amb molta vida.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Escalada esportiva', 'Rutes familiars', 'Formatgeries', 'Bolets', 'Riu Segre'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-stone-200/60 rounded-lg text-xs font-bold text-stone-600 uppercase tracking-wide">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
import React from 'react';
import { MapPin } from 'lucide-react';

const LocationMap: React.FC = () => {
  return (
    <div className="grid md:grid-cols-3 gap-8 items-center">
      <div className="md:col-span-1 space-y-4">
        <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">
          Localització
        </span>
        <h2 className="text-2xl font-bold text-stone-dark">
          On és Cal Quimet?
        </h2>
        <p className="text-stone-600">
          A Peramola (Alt Urgell), molt a prop de les parets d’escalada del Rombau. 
          Un punt estratègic per explorar el Prepirineu.
        </p>
        <div className="flex items-center gap-2 text-olive-600 font-semibold">
          <MapPin size={18} />
          <span>Avinguda Roser Roca, 6</span>
        </div>
      </div>

      <div className="md:col-span-2 h-[350px] rounded-soft overflow-hidden shadow-soft border border-stone-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3012.47123180079!2d1.276!3d42.052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a5a8a2b0b5e3a7%3A0x0!2sPeramola!5e0!3m2!1sca!2ses!4v0000000000000" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa de Cal Quimet"
        ></iframe>
      </div>
    </div>
  );
};

export default LocationMap;
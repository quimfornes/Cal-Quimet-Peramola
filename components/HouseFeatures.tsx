import React from 'react';
import { Users, BedDouble, Flame, Wifi, Mountain, Dog } from 'lucide-react';

const HouseFeatures: React.FC = () => {
  return (
    <section id="casa" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          <div className="space-y-6">
            <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">
              La casa
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-dark">
              Una casa per sentir-te com a casa
            </h2>
            <p className="text-stone-600 text-lg">
              Cal Quimet és una antiga casa de poble restaurada amb criteri i senzillesa. 
              Fusta, pedra, tèxtils suaus i llum natural perquè el cos baixi revolucions 
              i el cap deixi d’anar amb pressa.
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <FeatureItem icon={<Users size={20} />} text="Allotjament fins a 10 persones" />
              <FeatureItem icon={<BedDouble size={20} />} text="4 habitacions acollidores" />
              <FeatureItem icon={<Flame size={20} />} text="Llar de foc i calefacció" />
              <FeatureItem icon={<Wifi size={20} />} text="Wi-Fi i zona de treball" />
              <FeatureItem icon={<Mountain size={20} />} text="Vistes al Rombau" />
              <FeatureItem icon={<Dog size={20} />} text="Mascotes (consultar)" />
            </ul>
          </div>

          <div className="bg-stone-50 p-8 rounded-soft shadow-soft border border-stone-100">
            <h3 className="text-xl font-bold text-stone-dark mb-6">Informació ràpida</h3>
            <div className="flex flex-wrap gap-3">
              <Chip label="Entrada: 16h" />
              <Chip label="Sortida: 11h" />
              <Chip label="Mínim 2 nits" />
              <Chip label="Pàrquing gratuït" />
              <Chip label="Roba de llit inclosa" />
              <Chip label="Cuina equipada" />
            </div>
            <div className="mt-8 pt-6 border-t border-stone-200 text-xs text-stone-500">
              *Aquests detalls són orientatius i es poden adaptar a la realitat de la reserva.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <li className="flex items-center gap-3 text-stone-700 font-medium">
    <span className="text-olive-500">{icon}</span>
    <span>{text}</span>
  </li>
);

const Chip = ({ label }: { label: string }) => (
  <span className="inline-block px-4 py-2 bg-stone-200/50 rounded-full text-sm font-semibold text-stone-700">
    {label}
  </span>
);

export default HouseFeatures;
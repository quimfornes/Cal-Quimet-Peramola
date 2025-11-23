import React from 'react';
import { Star } from 'lucide-react';
import { Review } from '../types';

const Reviews: React.FC = () => {
  const reviews: Review[] = [
    {
      name: "Marta i família",
      stars: 5,
      text: "Feia temps que no dormíem tan tranquils. Els nens corrien pel poble i nosaltres miràvem les parets del Rombau amb un cafè a la mà."
    },
    {
      name: "Jordi",
      role: "Escalador",
      stars: 5,
      text: "Casa perfecta per venir amb el grup. Esmorzem, marxem a roca i tornem directes a la dutxa i la llar de foc. Repetirem segur."
    },
    {
      name: "Aina i Pau",
      stars: 5,
      text: "Silenci, foscor a la nit i estrelles. Just el que buscàvem per fugir de la ciutat un cap de setmana llarg."
    },
    {
      name: "Laura",
      stars: 4,
      text: "La casa és senzilla però molt còmoda. Bon punt de partida per descobrir l’Alt Urgell i els pobles de la zona."
    }
  ];

  return (
    <section id="opinions" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">Opinions</span>
          <h2 className="text-3xl font-bold text-stone-dark mt-2">Què en diuen els hostes?</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-stone-50 p-6 rounded-soft border border-stone-100 hover:shadow-soft transition-shadow">
              <div className="flex gap-0.5 text-yellow-500 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < review.stars ? "currentColor" : "none"} strokeWidth={2} />
                ))}
              </div>
              <p className="text-stone-600 text-sm italic mb-4 leading-relaxed">"{review.text}"</p>
              <div>
                <p className="font-bold text-stone-800 text-sm">{review.name}</p>
                {review.role && <p className="text-xs text-stone-400 uppercase tracking-wider">{review.role}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
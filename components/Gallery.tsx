import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { src: 'https://picsum.photos/seed/sala/800/600', alt: 'Sala d\'estar amb llar de foc', span: 'md:col-span-2 md:row-span-2' },
    { src: 'https://picsum.photos/seed/habitacio1/800/600', alt: 'Habitació principal', span: 'md:col-span-1 md:row-span-1' },
    { src: 'https://picsum.photos/seed/cuina/800/600', alt: 'Cuina rústica', span: 'md:col-span-1 md:row-span-1' },
    { src: 'https://picsum.photos/seed/exterior/800/600', alt: 'Exterior i vistes', span: 'md:col-span-2 md:row-span-1' },
  ];

  return (
    <div>
      <div className="mb-8">
        <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">
          Galeria
        </span>
        <h2 className="text-3xl font-bold text-stone-dark mt-2">
          Racons de Cal Quimet
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
        {images.map((img, idx) => (
          <div 
            key={idx} 
            className={`relative rounded-2xl overflow-hidden shadow-sm group ${img.span}`}
          >
            <img 
              src={img.src} 
              alt={img.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
              {img.alt}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
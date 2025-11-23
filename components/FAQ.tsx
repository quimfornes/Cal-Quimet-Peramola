import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../types';

const FAQ: React.FC = () => {
  const items: FAQItem[] = [
    { question: "Quin és el nombre mínim de nits?", answer: "Com a exemple, hem fixat una estada mínima de 2 nits. A l'estiu pot ser superior." },
    { question: "Cal deixar una fiança?", answer: "Sí, demanem una petita fiança que es retorna 24h després de la sortida si tot està correcte." },
    { question: "Accepteu mascotes?", answer: "Les mascotes són benvingudes amb consulta prèvia i un petit suplement de neteja." },
    { question: "Hi ha llenya inclosa?", answer: "Sí, us deixem un cistell de llenya gratuït per a la primera nit. Si en necessiteu més, us en podem facilitar." }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-stone-surface">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">FAQ</span>
          <h2 className="text-3xl font-bold text-stone-dark mt-2">Preguntes freqüents</h2>
        </div>

        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <button 
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                onClick={() => toggle(idx)}
              >
                <span className="font-bold text-stone-dark text-sm md:text-base">{item.question}</span>
                <span className="text-olive-500">
                  {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <div 
                className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 pb-0 opacity-0'
                }`}
              >
                <p className="text-stone-600 text-sm leading-relaxed">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
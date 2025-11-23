import React from 'react';
import { Instagram, Facebook, Home } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacte" className="bg-stone-dark text-stone-100 pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Home size={20} className="text-olive-300" />
              <h3 className="text-lg font-bold text-white">Cal Quimet</h3>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed max-w-md mb-6">
              Casa rural al Prepirineu català, entre Peramola i les parets del Rombau. 
              Un lloc per aturar el temps, compartir taula i tornar a la natura.
            </p>
            <ul className="text-sm text-stone-300 space-y-2">
              <li>Av. Roser Roca, 6 · 25790 Peramola</li>
              <li>+34 625 55 45 94</li>
              <li>quimfornesifiol@gmail.com</li>
            </ul>
          </div>

          <div className="md:text-right">
            <h4 className="text-white font-bold mb-4">Segueix-nos</h4>
            <div className="flex gap-3 md:justify-end mb-6">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
            <div className="text-sm text-stone-400">
              <p>Tens dubtes? Envia'ns un WhatsApp o un correu.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-400">
          <p>&copy; {currentYear} Cal Quimet. Tots els drets reservats.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Avís legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacitat</a>
            <a href="#" className="hover:text-white transition-colors">Condicions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
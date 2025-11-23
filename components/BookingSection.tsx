import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calculator, Info } from 'lucide-react';
import { ReservationSummary } from '../types';

const PREU_BASE = 180; // 6 guests
const SUPLEMENT = 40; // per extra guest
const DATES_OCUPADES = [
  "2025-01-10", "2025-01-11", "2025-01-25", 
  "2025-02-01", "2025-02-02", "2025-02-15", 
  "2025-03-20", "2025-03-21"
];

interface BookingSectionProps {
  onSubmit: (data: ReservationSummary) => void;
}

const BookingSection: React.FC<BookingSectionProps> = ({ onSubmit }) => {
  // --- Calendar State ---
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // --- Form State ---
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(6);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [comments, setComments] = useState('');
  const [accepted, setAccepted] = useState(false);
  
  const [priceEstimate, setPriceEstimate] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // --- Helpers ---
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  // Adjust for Monday start (0=Mon, 6=Sun)
  const startOffset = (firstDayOfMonth + 6) % 7; 

  const isOccupied = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    const iso = d.toISOString().split('T')[0];
    return DATES_OCUPADES.includes(iso);
  };

  const handlePrevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));

  const calculatePrice = () => {
    setError(null);
    setPriceEstimate(null);

    if (!checkIn || !checkOut) return;

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0 || start >= end) {
      setError("La data de sortida ha de ser posterior a la d'entrada.");
      return;
    }

    const extraGuests = Math.max(0, guests - 6);
    const nightlyPrice = PREU_BASE + (extraGuests * SUPLEMENT);
    const total = nightlyPrice * diffDays;

    setPriceEstimate(total);
  };

  // Recalculate when inputs change if already calculated once
  useEffect(() => {
    if (priceEstimate !== null) calculatePrice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, checkOut, guests]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculatePrice(); // Ensure price is fresh
    
    if (!checkIn || !checkOut) {
      setError("Si us plau, selecciona les dates.");
      return;
    }
    if (!accepted) {
      setError("Has d'acceptar les condicions.");
      return;
    }

    // Recalculate simply to get the value for the object
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const extraGuests = Math.max(0, guests - 6);
    const total = (PREU_BASE + (extraGuests * SUPLEMENT)) * diffDays;

    if (diffDays > 0 && start < end) {
       onSubmit({
        total,
        nights: diffDays,
        guests,
        checkIn: start,
        checkOut: end,
        name,
        email,
        phone
      });
    }
  };

  const monthNames = ["Gener","Febrer","Març","Abril","Maig","Juny","Juliol","Agost","Setembre","Octubre","Novembre","Desembre"];

  return (
    <section id="disponibilitat" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-10">
          <span className="text-stone-muted font-bold text-xs uppercase tracking-[0.16em]">Disponibilitat i preus</span>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-dark mt-2">Comprova dates i reserva</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Calendar UI */}
          <div className="bg-white rounded-soft shadow-soft p-6 border border-stone-100">
            <div className="flex items-center justify-between mb-6">
              <button onClick={handlePrevMonth} className="p-2 hover:bg-stone-100 rounded-full text-stone-600 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <span className="font-bold text-lg text-stone-dark capitalize">
                {monthNames[currentMonth]} {currentYear}
              </span>
              <button onClick={handleNextMonth} className="p-2 hover:bg-stone-100 rounded-full text-stone-600 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center mb-2">
              {['Dl','Dm','Dx','Dj','Dv','Ds','Dg'].map(d => (
                <span key={d} className="text-xs font-bold text-stone-400 uppercase tracking-wider">{d}</span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: startOffset }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const occupied = isOccupied(day);
                return (
                  <div 
                    key={day}
                    className={`h-9 flex items-center justify-center rounded-full text-sm font-medium
                      ${occupied 
                        ? 'bg-terracotta/20 text-terracotta-hover line-through cursor-not-allowed' 
                        : 'bg-olive-50 text-olive-800 hover:bg-olive-200 cursor-pointer transition-colors'
                      }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-6 mt-6 text-sm text-stone-600 justify-center">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-olive-400"></span> Lliure</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-terracotta"></span> Ocupat</div>
            </div>
            <p className="text-center text-xs text-stone-400 mt-4">*Calendari d'exemple amb dates fictícies.</p>
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-soft shadow-soft p-8 border border-stone-100">
            <div className="bg-olive-50 p-4 rounded-lg mb-6 flex gap-3 items-start">
              <Info className="text-olive-600 shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-olive-800">
                <strong>Preu base:</strong> {PREU_BASE}€/nit (fins a 6 pers).<br/>
                <strong>Suplement:</strong> {SUPLEMENT}€/nit per persona extra.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-stone-700">Data d'entrada</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-olive-400 focus:outline-none"
                    value={checkIn}
                    onChange={e => setCheckIn(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-stone-700">Data de sortida</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-olive-400 focus:outline-none"
                    value={checkOut}
                    onChange={e => setCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-bold text-stone-700">Nombre d'hostes: {guests}</label>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  className="w-full accent-olive-500"
                  value={guests}
                  onChange={e => setGuests(parseInt(e.target.value))}
                />
                <div className="flex justify-between text-xs text-stone-500">
                  <span>1</span><span>10</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Nom i cognoms" required className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-olive-400 focus:outline-none" value={name} onChange={e => setName(e.target.value)} />
                <input type="email" placeholder="Correu electrònic" required className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-olive-400 focus:outline-none" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <input type="tel" placeholder="Telèfon" required className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-olive-400 focus:outline-none" value={phone} onChange={e => setPhone(e.target.value)} />
              
              <textarea 
                placeholder="Comentaris o necessitats especials..." 
                rows={3}
                className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-olive-400 focus:outline-none resize-none"
                value={comments}
                onChange={e => setComments(e.target.value)}
              ></textarea>

              {priceEstimate !== null && (
                <div className="bg-olive-100/50 p-4 rounded-lg text-center animate-in fade-in slide-in-from-top-2">
                  <p className="text-stone-600 text-sm mb-1">Preu aproximat total</p>
                  <p className="text-2xl font-extrabold text-olive-800">{priceEstimate} €</p>
                </div>
              )}

              {error && (
                <p className="text-red-600 text-sm bg-red-50 p-2 rounded border border-red-100">{error}</p>
              )}

              <div className="flex items-start gap-2">
                <input 
                  type="checkbox" 
                  id="terms" 
                  required 
                  checked={accepted}
                  onChange={e => setAccepted(e.target.checked)}
                  className="mt-1 accent-olive-500" 
                />
                <label htmlFor="terms" className="text-xs text-stone-500 leading-tight">
                  Accepto les condicions de reserva i he llegit la política de privacitat (text d’exemple).
                </label>
              </div>

              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={calculatePrice}
                  className="flex-1 py-3 rounded-full border border-olive-400 text-olive-700 font-bold hover:bg-olive-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Calculator size={18} /> Calcular
                </button>
                <button 
                  type="submit" 
                  className="flex-[2] py-3 rounded-full bg-terracotta text-white font-bold shadow-soft hover:bg-terracotta-hover transition-colors"
                >
                  Reservar ara
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
import React from 'react';
import { X, CheckCircle } from 'lucide-react';
import { ReservationSummary } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ReservationSummary | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  // Prevent background scrolling when modal is open
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
            <CheckCircle size={32} />
          </div>
          <h2 className="text-2xl font-bold text-stone-dark">Reserva rebuda</h2>
          <p className="text-stone-500 text-sm mt-2">Això és una simulació. En un entorn real, aquí es processaria el pagament.</p>
        </div>

        <div className="bg-stone-50 rounded-xl p-6 space-y-4 text-sm border border-stone-100 mb-6">
          <div className="flex justify-between border-b border-stone-200 pb-3">
            <span className="text-stone-500">Client</span>
            <span className="font-bold text-stone-800 text-right">{data.name}</span>
          </div>
          <div className="flex justify-between border-b border-stone-200 pb-3">
            <span className="text-stone-500">Dates</span>
            <div className="text-right">
              <div className="font-bold text-stone-800">
                {data.checkIn.toLocaleDateString('ca-ES')} - {data.checkOut.toLocaleDateString('ca-ES')}
              </div>
              <div className="text-xs text-stone-400">({data.nights} nits)</div>
            </div>
          </div>
          <div className="flex justify-between border-b border-stone-200 pb-3">
            <span className="text-stone-500">Hostes</span>
            <span className="font-bold text-stone-800">{data.guests} persones</span>
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-stone-500">Total estimat</span>
            <span className="font-extrabold text-lg text-olive-600">{data.total} €</span>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-3 rounded-full bg-stone-dark text-white font-bold hover:bg-black transition-colors"
        >
          Tancar
        </button>
      </div>
    </div>
  );
};

export default BookingModal;
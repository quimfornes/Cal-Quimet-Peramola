export interface ReservationSummary {
  total: number;
  nights: number;
  guests: number;
  checkIn: Date;
  checkOut: Date;
  name: string;
  email: string;
  phone: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Review {
  name: string;
  role?: string;
  stars: number;
  text: string;
}
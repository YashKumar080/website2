import { Star, Quote } from 'lucide-react';

export default function Testimonial() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Large background quote icon */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 text-gray-100 opacity-50 z-[-1]">
          <Quote size={120} fill="currentColor" />
        </div>

        <div className="flex justify-center space-x-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={24} className="text-teal fill-teal" />
          ))}
        </div>

        <blockquote className="text-2xl md:text-4xl font-medium text-dark leading-snug mb-8">
          "TerraBook cut my admin time in half. I used to spend 2 hours a day managing bookings. Now it's 15 minutes."
        </blockquote>

        <div className="flex flex-col items-center">
          <div className="font-bold text-lg text-dark">Vikram S.</div>
          <div className="text-gray-500">Host of 7 Properties, Mumbai</div>
        </div>

      </div>
    </section>
  );
}

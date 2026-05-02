export default function Logos() {
  const partners = ["StayEasy", "HostPro", "NestHub", "RentFlow", "CasaConnect"];

  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">
          Trusted by property managers across India
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {partners.map((partner) => (
            <div 
              key={partner} 
              className="text-xl md:text-2xl font-bold text-gray-300 transition-colors duration-300 hover:text-gray-400 cursor-default grayscale opacity-70"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

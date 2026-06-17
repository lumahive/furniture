import React from "react";

export default function CustomFurnitureSection() {
  return (
    <section id="custom" className="py-24 relative overflow-hidden bg-[var(--color-brand-sage)] text-white">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="slide-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Butuh Furniture Sesuai Ukuran Ruangan?
            </h2>
            <p className="text-lg opacity-90 mb-8 leading-relaxed">
              Konsultasikan kebutuhan furniture custom seperti lemari, meja, rak, kitchen set, meja kerja, atau furniture untuk ruang usaha. Kami bantu sesuaikan dengan kebutuhan dan ukuran ruangan Anda.
            </p>
            <a
              href="https://wa.me/6285194191828"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center px-8 py-4 border-2 border-white text-base font-medium rounded-full text-[var(--color-brand-sage)] bg-white hover:bg-transparent hover:text-white transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              Konsultasi Custom Furniture
            </a>
          </div>
          
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl slide-up delay-200">
            <img 
              src="https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Custom interior furniture" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

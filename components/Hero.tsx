import React from "react";

export default function Hero() {
  return (
    <section id="beranda" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="max-w-2xl fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-foreground)] mb-6 leading-tight">
              Furniture Elegan untuk <span className="text-[var(--color-brand-wood)]">Rumah yang Lebih Nyaman</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed slide-up delay-100">
              Luma Furniture menyediakan berbagai pilihan furniture untuk kebutuhan rumah, kantor, cafe, dan ruang usaha dengan tampilan modern, rapi, dan nyaman digunakan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 slide-up delay-200">
              <a
                href="https://wa.me/6285194191828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-medium rounded-full shadow-md text-white bg-[var(--color-brand-wood)] hover:bg-[#7a4f26] transition-all duration-300 transform hover:-translate-y-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                Chat WhatsApp
              </a>
              <a
                href="#produk"
                className="inline-flex justify-center items-center px-8 py-4 border-2 border-[var(--color-brand-wood)] text-base font-medium rounded-full text-[var(--color-brand-wood)] bg-transparent hover:bg-[var(--color-brand-beige)] transition-all duration-300"
              >
                Lihat Produk
              </a>
            </div>
          </div>

          <div className="relative fade-in delay-300">
            {/* Decorative background shape */}
            <div className="absolute -inset-4 bg-[var(--color-brand-beige)] rounded-3xl transform rotate-3 -z-10"></div>
            
            <div className="relative h-[400px] sm:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Modern bright living room furniture" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import React from "react";

export default function ContactSection() {
  return (
    <section id="kontak" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-6">Hubungi Kami</h2>
            <div className="w-20 h-1 bg-[var(--color-brand-wood)] mb-8 rounded-full"></div>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-brand-softgray)] text-[var(--color-brand-wood)] mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500">WhatsApp</h4>
                  <p className="text-lg font-bold text-[var(--color-foreground)]">+62 851-9419-1828</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-brand-softgray)] text-[var(--color-brand-wood)] mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Instagram</h4>
                  <p className="text-lg font-bold text-[var(--color-foreground)]">@lumaspace.web.id</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-brand-softgray)] text-[var(--color-brand-wood)] mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Area Layanan</h4>
                  <p className="text-lg font-bold text-[var(--color-foreground)]">Bekasi dan sekitarnya</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/6285194191828"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-medium rounded-full shadow-md text-white bg-[var(--color-brand-wood)] hover:bg-[#7a4f26] transition-all duration-300"
            >
              Hubungi via WhatsApp
            </a>
          </div>

          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-sm slide-up delay-200">
            {/* Using a placeholder map image */}
            <img 
              src="https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Lokasi Luma Furniture" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

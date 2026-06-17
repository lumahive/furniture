import React from "react";

export default function CtaSection() {
  return (
    <section className="py-20 bg-[var(--color-brand-beige)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center slide-up">
        <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-foreground)] mb-6">
          Siap Memilih Furniture untuk Ruangan Anda?
        </h2>
        <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
          Hubungi Luma Furniture untuk konsultasi produk, ukuran, ketersediaan, dan pemesanan melalui WhatsApp.
        </p>
        <a
          href="https://wa.me/6285194191828"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all duration-300 transform hover:-translate-y-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          Chat WhatsApp Sekarang
        </a>
      </div>
    </section>
  );
}

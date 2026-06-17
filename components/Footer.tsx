import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-brand-softgray)] pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold text-[var(--color-brand-wood)] tracking-tight mb-2">
              Luma Furniture
            </h2>
            <p className="text-gray-600 max-w-md">
              Furniture elegan untuk rumah, kantor, cafe, dan ruang usaha.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <div className="flex items-center text-gray-600 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span>WhatsApp: +62 851-9419-1828</span>
            </div>
            <a href="https://wa.me/6285194191828" target="_blank" rel="noopener noreferrer" className="text-[var(--color-brand-wood)] font-medium hover:underline">
              Hubungi Kami
            </a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Luma Furniture. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-gray-500">
            <a href="#" className="hover:text-[var(--color-brand-wood)]">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-brand-wood)]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

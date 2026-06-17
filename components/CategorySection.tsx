import React from "react";

const categories = [
  {
    name: "Sofa",
    desc: "Berbagai pilihan sofa nyaman untuk ruang tamu dan keluarga.",
    image: "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Meja dan Kursi",
    desc: "Set meja makan, meja kerja, hingga kursi cafe kekinian.",
    image: "https://images.pexels.com/photos/3315291/pexels-photo-3315291.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Lemari",
    desc: "Penyimpanan pakaian dan barang dengan desain minimalis.",
    image: "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Rak TV",
    desc: "Rak TV modern untuk melengkapi hiburan di rumah Anda.",
    image: "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Tempat Tidur",
    desc: "Rangka tempat tidur kokoh untuk tidur yang lebih berkualitas.",
    image: "https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Furniture Custom",
    desc: "Sesuaikan desain dan ukuran furniture dengan kebutuhan ruangan Anda.",
    image: "https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

export default function CategorySection() {
  return (
    <section id="produk" className="py-20 bg-[var(--color-brand-softgray)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-4">Pilihan Furniture untuk Berbagai Kebutuhan</h2>
          <div className="w-20 h-1 bg-[var(--color-brand-wood)] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2">{category.name}</h3>
                <p className="text-gray-600 leading-relaxed">{category.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

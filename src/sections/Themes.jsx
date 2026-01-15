import React from 'react';

const Themes = () => {
  const themesList = [
    {
      id: 1,
      name: "Floral Rustic",
      category: "Natural",
      desc: "Sentuhan bunga pastel yang hangat.",
      // Sesuai nama file di folder images (froral.jpg)
      image: "/images/froral.jpg" 
    },
    {
      id: 2,
      name: "Elegant Minimalist",
      category: "Modern",
      desc: "Desain bersih untuk kesan mewah.",
      // Sesuai nama file di folder images
      image: "/images/minimalis.jpg"
    },
    {
      id: 3,
      name: "Nusantara Heritage",
      category: "Tradisional",
      desc: "Motif batik yang kaya budaya.",
      // Menggunakan sisa gambar (elegan.jpg)
      image: "/images/elegan.jpg"
    }
  ];

  return (
    <section id="themes" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Pilihan Tema Eksklusif</h2>
          <p className="text-gray-600">Temukan desain yang paling mewakili karakter Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {themesList.map((theme) => (
            <div key={theme.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:-translate-y-2 transition-transform duration-300 group">
              
              {/* Container Gambar */}
              <div className="h-64 w-full overflow-hidden relative">
                <img 
                  src={theme.image} 
                  alt={theme.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null; 
                    // Fallback jika gambar error
                    e.target.src = "https://via.placeholder.com/400x300?text=Image+Not+Found";
                  }}
                />
                {/* Overlay tipis saat hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <span className="text-xs font-bold text-red-500 uppercase tracking-wider">{theme.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-2 text-gray-800">{theme.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{theme.desc}</p>
                <button className="text-red-500 font-medium hover:text-red-700 text-sm flex items-center gap-1 transition-colors">
                  Lihat Detail 
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Themes;
import React from 'react';

const Features = () => {
  // Data Fitur langsung di sini
  const featuresList = [
    {
      id: 1,
      title: "Desain Responsif",
      desc: "Tampilan undangan yang otomatis menyesuaikan layar HP tamu, tablet, maupun desktop.",
      icon: "📱"
    },
    {
      id: 2,
      title: "RSVP Real-time",
      desc: "Pantau konfirmasi kehadiran tamu dan ucapan selamat langsung dari dashboard.",
      icon: "📝"
    },
    {
      id: 3,
      title: "Peta Lokasi Akurat",
      desc: "Terintegrasi dengan Google Maps agar tamu sampai di lokasi tanpa tersesat.",
      icon: "📍"
    },
    {
      id: 4,
      title: "Galeri & Video",
      desc: "Bagikan momen pre-wedding atau kisah cinta Anda dalam kualitas HD.",
      icon: "📸"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Kenapa Memilih Kami?</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">Fitur lengkap untuk memudahkan Anda membagikan kabar bahagia.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresList.map((item) => (
            <div key={item.id} className="p-6 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition duration-300">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
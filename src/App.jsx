import React, { useState } from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';
import Themes from './sections/Themes';
import Pricing from './sections/Pricing';
import Footer from './sections/Footer';
import CreateInvitation from './sections/CreateInvitation';
import DemoInvitation from './sections/DemoInvitation';
import EditInvitation from './sections/EditInvitation';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  
  // State untuk menyimpan data pesanan dari formulir CreateInvitation
  const [orderData, setOrderData] = useState(null);

  // Fungsi yang dijalankan ketika user klik "Bayar & Buat"
  const handleOrderSubmit = (data) => {
    setOrderData(data);       // 1. Simpan data ke state App
    setCurrentPage('editor'); // 2. Pindah ke halaman Editor
  };

  return (
    <main className="font-sans antialiased text-gray-900">
      
      {/* Navbar hanya muncul di Home */}
      {currentPage === 'home' && <Navbar />}

      {/* --- HALAMAN HOME --- */}
      {currentPage === 'home' && (
        <>
          <Hero onNavigate={setCurrentPage} />
          <Features />
          <Themes />
          <Pricing />
          <Footer />
        </>
      )}

      {/* --- HALAMAN BUAT UNDANGAN (FORM) --- */}
      {currentPage === 'create' && (
        <CreateInvitation 
          onBack={() => setCurrentPage('home')} 
          onSubmitOrder={handleOrderSubmit} // Mengirim fungsi submit ke component ini
        />
      )}

      {/* --- HALAMAN DEMO --- */}
      {currentPage === 'demo' && (
        <DemoInvitation onBack={() => setCurrentPage('home')} />
      )}

      {/* --- HALAMAN EDITOR (DAPUR) --- */}
      {currentPage === 'editor' && (
        <EditInvitation 
          initialData={orderData} // Mengirim data yang sudah diisi user ke editor
          onBack={() => setCurrentPage('home')} 
        />
      )}

    </main>
  );
}

export default App;
// Lokasi: src/sections/templateDefinitions.js

export const TEMPLATES = {
  // --- KATEGORI EKSKLUSIF (LUXURY) ---
  exclusive: [
    {
      id: 'exclusive_v1',
      component: 'TemplateExclusiveV1', // Mapping ke file komponen
      name: 'Royal Gold Dark',
      description: 'Kemewahan hitam & emas dengan animasi elegan.',
    },
    {
      id: 'exclusive_v2',
      component: 'TemplateExclusiveV2',
      name: 'Midnight Glass',
      description: 'Gaya modern glassmorphism yang futuristik.',
    },
    {
      id: 'exclusive_v3', // Variasi baru menggunakan layout V1 tapi beda rasa
      component: 'TemplateExclusiveV1', 
      name: 'Emerald Luxury',
      description: 'Nuansa hijau zamrud yang berkelas.',
      overrideColor: 'emerald_gold' // Kita paksa pakai palet ini
    }
  ],

  // --- KATEGORI PREMIUM (FLORAL/ROMANTIC) ---
  premium: [
    {
      id: 'premium_v1',
      component: 'TemplatePremiumV1',
      name: 'Blushing Rose',
      description: 'Tema bunga mawar soft pink yang romantis.',
    },
    {
      id: 'premium_v2',
      component: 'TemplatePremiumV1',
      name: 'Sage Garden',
      description: 'Tema kebun nuansa hijau sage menenangkan.',
    },
    {
      id: 'premium_v3',
      component: 'TemplatePremiumV1',
      name: 'Rustic Brown',
      description: 'Tema kayu dan daun kering ala rustic.',
    }
  ],

  // --- KATEGORI BASIC (MINIMALIS) ---
  basic: [
    {
      id: 'basic_v1',
      component: 'TemplateBasicV1',
      name: 'Clean White',
      description: 'Putih bersih, fokus pada teks.',
    },
    // ... Anda bisa copy paste object ini sampai 999x dengan nama beda
  ]
};

export const COLOR_PALETTES = {
  // Luxury
  gold_dark: { primary: '#d4af37', background: '#0f172a', text: '#f8fafc', accent: '#b45309' },
  emerald_gold: { primary: '#d4af37', background: '#064e3b', text: '#ecfdf5', accent: '#34d399' },
  silver_navy: { primary: '#cbd5e1', background: '#1e293b', text: '#f1f5f9', accent: '#64748b' },
  
  // Romantic/Floral
  rose_pink: { primary: '#be185d', background: '#fff1f2', text: '#881337', accent: '#fda4af' },
  sage_green: { primary: '#4d7c0f', background: '#f0fdf4', text: '#14532d', accent: '#86efac' },
  rustic_wood: { primary: '#92400e', background: '#fffbeb', text: '#451a03', accent: '#d97706' },

  // Minimalist
  clean_slate: { primary: '#334155', background: '#ffffff', text: '#0f172a', accent: '#cbd5e1' },
};
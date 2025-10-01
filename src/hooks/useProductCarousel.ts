'use client';
import { useState, useEffect } from 'react';
import type { Product } from '@/data/product';

// Hook ini menerima daftar produk yang akan ditampilkan di carousel
export function useProductCarousel(products: Product[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState('');

  // Reset indeks ke 0 setiap kali daftar produk berubah (misalnya saat ganti kategori)
  useEffect(() => {
    setCurrentIndex(0);
  }, [products]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Jangan lakukan apa-apa jika sedang animasi atau jika produk hanya ada satu
    if (isAnimating || products.length <= 1) return;
    
    setIsAnimating(true);
    const direction = e.deltaY > 0 ? 'up' : 'down'; 
    setAnimationDirection(direction === 'up' ? 'out-up' : 'out-down'); 
    
    // Timer untuk animasi keluar
    setTimeout(() => { 
      setCurrentIndex((prev) => (direction === 'up' ? (prev + 1) % products.length : (prev - 1 + products.length) % products.length)); 
      setAnimationDirection(direction === 'up' ? 'in-up' : 'in-down'); 
      
      // Timer untuk animasi masuk, lalu buka kembali 'kunci' animasi
      setTimeout(() => setIsAnimating(false), 500); 
    }, 500);
  };

  const currentProduct = products[currentIndex];

  // Kembalikan semua state dan fungsi yang dibutuhkan oleh halaman/komponen
  return {
    currentIndex,
    isAnimating,
    animationDirection,
    handleWheel,
    currentProduct,
  };
}
'use client';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCartClick: () => void;
}

export default function Header({ searchQuery, onSearchChange, onCartClick }: HeaderProps) {
  const { items } = useCartStore();
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="flex justify-between items-center py-6 px-6 lg:px-12 z-30 relative gap-4 lg:gap-8">
      <Link href="/" className="font-bold text-2xl">Juce</Link>
      
      <div className="flex-grow max-w-xl">
        <input 
          type="text"
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search for products..."
          className="w-full bg-white/10 backdrop-blur-sm rounded-full py-2 px-5 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
      </div>
      
      <div className="flex items-center gap-4 lg:gap-8">
        <button onClick={onCartClick} className="relative flex-shrink-0">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{totalItems}</span>
          )}
        </button>

        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full right-6 mt-2 w-48 bg-white/10 backdrop-blur-md rounded-lg shadow-lg">
          <Link href="/" className="block text-white px-4 py-2 hover:bg-white/20">Home</Link>
          <a href="#" className="block text-white px-4 py-2 hover:bg-white/20">All Products</a>
        </div>
      )}
    </header>
  );
}
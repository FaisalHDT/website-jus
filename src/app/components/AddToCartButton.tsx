'use client';
import { useCartStore } from '@/store/cartStore';
import type { Product } from '@/data/product';

interface AddToCartButtonProps {
  product: Product;
  selectedSize: string;
  price: number; // Pastikan menerima 'price' sebagai number
}

export default function AddToCartButton({ product, selectedSize, price }: AddToCartButtonProps) {
  const { addToCart } = useCartStore();
  
  return (
    <div className="mt-4 lg:mt-8 z-20">
      <button 
        // Pastikan mengirim 'price' saat memanggil addToCart
        onClick={() => addToCart(product, selectedSize, price)}
        className="bg-white/90 text-black font-bold py-3 px-8 rounded-full hover:bg-white transition-transform hover:scale-105"
      >
        Add to Cart
      </button>
    </div>
  );
}
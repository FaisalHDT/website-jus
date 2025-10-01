'use client';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) { 
  const { items, removeFromCart, increaseQuantity, decreaseQuantity } = useCartStore();
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40">
      <div onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      
      <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-[#2c2c2c] text-white flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <button onClick={onClose} className="hover:opacity-70 text-2xl">&times;</button>
        </div>

        {items.length === 0 ? (
          <div className="flex-grow flex items-center justify-center"><p>Your cart is empty.</p></div>
        ) : (
          <div className="flex-grow p-6 overflow-y-auto">
            {items.map(item => (
              <div key={`${item.id}-${item.size}`} className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-sm text-white/70">{item.size} - Rp {item.price.toLocaleString('id-ID')}</p>
                  
                  <div className="flex items-center gap-3 mt-2">
                    <button onClick={() => decreaseQuantity(item.id, item.size)} className="border border-white/50 rounded-full w-6 h-6 flex items-center justify-center hover:bg-white/20">-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id, item.size)} className="border border-white/50 rounded-full w-6 h-6 flex items-center justify-center hover:bg-white/20">+</button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id, item.size)} className="text-red-500 hover:text-red-400 text-xs self-start font-semibold">Remove</button>
              </div>
            ))}
          </div>
        )}

        <div className="p-6 border-t border-white/20">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>Rp {total.toLocaleString('id-ID')}</span>
          </div>
          <Link href="/checkout" onClick={onClose} className="block text-center w-full bg-green-500 text-white rounded-lg py-3 mt-4 hover:bg-green-600 transition-colors">
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
'use client';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useRouter } from 'next/navigation';
import Header from '@/app/components/Header';
import Image from 'next/image';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const router = useRouter();

  const [formData, setFormData] = useState({ name: '', address: '', phone: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.phone) {
      alert('Please fill out all fields.');
      return;
    }
    const orderData = {
      customer: formData,
      items: items,
      total: items.reduce((acc, item) => acc + (item.price * item.quantity), 0),
    };
    console.log("SENDING ORDER TO BACKEND:", orderData);
    alert('Order placed successfully!');
    clearCart();
    router.push('/thank-you');
  };

  if (items.length === 0) {
    return (
      <div className="text-white min-h-screen flex flex-col items-center justify-center bg-[#2c2c2c]">
        <h1 className="text-2xl">Your cart is empty.</h1>
        <Link href="/" className="mt-4 text-green-400 hover:underline">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="text-white min-h-screen bg-[#2c2c2c]">
      <Header onCartClick={() => {}} searchQuery="" onSearchChange={() => {}} />
      
      <main className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Checkout</h1>
        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
          
          <div className="w-full lg:w-2/3 bg-white/5 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6">Shipping Details</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm text-white/70">Full Name</label>
                <input type="text" name="name" id="name" onChange={handleInputChange} className="w-full bg-white/10 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm text-white/70">Address</label>
                <input type="text" name="address" id="address" onChange={handleInputChange} className="w-full bg-white/10 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm text-white/70">Phone Number</label>
                <input type="tel" name="phone" id="phone" onChange={handleInputChange} className="w-full bg-white/10 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/3 bg-white/5 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4">
              {items.map(item => (
                // 👇 PERBAIKAN ADA DI BARIS INI 👇
                <div key={`${item.id}-${item.size}`} className="flex items-center gap-4">
                  <Image src={item.imageSrc} alt={item.name} width={64} height={64} className="rounded-md" />
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-sm text-white/70">Qty: {item.quantity}</p>
                  </div>
                  <p className="ml-auto font-semibold">Rp {item.price.toLocaleString('id-ID')}</p>
                </div>
              ))}
            </div>
            <hr className="my-6 border-white/20"/>
            <button type="submit" className="w-full bg-green-500 text-white rounded-lg py-3 mt-4 hover:bg-green-600 transition-colors font-bold">
              Place Order
            </button>
          </div>

        </form>
      </main>
    </div>
  );
}
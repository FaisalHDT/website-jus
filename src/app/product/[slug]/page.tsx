
"use client"
import { ChangeEvent, use } from 'react';
import { products } from '@/data/product';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Header from '@/app/components/Header';
import AddToCartButton from '@/app/components/AddToCartButton';
import Footer from '@/app/components/Footer';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = products.find(p => p.slug === slug);

  if (!product) {
    notFound();
  }

  const backgroundStyle = { background: `radial-gradient(circle at center, ${product.bgColorStart}, ${product.bgColorEnd})` };

  return (
    <div style={backgroundStyle} className="text-white min-h-screen flex flex-col font-sans transition-all duration-700 ease-in-out">
    <Header 
        onCartClick={() => alert("Keranjang hanya bisa diakses dari halaman utama untuk saat ini.")}
        searchQuery={''} 
        onSearchChange={(e: ChangeEvent<HTMLInputElement>): void => {
            // Implement search change logic here
        }} 
    />

      <main className="flex-grow container mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
        </div>
          <div className="w-full lg:w-1/2 flex justify-center">
            <Image
              src={product.imageSrc} alt={product.name} width={400} height={800}
              className="max-h-[70vh] w-auto" style={{ objectFit: 'contain' }} priority
            />
          </div>
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
            <span className="text-lg text-white/80">{product.flavor}</span>
            <h1 className="text-5xl lg:text-7xl font-bold my-4">{product.name}</h1>
            <p className="text-lg font-bold text-white mb-6">{product.prices['default']}</p>
            <p className="text-white/90 leading-relaxed mb-8">{product.description} Ditambah dengan deskripsi yang lebih panjang dan menarik.</p>
            <div className="flex justify-center lg:justify-start">
                <AddToCartButton product={product} selectedSize={''} price={0} />
            </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
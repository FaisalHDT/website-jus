'use client'; 
import { useState, useEffect, useMemo } from 'react';
import { products, availableSizes } from '@/data/product';
import { useProductCarousel } from '@/hooks/useProductCarousel';
import Header from '@/app/components/Header';
import ProductInfo from '@/app/components/ProductInfo';
import ProductImage from '@/app/components/ProductImage';
import ProductOptions from '@/app/components/ProductOptions';
import Footer from '@/app/components/Footer';
import CartSidebar from '@/app/components/CartSidebar';
import AddToCartButton from '@/app/components/AddToCartButton';
import SearchResults from '@/app/components/SearchResults';

type Category = 'juice' | 'coffee';

export default function HomePage() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Category>('juice');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof products>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedSize, setSelectedSize] = useState(availableSizes[0]);

  useEffect(() => {
    const searching = searchQuery.trim() !== '';
    setIsSearching(searching);
    if (!searching) { setSearchResults([]); return; }
    const timer = setTimeout(() => {
      const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.flavor.toLowerCase().includes(searchQuery.toLowerCase()));
      setSearchResults(filtered);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const carouselProducts = useMemo(() => products.filter(p => p.category === currentCategory), [currentCategory]);
  const { currentProduct, animationDirection, handleWheel } = useProductCarousel(carouselProducts);

  useEffect(() => {
    if (currentProduct) {
      setSelectedSize(Object.keys(currentProduct.prices)[0]);
    }
  }, [currentProduct]);

  if (!currentProduct && !isSearching) {
    return (
      <div className="bg-[#2c2c2c] text-white min-h-screen flex flex-col items-center justify-center">
        <Header onCartClick={() => setIsCartOpen(true)} searchQuery={searchQuery} onSearchChange={(e) => setSearchQuery(e.target.value)} />
        <div className="flex-grow flex items-center justify-center text-center">
          <div>
            <h1 className="text-2xl">Produk Tidak Ditemukan</h1>
            <p className="text-white/70 mt-2">Silakan pilih kategori lain.</p>
          </div>
        </div>
        <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    );
  }

  const currentPrice = currentProduct.prices[selectedSize] || 0;
  const neutralBackground = { background: '#2c2c2c' };
  const dynamicBackground = { background: `radial-gradient(circle at center, ${currentProduct.bgColorStart}, ${currentProduct.bgColorEnd})` };

  return (
    <div 
      style={isSearching ? neutralBackground : dynamicBackground}
      className="text-white min-h-screen flex flex-col font-sans overflow-hidden transition-all duration-700 ease-in-out"
    >
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(e) => setSearchQuery(e.target.value)}
      />

      <main onWheel={isSearching ? undefined : handleWheel} className="flex-grow flex flex-col">
        {isSearching ? (
          <SearchResults results={searchResults} />
        ) : (
          <div className="flex-grow flex flex-col items-center justify-between px-6 lg:px-12 gap-4 lg:gap-0">
            <div className="flex items-center gap-4 my-4 lg:my-0 lg:mb-4 z-20">
              <button onClick={() => setCurrentCategory('juice')} className={`px-6 py-2 rounded-full text-sm transition-colors ${currentCategory === 'juice' ? 'bg-white text-black' : 'bg-white/10 backdrop-blur-sm'}`}>Juice</button>
              <button onClick={() => setCurrentCategory('coffee')} className={`px-6 py-2 rounded-full text-sm transition-colors ${currentCategory === 'coffee' ? 'bg-white text-black' : 'bg-white/10 backdrop-blur-sm'}`}>Coffee</button>
            </div>
            
            <div className="w-full flex-grow flex flex-col lg:flex-row items-center justify-between">
              <ProductInfo product={currentProduct} price={currentPrice} />
              <div className="w-full lg:w-1/2 flex flex-col items-center order-1 lg:order-2">
                <ProductImage product={currentProduct} animationDirection={animationDirection} />
                <AddToCartButton product={currentProduct} selectedSize={selectedSize} price={currentPrice} />
              </div>
              <ProductOptions product={currentProduct} selectedSize={selectedSize} onSizeChange={setSelectedSize} />
            </div>
          </div>
        )}
      </main>

      {!isSearching && <Footer />}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
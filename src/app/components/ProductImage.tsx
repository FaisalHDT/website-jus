import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/data/product';

interface ProductImageProps {
  product: Product;
  animationDirection: string;
}

export default function ProductImage({ product, animationDirection }: ProductImageProps) {
  // 1. Tentukan teks berdasarkan kategori produk
  const backgroundText = product.category === 'coffee' ? 'COFFEE' : 'JUICY';

  return (
    <Link href={`/product/${product.slug}`} className="w-full h-full">
      <div key={product.id} className={`w-full h-96 lg:h-auto relative flex justify-center items-center ${animationDirection}`}>
        
        {/* 2. Gunakan variabel 'backgroundText' di sini */}
        <h2 className="absolute text-white font-black z-10 text-9xl lg:text-[250px] leading-none select-none">
          {backgroundText}
        </h2>

        <Image
          src={product.imageSrc}
          alt={product.name}
          width={300}
          height={600}
          className="relative z-20 h-80 lg:h-[550px] w-auto cursor-pointer"
          style={{ objectFit: 'contain' }}
          priority
        />
      </div>
    </Link>
  );
}
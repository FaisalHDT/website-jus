'use client';
import { availableSizes } from '@/data/product';
import type { Product } from '@/data/product';
import type { Dispatch, SetStateAction } from 'react'; // Penting: Import tipe ini

// Definisikan tipe untuk props yang diterima komponen
interface ProductOptionsProps {
  product: Product;
  selectedSize: string;
  // Definisikan tipe untuk onSizeChange sebagai fungsi state setter
  onSizeChange: Dispatch<SetStateAction<string>>;
}

// Terapkan tipe pada props komponen
export default function ProductOptions({ product, selectedSize, onSizeChange }: ProductOptionsProps) {
  return (
    <div className="w-full lg:w-1/4 flex flex-col items-center lg:items-end gap-5 order-3 lg:order-3">
      <div>{product.flavor}</div>
      <div className="flex items-center gap-4">
        {availableSizes.map((size) => (
          <button
            key={size}
            onClick={() => onSizeChange(size)}
            className={`
              w-16 h-16 lg:w-20 lg:h-20 rounded-full transition-all text-sm
              hover:scale-110 hover:bg-white hover:text-black
              ${selectedSize === size
                ? 'bg-white text-black border-white'
                : 'border border-white/50'
              }
            `}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
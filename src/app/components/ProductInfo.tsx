import type { Product } from '@/data/product';

// Definisikan tipe props yang akan diterima oleh komponen ini
interface ProductInfoProps {
  product: Product;
  price: number; // Menerima harga yang sudah dihitung (berdasarkan ukuran)
}

export default function ProductInfo({ product, price }: ProductInfoProps) {
  return (
    // Container untuk kolom kiri
    <div className="w-full lg:w-1/4 text-center lg:text-left order-2 lg:order-1">
      
      {/* Nama Produk */}
      <h1 className="text-4xl lg:text-5xl font-bold mb-3">{product.name}</h1>
      
      {/* Deskripsi Produk */}
      <p className="text-sm leading-relaxed max-w-sm mx-auto lg:mx-0">{product.description}</p>
      
      {/* Harga Produk (sudah diformat ke Rupiah) */}
      <div className="mt-6 text-3xl lg:text-3xl font-bold">
        Rp {price.toLocaleString('id-ID')}
      </div>

    </div>
  );
}
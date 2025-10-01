import type { Product } from '@/data/product';
import Image from 'next/image';
import Link from 'next/link';

interface SearchResultsProps {
  results: Product[];
}

export default function SearchResults({ results }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">No products found</h2>
        <p className="text-white/70">Try a different keyword.</p>
      </div>
    );
  }

  return (
    <div className="px-6 lg:px-12 py-8">
      <h2 className="text-3xl font-bold mb-8">Search Results</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {results.map((product) => (
            <Link href={`/product/${product.slug}`} key={product.id} className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center group">
                <div className="relative h-48 mb-4">
                    <Image
                        src={product.imageSrc}
                        alt={product.name}
                        fill
                        style={{ objectFit: 'contain' }}
                        className="group-hover:scale-110 transition-transform duration-300"
                    />
                </div>
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-sm text-white/70">{product.prices.toString()}</p>
            </Link>
        ))}
      </div>
    </div>
  );
}
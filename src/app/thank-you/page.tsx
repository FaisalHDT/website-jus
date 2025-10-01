import Link from 'next/link';

export default function ThankYouPage() {
  return (
    <div className="text-white min-h-screen flex flex-col items-center justify-center text-center bg-[#2c2c2c] p-6">
      <h1 className="text-5xl font-bold mb-4">Thank You!</h1>
      <p className="text-lg text-white/80 mb-8">Your order has been placed successfully.</p>
      <Link href="/" className="bg-green-500 text-white rounded-lg py-3 px-8 hover:bg-green-600 transition-colors font-bold">
        Back to Home
      </Link>
    </div>
  );
}
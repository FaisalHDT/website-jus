export default function Footer() {
    return (
      <footer className="hidden lg:flex justify-between items-center py-6 px-12 text-sm z-30">
        <div className="flex items-center gap-5">
          <a href="#" className="hover:opacity-80">IG</a>
          <a href="#" className="hover:opacity-80">FB</a>
          <a href="#" className="hover:opacity-80">BE</a>
        </div>
        <div className="text-white/80">Choose your size</div>
        <a href="#" className="bg-white/10 rounded-full py-2 px-5 hover:bg-white/20 transition-colors">
          Import template &gt;
        </a>
      </footer>
    );
  }
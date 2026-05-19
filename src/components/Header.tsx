import { Search, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="px-6 lg:px-12 pt-10 pb-6 flex flex-col gap-8 bg-bg sticky top-0 z-40 border-b border-dark/5">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <div className="flex items-center gap-12">
          <h1 className="font-sans text-4xl lg:text-5xl font-black italic tracking-tighter text-primary cursor-pointer">
            CRAVE.
          </h1>
          
          <nav className="hidden lg:flex items-center gap-8 text-xs font-black uppercase tracking-[0.2em] text-dark/40">
            <a href="#" className="text-dark border-b-2 border-primary pb-1">Discover</a>
            <a href="#" className="hover:text-dark transition-colors">My Pantry</a>
            <a href="#" className="hover:text-dark transition-colors">Community</a>
            <a href="#" className="hover:text-dark transition-colors">Masterclass</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:relative lg:block">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search size={16} className="text-dark/40" />
            </div>
            <input
              type="text"
              placeholder="Search ingredients..."
              className="bg-white border-2 border-dark rounded-full pl-12 pr-6 py-2.5 w-64 text-xs font-bold placeholder:text-dark/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none"
            />
          </div>
          
          <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center border-2 border-dark shadow-sm hover:shadow-brutalist transition-all active:scale-95">
            <Bell size={20} className="text-dark" />
          </button>
          <div className="w-12 h-12 rounded-full bg-dark flex items-center justify-center text-white font-bold text-sm shadow-brutalist">
            US
          </div>
        </div>
      </div>
      
      {/* Mobile Search - Hidden on Desktop */}
      <div className="relative lg:hidden">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search size={18} className="text-dark/40" />
        </div>
        <input
          type="text"
          placeholder="Search recipes..."
          className="w-full h-14 bg-white border-2 border-dark rounded-full pl-12 pr-6 font-sans text-sm font-bold placeholder:text-dark/30 focus:ring-4 focus:ring-primary/10 transition-all outline-none"
        />
      </div>
    </header>
  );
}

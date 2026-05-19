import { CATEGORIES } from "../constants";
import { motion } from "motion/react";

interface CategoryBarProps {
  setActiveTab: (tab: string) => void;
}

export default function CategoryBar({ setActiveTab }: CategoryBarProps) {
  return (
    <div className="flex flex-col gap-6 px-0 py-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-dark/40">Popular Ingredients</h3>
        <button 
          onClick={() => setActiveTab("search")}
          className="lg:hidden text-[10px] font-black uppercase tracking-widest text-primary"
        >
          See All
        </button>
      </div>
      <div className="flex lg:flex-wrap overflow-x-auto lg:overflow-visible no-scrollbar gap-3 -mx-1 lg:mx-0">
        {CATEGORIES.map((cat) => (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab("search")}
            whileHover={{ scale: 1.05 }}
            className={`flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-full border-2 border-dark text-dark font-black text-[10px] uppercase tracking-widest bg-white hover:bg-primary hover:text-white transition-all shadow-sm hover:shadow-brutalist`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </motion.button>
        ))}
        {/* Extra pills for web look */}
        <button 
          onClick={() => setActiveTab("search")}
          className="hidden lg:flex px-6 py-3 rounded-full border-2 border-dark/10 text-dark/40 font-black text-[10px] uppercase tracking-widest bg-transparent hover:border-primary hover:text-primary transition-all"
        >
          Matcha
        </button>
        <button 
          onClick={() => setActiveTab("search")}
          className="hidden lg:flex px-6 py-3 rounded-full border-2 border-dark/10 text-dark/40 font-black text-[10px] uppercase tracking-widest bg-transparent hover:border-primary hover:text-primary transition-all shadow-none"
        >
          Salmon
        </button>
        <button 
          onClick={() => setActiveTab("search")}
          className="hidden lg:flex px-6 py-3 rounded-full border-2 border-dark/10 text-dark/40 font-black text-[10px] uppercase tracking-widest bg-transparent hover:border-primary hover:text-primary transition-all shadow-none"
        >
          Avocado
        </button>
      </div>
    </div>
  );
}

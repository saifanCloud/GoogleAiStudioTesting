import { RECIPES } from "../constants";
import { Recipe } from "../types";
import { Heart, Play, Clock, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface FavoritesViewProps {
  onRecipeClick: (recipe: Recipe) => void;
}

export default function FavoritesView({ onRecipeClick }: FavoritesViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="font-sans text-5xl font-black italic uppercase leading-none tracking-tighter mb-4">My Vault</h2>
          <p className="text-dark/40 text-xs font-black uppercase tracking-widest">{RECIPES.length} Curated Masterclasses</p>
        </div>
        <button className="hidden lg:flex px-6 py-3 rounded-full border-2 border-dark text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-brutalist">
          Add New Collection
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {RECIPES.map((recipe, index) => (
          <motion.div
            key={recipe.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative"
            onClick={() => onRecipeClick(recipe)}
          >
            <div className="editorial-card aspect-[4/5] shadow-brutalist-dark hover:shadow-brutalist transition-all duration-500">
               <img src={recipe.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" />
               <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 rounded-full bg-primary border-2 border-dark flex items-center justify-center text-white">
                    <Heart size={20} className="fill-white" />
                  </div>
               </div>
               <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] text-white/60 font-black uppercase tracking-widest mb-2 block">{recipe.chef}</span>
                  <h3 className="font-sans text-2xl lg:text-3xl font-black italic uppercase leading-[0.8] tracking-tighter text-white mb-4">
                    {recipe.title}
                  </h3>
                  <div className="flex items-center gap-4">
                    <button className="flex-1 bg-white text-dark py-3 rounded-2xl border-2 border-dark font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-colors">
                      <Play size={12} className="fill-current" /> Watch
                    </button>
                    <button className="w-12 h-12 rounded-2xl bg-dark border-2 border-white/20 flex items-center justify-center text-white hover:border-primary transition-colors">
                      <ChevronRight size={20} />
                    </button>
                  </div>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Empty State Mockup */}
      {RECIPES.length === 0 && (
        <div className="py-24 text-center">
           <div className="w-24 h-24 rounded-full bg-dark/5 flex items-center justify-center mx-auto mb-6">
             <Heart size={40} className="text-dark/20" />
           </div>
           <h3 className="font-sans text-2xl font-black uppercase italic tracking-tighter mb-2">Vault is empty</h3>
           <p className="text-dark/40 text-xs font-black uppercase tracking-widest">Start flexin' some recipes</p>
        </div>
      )}
    </div>
  );
}

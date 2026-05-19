import { CATEGORIES, RECIPES } from "../constants";
import { Search as SearchIcon, TrendingUp, Clock, Star } from "lucide-react";
import { motion } from "motion/react";

export default function SearchView() {
  const trendingSearches = ["Viral Pasta", "Matcha Hacks", "Quick Vegan", "Low Carb Lunch", "High Protein", "Air Fryer"];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:grid lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-8 space-y-12">
        <section>
          <div className="mb-8">
             <h2 className="font-sans text-3xl font-black italic uppercase leading-none tracking-tighter mb-4">Discover</h2>
             <p className="text-dark/40 text-xs font-black uppercase tracking-widest">Explore the Masterclass Catalog</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`h-40 p-6 rounded-[32px] border-2 border-dark shadow-sm hover:shadow-brutalist transition-all cursor-pointer relative overflow-hidden group ${cat.color}`}
              >
                <span className="text-4xl relative z-10">{cat.icon}</span>
                <h3 className="font-sans text-xl font-black uppercase italic tracking-tighter mt-4 relative z-10">{cat.name}</h3>
                <div className="absolute -bottom-4 -right-4 text-8xl opacity-10 font-black italic group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
           <h3 className="text-xs font-black uppercase tracking-[0.2em] text-dark/40 mb-6">Trending Recipes</h3>
           <div className="space-y-4">
              {RECIPES.slice(0, 3).map((recipe, i) => (
                <div key={recipe.id} className="flex gap-6 p-4 bg-white border-2 border-dark rounded-[32px] shadow-sm hover:shadow-brutalist transition-all cursor-pointer group">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-dark flex-shrink-0">
                    <img src={recipe.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex flex-col justify-center gap-1">
                    <h4 className="font-sans text-lg font-black italic uppercase tracking-tighter leading-none">{recipe.title}</h4>
                    <p className="text-[10px] text-dark/40 font-black uppercase tracking-widest">by {recipe.chef}</p>
                    <div className="flex items-center gap-3 mt-2">
                       <span className="flex items-center gap-1 text-[10px] font-bold"><Star size={12} className="text-primary fill-primary" /> {recipe.rating}</span>
                       <span className="flex items-center gap-1 text-[10px] font-bold text-dark/40"><Clock size={12} /> {recipe.time}</span>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </section>
      </div>

      <div className="lg:col-span-4 space-y-12">
         <section className="bg-dark text-white p-8 rounded-[40px] shadow-brutalist">
            <h3 className="font-sans text-xl font-black italic uppercase tracking-tighter mb-6 flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" /> Trending Now
            </h3>
            <div className="flex flex-wrap gap-2">
               {trendingSearches.map((tag) => (
                 <button key={tag} className="px-4 py-2 rounded-full border border-white/20 text-[10px] font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-colors">
                   #{tag}
                 </button>
               ))}
            </div>
         </section>
         
         <section className="p-8 border-2 border-dark rounded-[40px] bg-bg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl -mr-12 -mt-12" />
            <h3 className="font-serif italic text-2xl mb-4 leading-tight">"The secret ingredient is always a bit of chaos."</h3>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-dark/40">- Masterclass Pro</p>
         </section>
      </div>
    </div>
  );
}

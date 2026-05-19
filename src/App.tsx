/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import CategoryBar from "./components/CategoryBar";
import ShortsFeed from "./components/ShortsFeed";
import RecipeCard from "./components/RecipeCard";
import BottomNav from "./components/BottomNav";
import RecipeDetail from "./components/RecipeDetail";
import { RECIPES } from "./constants";
import { Recipe } from "./types";
import { motion } from "motion/react";

 export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <div className="min-h-screen pb-24 lg:pb-0 bg-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-12 lg:grid lg:grid-cols-12 lg:gap-12 lg:space-y-0">
        
        {/* Left Column: Discover & Trending */}
        <div className="lg:col-span-8 space-y-12">
          <section>
            <CategoryBar />
          </section>

          <section>
            <div className="flex justify-between items-baseline mb-6 border-b-2 border-dark pb-2">
              <h2 className="font-sans text-2xl lg:text-3xl font-black uppercase tracking-tighter">Trending Now</h2>
              <button className="text-[10px] lg:text-xs font-black uppercase tracking-widest text-primary">Masterclass Catalog</button>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
              {RECIPES.map((recipe, index) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  index={index}
                  onClick={() => setSelectedRecipe(recipe)}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Shorts & Community (Sticky on Desktop) */}
        <div className="lg:col-span-4 space-y-12">
          <div className="lg:sticky lg:top-40 space-y-12">
            <section>
              <ShortsFeed />
            </section>

            <section>
               <div className="bg-dark rounded-[40px] p-8 lg:p-10 text-white relative overflow-hidden shadow-brutalist transition-transform hover:scale-[1.02]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/40 rounded-full blur-3xl -mr-16 -mt-16" />
                  <div className="relative z-10">
                    <h3 className="font-sans text-3xl lg:text-4xl font-black italic uppercase leading-[0.8] tracking-tighter mb-4">
                      JOIN THE <span className="text-primary italic">FLEX.</span>
                    </h3>
                    <p className="text-white/60 text-[10px] lg:text-xs font-bold uppercase tracking-widest mb-8 leading-relaxed">
                      Upload your #CHERRYPASTA creation & win the Masterclass Apron.
                    </p>
                    <div className="flex -space-x-3 mb-8">
                       {[1,2,3,4].map(i => (
                         <div key={i} className="w-10 h-10 rounded-full border-2 border-dark bg-primary flex items-center justify-center text-[10px] font-bold">
                           {i}
                         </div>
                       ))}
                       <div className="w-10 h-10 rounded-full border-2 border-dark bg-white text-dark flex items-center justify-center text-[8px] font-black">+12K</div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-brutalist border-2 border-dark"
                    >
                      Join Challenge
                    </motion.button>
                  </div>
               </div>
            </section>
          </div>
        </div>
      </main>

      <div className="lg:hidden">
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      
      <RecipeDetail
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

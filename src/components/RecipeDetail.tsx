import { motion, AnimatePresence } from "motion/react";
import { Recipe } from "../types";
import { X, Clock, Users, Flame, Star, Play, ChevronLeft, Heart } from "lucide-react";
import { useState } from "react";

interface RecipeDetailProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export default function RecipeDetail({ recipe, onClose }: RecipeDetailProps) {
  const [activeTab, setActiveTab] = useState<"ingredients" | "steps" | "reviews">("ingredients");

  if (!recipe) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-[60] bg-white overflow-y-auto no-scrollbar lg:max-w-4xl lg:mx-auto lg:my-12 lg:rounded-[48px] lg:border-4 lg:border-dark lg:shadow-brutalist"
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex justify-between items-center p-6 bg-transparent pointer-events-none">
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-white border-2 border-dark shadow-brutalist-dark flex items-center justify-center pointer-events-auto active:scale-95 transition-transform hover:bg-primary hover:text-white"
          >
            <ChevronLeft size={24} />
          </button>
          <button className="w-12 h-12 rounded-full bg-primary border-2 border-dark shadow-brutalist-dark flex items-center justify-center pointer-events-auto active:scale-95 transition-transform text-white">
            <Heart size={20} className="fill-white" />
          </button>
        </div>

        {/* Hero Section */}
        <div className="relative px-6">
          <div className="relative h-[45vh] lg:h-[60vh] editorial-card shadow-brutalist-dark">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 lg:p-4">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] border border-white/20">
                  {recipe.difficulty}
                </span>
            </div>
          </div>
          
          <div className="pt-8 pb-6 lg:px-10">
             <h2 className="font-sans text-5xl lg:text-7xl font-black italic uppercase leading-[0.8] tracking-tighter mb-6">
               {recipe.title}
             </h2>
             
             <div className="grid grid-cols-3 gap-0 border-2 border-dark rounded-3xl lg:rounded-[32px] overflow-hidden mb-8 shadow-sm">
                <div className="flex flex-col items-center justify-center py-6 border-r-2 border-dark bg-white hover:bg-bg transition-colors">
                  <span className="text-[10px] text-dark/40 uppercase font-black tracking-widest mb-1">Time</span>
                  <span className="font-bold flex items-center gap-1 text-sm lg:text-base"><Clock size={16} className="text-primary"/> {recipe.time}</span>
                </div>
                <div className="flex flex-col items-center justify-center py-6 border-r-2 border-dark bg-white hover:bg-bg transition-colors">
                  <span className="text-[10px] text-dark/40 uppercase font-black tracking-widest mb-1">Rating</span>
                  <span className="font-bold flex items-center gap-1 text-sm lg:text-base"><Star size={16} className="text-primary fill-primary"/> {recipe.rating}</span>
                </div>
                <div className="flex flex-col items-center justify-center py-6 bg-white hover:bg-bg transition-colors">
                  <span className="text-[10px] text-dark/40 uppercase font-black tracking-widest mb-1">Cals</span>
                  <span className="font-bold flex items-center gap-1 text-sm lg:text-base"><Flame size={16} className="text-primary"/> {recipe.calories}</span>
                </div>
             </div>

             <div className="p-8 lg:p-12 bg-dark text-white rounded-[40px] mb-8 relative overflow-hidden shadow-brutalist">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/30 rounded-full blur-3xl -mr-16 -mt-16" />
               <p className="font-serif italic text-2xl lg:text-3xl leading-snug relative z-10 text-white/90">
                 "{recipe.description}"
               </p>
             </div>
          </div>
        </div>

        {/* Tabs Content - Centered */}
        <div className="px-6 lg:px-16 py-4 max-w-4xl mx-auto">
          <div className="flex gap-8 border-b-2 border-dark mb-8 overflow-x-auto no-scrollbar">
            {(["ingredients", "steps", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all relative whitespace-nowrap ${
                  activeTab === tab ? "text-dark" : "text-dark/30"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="tabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-1.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="pb-12"
          >
            {activeTab === "ingredients" && (
              <ul className="space-y-3">
                {recipe.ingredients.map((item, i) => (
                  <li key={i} className="flex items-center gap-4 p-5 bg-white border-2 border-dark rounded-2xl shadow-sm">
                    <div className="w-4 h-4 rounded-full border-4 border-primary" />
                    <span className="font-bold uppercase tracking-tighter text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === "steps" && (
              <div className="space-y-6">
                {recipe.instructions.map((step, i) => (
                  <div key={i} className="flex gap-6 p-6 bg-white border-2 border-dark rounded-[32px] shadow-sm">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-dark text-white flex items-center justify-center font-sans font-black text-xl italic shadow-brutalist">
                      {i + 1}
                    </div>
                    <p className="text-dark font-bold leading-relaxed pt-2">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                <div className="border-4 border-dark p-8 rounded-[40px] text-center bg-white shadow-brutalist">
                  <p className="text-5xl font-sans font-black italic uppercase tracking-tighter mb-2">{recipe.rating}</p>
                  <p className="text-dark/40 text-xs font-black uppercase tracking-widest">Masterclass Score</p>
                  <div className="flex justify-center gap-1 mt-6">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={28} className={s <= Math.floor(recipe.rating) ? "text-primary fill-primary" : "text-dark/10"} />
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    { user: "SARAH J.", text: "OMFG SO EASY AND LOOKS SO AESTHETIC! 📸", rating: 5 },
                    { user: "LEO M.", text: "PERFECT FOR LUNCH PREP. GREAT FLAVORS.", rating: 4 }
                  ].map((review, i) => (
                    <div key={i} className="p-5 border-2 border-dark rounded-3xl bg-white shadow-sm">
                      <div className="flex justify-between items-center mb-2">
                        <p className="font-black text-[10px] tracking-widest text-primary">{review.user}</p>
                        <div className="flex gap-0.5">
                           {[...Array(review.rating)].map((_, i) => <Star key={i} size={10} className="fill-primary text-primary" />)}
                        </div>
                      </div>
                      <p className="text-dark font-bold text-sm tracking-tight">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
        
        {/* Spacer for bottom nav area if needed, though this is a full-screen display */}
        <div className="h-20" />
      </motion.div>
    </AnimatePresence>
  );
}

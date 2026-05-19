import { Clock, Star, Heart } from "lucide-react";
import { Recipe } from "../types";
import { motion } from "motion/react";
import { useState } from "react";

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
  onClick: () => void;
  key?: string | number;
}

export default function RecipeCard({ recipe, index, onClick }: RecipeCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Varied sizes for bento feel
  const isLarge = index % 3 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className={`editorial-card group cursor-pointer shadow-brutalist-dark hover:shadow-brutalist active:scale-[0.98] ${
        isLarge ? "col-span-2 aspect-[4/3]" : "col-span-1 aspect-square md:aspect-[3/4]"
      }`}
      onClick={onClick}
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" />
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsFavorite(!isFavorite);
        }}
        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white border-2 border-dark flex items-center justify-center transition-colors hover:bg-primary group/fav"
      >
        <Heart
          size={20}
          className={isFavorite ? "fill-primary text-primary" : "text-dark group-hover/fav:text-white transition-colors"}
        />
      </button>

      <div className="absolute bottom-5 left-5 right-5 text-white">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 bg-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
            {recipe.difficulty}
          </span>
          <div className="flex items-center gap-1 text-[10px] font-bold bg-white/10 backdrop-blur-md rounded-full px-2 py-1">
            <Star size={12} className="fill-primary text-primary" />
            <span>{recipe.rating}</span>
          </div>
        </div>
        <h3 className={`font-sans font-black italic uppercase leading-[0.9] tracking-tighter mb-2 ${isLarge ? "text-4xl" : "text-xl"}`}>
          {recipe.title}
        </h3>
        <div className="flex items-center gap-3 text-white/70 text-xs font-bold uppercase tracking-tighter">
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-primary" />
            <span>{recipe.time}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>{recipe.calories}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

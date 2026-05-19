import { motion } from "motion/react";
import { RECIPES } from "../constants";

export default function ShortsFeed() {
  return (
    <div className="py-2">
      <div className="flex justify-between items-center px-6 mb-4">
        <h2 className="font-sans text-xl font-black uppercase tracking-tight">Quick Bites</h2>
        <button className="text-sm font-bold text-primary uppercase tracking-widest">See all</button>
      </div>
      
      <div className="flex overflow-x-auto no-scrollbar gap-4 px-6 snap-x snap-mandatory">
        {RECIPES.map((recipe) => (
          <motion.div
            key={`short-${recipe.id}`}
            whileHover={{ y: -5 }}
            className="flex-shrink-0 w-32 h-48 rounded-2xl overflow-hidden relative snap-start border-2 border-dark shadow-sm"
          >
            <img
              src={recipe.videoThumbnail}
              alt={recipe.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 bg-dark p-2">
              <p className="text-[10px] text-white font-black uppercase truncate leading-none">
                {recipe.title}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

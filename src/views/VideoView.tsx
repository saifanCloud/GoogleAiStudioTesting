import { RECIPES } from "../constants";
import { Play, Heart, MessageCircle, Share2, Music } from "lucide-react";
import { motion } from "motion/react";

export default function VideoView() {
  return (
    <div className="h-[calc(100vh-80px)] lg:h-[calc(100vh-100px)] overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-black">
      {RECIPES.map((recipe, index) => (
        <section key={recipe.id} className="h-full w-full relative snap-start">
          <img
            src={recipe.videoThumbnail}
            alt={recipe.title}
            className="w-full h-full object-cover opacity-70"
            referrerPolicy="no-referrer"
          />
          
          {/* Overlay UI */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-12 text-white">
            <div className="flex justify-between items-end">
              <div className="flex-1 pr-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full border-2 border-primary bg-dark overflow-hidden uppercase font-black italic flex items-center justify-center text-xs">
                    {recipe.chef.slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm tracking-tight">@{recipe.chef.toLowerCase().replace(" ", "")}</h3>
                    <p className="text-[10px] text-white/60 font-black uppercase tracking-widest">Masterclass Chef</p>
                  </div>
                </div>
                
                <h2 className="font-sans text-4xl lg:text-6xl font-black italic uppercase leading-[0.8] tracking-tighter mb-4">
                  {recipe.title}
                </h2>
                
                <p className="text-sm font-medium mb-6 line-clamp-2 text-white/80 max-w-md italic">
                  "{recipe.description}"
                </p>
                
                <div className="flex items-center gap-2">
                   <Music size={14} className="animate-spin-slow" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Original Audio - Trending Beats</span>
                </div>
              </div>

              <div className="flex flex-col gap-6 items-center">
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-active:scale-90 transition-transform">
                    <Heart size={28} className="text-white" />
                  </div>
                  <span className="text-[10px] font-black tracking-widest">{recipe.reviews}K</span>
                </div>
                
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-active:scale-90 transition-transform">
                    <MessageCircle size={28} className="text-white" />
                  </div>
                  <span className="text-[10px] font-black tracking-widest">842</span>
                </div>

                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-active:scale-90 transition-transform">
                    <Share2 size={28} className="text-white" />
                  </div>
                  <span className="text-[10px] font-black tracking-widest">3.2K</span>
                </div>

                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 rounded-full border-4 border-white/20 p-1 mt-4"
                >
                  <div className="w-full h-full rounded-full bg-primary" />
                </motion.div>
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/20">
             <motion.div 
               initial={{ width: 0 }}
               whileInView={{ width: "100%" }}
               transition={{ duration: 15, ease: "linear" }}
               className="h-full bg-primary"
             />
          </div>
        </section>
      ))}
    </div>
  );
}

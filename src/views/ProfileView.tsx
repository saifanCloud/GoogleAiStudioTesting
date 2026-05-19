import { motion } from "motion/react";
import { Settings, Grid, Bookmark, User, Star, Flame, Trophy } from "lucide-react";

export default function ProfileView() {
  const stats = [
    { label: "Mastered", value: "24", icon: Star },
    { label: "Streak", value: "12", icon: Flame },
    { label: "Badges", value: "8", icon: Trophy },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Profile Header */}
      <section className="flex flex-col items-center mb-12">
        <div className="relative mb-6">
          <div className="w-32 h-32 rounded-full border-4 border-dark overflow-hidden shadow-brutalist">
            <img src="https://picsum.photos/seed/user/200/200" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-primary border-4 border-bg flex items-center justify-center text-white shadow-sm">
            <Settings size={16} />
          </button>
        </div>
        
        <h2 className="font-sans text-4xl font-black italic uppercase tracking-tighter mb-1">USER_STUDIO</h2>
        <p className="text-primary font-black uppercase tracking-widest text-[10px]">Master Chef Level 4</p>
        
        <p className="text-center text-dark/60 font-medium italic mt-4 max-w-sm">
          "Flavor enthusiast & part-time pasta scientist. 🍝 Living for the aesthetic bites."
        </p>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-3 gap-4 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 bg-white border-2 border-dark rounded-[32px] shadow-sm flex flex-col items-center text-center hover:shadow-brutalist transition-all transition-duration-300">
            <stat.icon size={20} className="text-primary mb-2" />
            <p className="text-2xl font-sans font-black italic uppercase tracking-tighter leading-none">{stat.value}</p>
            <p className="text-[10px] text-dark/40 font-black uppercase tracking-widest mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Tabs / Content Area */}
      <section>
        <div className="flex border-b-2 border-dark mb-8">
           <button className="flex-1 pb-4 flex items-center justify-center gap-2 border-b-4 border-primary">
              <Grid size={18} className="text-primary" />
              <span className="font-black uppercase tracking-widest text-xs">My Flexes</span>
           </button>
           <button className="flex-1 pb-4 flex items-center justify-center gap-2 text-dark/30 hover:text-dark transition-colors">
              <Bookmark size={18} />
              <span className="font-black uppercase tracking-widest text-xs opacity-0 md:opacity-100">Saved</span>
           </button>
           <button className="flex-1 pb-4 flex items-center justify-center gap-2 text-dark/30 hover:text-dark transition-colors">
              <User size={18} />
              <span className="font-black uppercase tracking-widest text-xs opacity-0 md:opacity-100">Tagged</span>
           </button>
        </div>

        <div className="grid grid-cols-3 gap-2 lg:gap-4">
           {[...Array(9)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square bg-dark rounded-xl lg:rounded-2xl overflow-hidden border-2 border-dark"
              >
                 <img src={`https://picsum.photos/seed/profile-${i}/300/300`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </motion.div>
           ))}
        </div>
      </section>
      
      {/* Settings / Actions */}
      <section className="mt-12 space-y-4">
         <button className="w-full p-5 bg-white border-2 border-dark rounded-2xl flex items-center justify-between font-black uppercase tracking-widest text-xs hover:bg-bg transition-colors">
            <span>Edit Profile</span>
            <span className="text-dark/20">→</span>
         </button>
         <button className="w-full p-5 bg-white border-2 border-dark rounded-2xl flex items-center justify-between font-black uppercase tracking-widest text-xs hover:bg-bg transition-colors">
            <span>Notification Settings</span>
            <span className="text-dark/20">→</span>
         </button>
         <button className="w-full p-5 bg-primary/10 text-primary border-2 border-primary/20 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all">
            Log Out
         </button>
      </section>
    </div>
  );
}

import { Home, Search, Heart, Play, User } from "lucide-react";
import { motion } from "motion/react";

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: "home", icon: Home },
    { id: "video", icon: Play },
    { id: "search", icon: Search },
    { id: "favorites", icon: Heart },
    { id: "profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-dark z-50 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-20 px-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            id={`nav-tab-${tab.id}`}
            className="relative flex flex-col items-center justify-center w-12 h-12"
          >
            <tab.icon
              size={22}
              strokeWidth={activeTab === tab.id ? 2.5 : 2}
              className={`transition-colors duration-300 ${
                activeTab === tab.id ? "text-primary" : "text-dark/30"
              }`}
            />
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-2 w-8 h-1 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}

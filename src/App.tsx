/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import RecipeDetail from "./components/RecipeDetail";
import HomeView from "./views/HomeView";
import VideoView from "./views/VideoView";
import SearchView from "./views/SearchView";
import FavoritesView from "./views/FavoritesView";
import ProfileView from "./views/ProfileView";
import { Recipe } from "./types";

 export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const renderView = () => {
    switch (activeTab) {
      case "home":
        return <HomeView onRecipeClick={setSelectedRecipe} setActiveTab={setActiveTab} />;
      case "video":
        return <VideoView />;
      case "search":
        return <SearchView />;
      case "favorites":
        return <FavoritesView onRecipeClick={setSelectedRecipe} />;
      case "profile":
        return <ProfileView />;
      default:
        return <HomeView onRecipeClick={setSelectedRecipe} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen pb-24 lg:pb-0 bg-bg">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main>
        {renderView()}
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

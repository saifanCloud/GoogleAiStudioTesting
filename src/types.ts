export interface Recipe {
  id: string;
  title: string;
  image: string;
  chef: string;
  time: string;
  rating: number;
  reviews: number;
  difficulty: "Easy" | "Medium" | "Expert";
  calories: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  videoThumbnail: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

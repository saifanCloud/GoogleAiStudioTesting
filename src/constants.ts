import { Recipe, Category } from "./types";

export const CATEGORIES: Category[] = [
  { id: "1", name: "Vegan", icon: "🥬", color: "bg-green-100" },
  { id: "2", name: "Italian", icon: "🍕", color: "bg-orange-100" },
  { id: "3", name: "Asian", icon: "🍜", color: "bg-red-100" },
  { id: "4", name: "Breakfast", icon: "🍳", color: "bg-yellow-100" },
  { id: "5", name: "Dessert", icon: "🍩", color: "bg-pink-100" },
];

export const RECIPES: Recipe[] = [
  {
    id: "1",
    title: "Vibrant Cherry Tomato Pasta",
    image: "/src/assets/images/hero_pasta_vibrant_1779196702671.png",
    chef: "Chef Marco",
    time: "15 min",
    rating: 4.9,
    reviews: 128,
    difficulty: "Easy",
    calories: "450 kcal",
    description: "A burst of Italian sun in every bite. Simple, fresh, and incredibly satisfying for those busy weeknights.",
    ingredients: [
      "250g Spaghetti",
      "200g Cherry tomatoes",
      "3 Garlic cloves, minced",
      "Fresh basil leaves",
      "Extra virgin olive oil",
      "Parmesan cheese",
      "Pinch of red chili flakes"
    ],
    instructions: [
      "Boil spaghetti in salted water until al dente.",
      "In a pan, sauté minced garlic and chili flakes in olive oil until fragrant.",
      "Add halved cherry tomatoes and cook until they burst and release their juices.",
      "Toss the pasta into the tomato sauce with a splash of pasta water.",
      "Finish with fresh basil and plenty of Parmesan."
    ],
    videoThumbnail: "https://picsum.photos/seed/pasta-video/400/600"
  },
  {
    id: "2",
    title: "Dragonfruit Glow Bowl",
    image: "/src/assets/images/smoothie_bowl_aesthetic_1779196718927.png",
    chef: "Luna Wellness",
    time: "10 min",
    rating: 4.8,
    reviews: 86,
    difficulty: "Easy",
    calories: "320 kcal",
    description: "Start your morning with a neon burst of antioxidants. This aesthetic bowl is as healthy as it looks.",
    ingredients: [
      "1 Frozen dragonfruit packet",
      "1 Frozen banana",
      "1/2 cup Coconut milk",
      "Chia seeds",
      "Fresh blueberries",
      "Granola"
    ],
    instructions: [
      "Blend dragonfruit, banana, and coconut milk until thick and creamy.",
      "Pour into your favorite bowl.",
      "Top with blueberries, chia seeds, and granola in aesthetic stripes.",
      "Take a photo (obviously) and enjoy!"
    ],
    videoThumbnail: "https://picsum.photos/seed/smoothie-video/400/600"
  },
  {
    id: "3",
    title: "Zen Matcha Cloud",
    image: "/src/assets/images/matcha_latte_minimalist_1779196734569.png",
    chef: "Mika Kyoto",
    time: "5 min",
    rating: 5.0,
    reviews: 240,
    difficulty: "Medium",
    calories: "120 kcal",
    description: "The ultimate meditative beverage. Learn the art of whisking the perfect ceremonial grade matcha.",
    ingredients: [
      "1 tsp Ceremonial grade matcha",
      "2 oz Warm water (not boiling)",
      "6 oz Oat milk",
      "1 tsp Honey or maple syrup (optional)"
    ],
    instructions: [
      "Sift matcha powder into a bowl to remove lumps.",
      "Add warm water and whisk in a 'W' motion until frothy.",
      "Steam oat milk and pour over the matcha.",
      "Sweeten if desired and top with a dusting of matcha powder."
    ],
    videoThumbnail: "https://picsum.photos/seed/matcha-video/400/600"
  },
  {
    id: "4",
    title: "Spicy Ramen Hack",
    image: "https://picsum.photos/seed/ramen/800/800",
    chef: "Ramen King",
    time: "12 min",
    rating: 4.7,
    reviews: 512,
    difficulty: "Easy",
    calories: "580 kcal",
    description: "Taking instant ramen to the next level with creamy yolk and garlic butter. A late-night staple.",
    ingredients: [
      "1 Pack Instant Ramen",
      "1 Egg yolk",
      "1 tbsp Kewpie mayo",
      "1 clove Garlic, grated",
      "Chili oil",
      "Green onions"
    ],
    instructions: [
      "Cook noodles according to packet instructions.",
      "In a bowl, mix mayo, egg yolk, ramen seasoning, and garlic.",
      "Slowly whisk in half a cup of hot ramen water into the mix.",
      "Add noodles and top with chili oil and green onions."
    ],
    videoThumbnail: "https://picsum.photos/seed/ramen-video/400/600"
  }
];

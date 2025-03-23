// types.ts

export type FoodType = 'veg' | 'fish' | 'meat' | 'dessert';
export type CuisineOrigin = 'korean' | 'japanese' | 'indian' | 'italian' | 'mexican' | 'chinese' | 'thai' | 'mediterranean' | 'american' | 'spanish' | 'greek' | 'portuguese' | 'other';

// Ingredient interface for structured ingredients
export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface FoodCardProps {
  name: string;
  type: FoodType;
  breakfast?: boolean;  // Make breakfast optional
  origin?: CuisineOrigin;
  description?: string;  // Make description optional
  ingredients?: Ingredient[];  // Adapted to use an array of Ingredient objects
  preparation?: string;  // Make preparation optional
  price?: number;  // Make price optional
  calories?: number;  // Make calories optional
}

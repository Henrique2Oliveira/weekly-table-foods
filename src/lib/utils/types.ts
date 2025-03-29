// types.ts

export type FoodType = 'veg' | 'fish' | 'meat' | 'dessert';
export type CuisineOrigin = 'korean' | 'japanese' | 'indian' | 'italian' | 'mexican' | 'chinese' | 'thai' | 'mediterranean' | 'american' | 'spanish' | 'greek' | 'portuguese' | 'other';

// Ingredient interface for structured ingredients
export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  section?: string; // Added section field
}

// Macros interface for nutritional values
export interface Macros {
  protein?: number;
  fat?: number;
  fiber?: number;
  carbs?: number;
}

// FoodCardProps interface, with all fields to be optional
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
  imgURL?: string;  // Added imgURL field for the image URL
  macros?: Macros;  // Added macros for nutritional information
}

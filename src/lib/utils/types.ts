// types.ts
export type FoodType = 'veg' | 'fish' | 'meat' | 'dessert';
export type CuisineOrigin = 'korean' | 'japanese' | 'indian' | 'italian' | 'mexican' | 'chinese' | 'thai' | 'mediterranean' | 'american' | 'spanish' | 'greek' | 'portuguese' | 'other';

// types.ts
export interface FoodCardProps {
  name: string;
  type: FoodType;
  breakfast?: boolean;  // Make breakfast optional
  origin?: CuisineOrigin;
  description?: string;  // Make description optional
  ingredients?: string[];  // Make ingredients optional
  preparation?: string;  // Make preparation optional
  price?: number;  // Make price optional
  calories?: number;  // Make calories optional
}

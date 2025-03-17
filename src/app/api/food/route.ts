import { NextApiRequest, NextApiResponse } from "next";
import Food from "@/models/food"; // Assuming Food model is correct

// Defining the type for the Food model
interface FoodItem {
  name: string;
  type: "breakfast" | "lunch" | "dinner";
  calories: number;
  ingredients: string[];
  origin?: string;
  breakfast: boolean; // Assuming you have a "breakfast" column that determines if the meal is breakfast
}

// Function to fetch a random meal of the specified type
const getRandomMeal = async (mealType: "breakfast" | "lunch" | "dinner"): Promise<FoodItem | null> => {
  try {
    const meals = await Food.aggregate([
      { $match: { type: mealType } },
      { $sample: { size: 1 } }, // Returns a random meal
    ]);
    return meals[0] as FoodItem | null; // Returns the random meal
  } catch (error) {
    console.error("Error fetching random meal:", error);
    return null;
  }
};

// Function to fetch a random meal for breakfast, checking the "breakfast" boolean column
const getBreakfastMeal = async (): Promise<FoodItem | null> => {
  try {
    const meals = await Food.aggregate([
      { $match: { breakfast: true } }, // Only fetch meals where the breakfast column is true
      { $sample: { size: 1 } }, // Returns a random meal
    ]);
    return meals[0] as FoodItem | null; // Returns the random breakfast meal
  } catch (error) {
    console.error("Error fetching breakfast meal:", error);
    return null;
  }
};

// API handler function to manage the request
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { type } = req.query; // Meal type (breakfast, lunch, dinner)

  // Validating the meal type
  if (!type || !["breakfast", "lunch", "dinner"].includes(type as string)) {
    return res.status(400).json({ error: "Invalid meal type." });
  }

  let randomMeal = null;

  if (type === "breakfast") {
    // Fetch a random breakfast meal if the type is "breakfast"
    randomMeal = await getBreakfastMeal();
  } else {
    // Fetch a random meal from lunch or dinner
    randomMeal = await getRandomMeal(type as "lunch" | "dinner");
  }

  // Return the result if a meal was found, else return an error
  if (randomMeal) {
    res.status(200).json(randomMeal);
  } else {
    res.status(500).json({ error: "Error fetching meal." });
  }
}

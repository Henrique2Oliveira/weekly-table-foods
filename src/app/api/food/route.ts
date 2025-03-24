import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect"; // Ensure DB connection
import Food from "@/models/food"; // Import the Food model

// Maximum number of samples the user can request
const MAX_SAMPLE_SIZE = 20;

export async function GET(req: NextRequest) {
  // Connect to the database
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type"); // "breakfast", "lunch", or "dinner"
    const size = parseInt(searchParams.get("size") || "1", 10); // Get the sample size
    const calories = parseInt(searchParams.get("calories") || "0", 10); // Optional calories value

    // Validate meal type
    if (!type || !["breakfast", "lunch", "dinner"].includes(type)) {
      return NextResponse.json({ error: "Invalid meal type." }, { status: 400 });
    }

    // Validate sample size
    if (isNaN(size) || size < 1 || size > MAX_SAMPLE_SIZE) {
      return NextResponse.json({ error: `Sample size must be between 1 and ${MAX_SAMPLE_SIZE}.` }, { status: 400 });
    }

    // Optional: Validating calories if present
    if (isNaN(calories) || calories < 0) {
      return NextResponse.json({ error: "Invalid calories value." }, { status: 400 });
    }

    const isBreakfast = type === "breakfast";
    
    let calorieFilter = {};
    if (calories > 0) {
      const minCalories = Math.floor((calories / 3) * 0.7);
      const maxCalories = Math.ceil((calories / 3) * 1.2);
      calorieFilter = { calories: { $gte: minCalories, $lte: maxCalories } };
    }

    // Query meals with calorie filter (if provided)
    let meals = await Food.aggregate([
      { $match: { breakfast: isBreakfast, ...calorieFilter } },
      { $sample: { size } },
    ]);

    if (!meals.length) {
      return NextResponse.json({ error: "No meals found." }, { status: 404 });
    }

    // If you still need to allow duplicates, repeat the $sample operator
    const mealIds = meals.map(meal => meal._id); // Collect the IDs of the meals returned
    const extraMeals = await Food.aggregate([
      { $match: { _id: { $in: mealIds } } },
      { $sample: { size } },
    ]);

    meals = [...meals, ...extraMeals]; // Combine both sets of meals

    return NextResponse.json(meals, { status: 200 }); // Return the random meals, including duplicates
  } catch (error) {
    console.error("Error fetching meal:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect"; // Ensure DB connection
import Food from "@/models/food"; // Import the Food model

export async function GET(req: NextRequest) {
  // Connect to the database
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type"); // "breakfast", "lunch", or "dinner"
    const size = parseInt(searchParams.get("size") || "1", 10); // Get the sample size
    const calories = parseInt(searchParams.get("calories") || "0", 10); // Valor opcional

    if (!type || !["breakfast", "lunch", "dinner"].includes(type)) {
      return NextResponse.json({ error: "Invalid meal type." }, { status: 400 });
    }

    if (isNaN(size) || (size < 1 || size >= 17)) {
      return NextResponse.json({ error: "Invalid sample size." }, { status: 400 });
    }

    const isBreakfast = type === "breakfast";

    let calorieFilter = {};
    if (!isNaN(calories) && calories > 0) {

      let minCalories:number;

      if(isBreakfast){ //for breakfast meal querys search a little lower on the pivot
        minCalories = Math.floor((calories / 3) * 0.45); // Higher 500
      }
      else{
        minCalories = Math.floor((calories / 3) * 0.8);
      }
      const maxCalories = Math.ceil((calories / 3) * 1.2);
      calorieFilter = { calories: { $gte: minCalories, $lte: maxCalories } };
    }

    // Query meals with calorie filter (if provided)
    let meals = await Food.aggregate([
      { $match: { breakfast: isBreakfast, ...calorieFilter } },
      { $sample: { size } }, // Select random samples
    ]);


    if (!meals.length) {
      return NextResponse.json({ error: "No meals found." }, { status: 404 });
    }

    // Allowing duplicate results by repeating the $sample operator
    // If you still need to allow duplicates in the response, you can adjust the query like this:
    const mealIds = meals.map(meal => meal._id); // Collect the IDs of the meals returned
    const extraMeals = await Food.aggregate([
      { $match: { _id: { $in: mealIds } } },
      { $sample: { size } } // Again, sample from the returned meals (allowing repeats)
    ]);

    meals = [...meals, ...extraMeals]; // Combine both sets of meals

    return NextResponse.json(meals, { status: 200 }); // Return the random meals, including duplicates
  } catch (error) {
    console.error("Error fetching meal:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

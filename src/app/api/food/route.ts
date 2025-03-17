import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect"; // Ensure DB connection
import Food from "@/models/food"; // Import the Food model

export async function GET(req: NextRequest) {
  // Connect to the database
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type'); // "breakfast", "lunch", or "dinner"

    if (!type || !["breakfast", "lunch", "dinner"].includes(type)) {
      return NextResponse.json({ error: "Invalid meal type." }, { status: 400 });
    }

    const isBreakfast = type === "breakfast";

    // Query meals based on breakfast status
    const meals = await Food.aggregate([
      { $match: { breakfast: isBreakfast } },
      { $sample: { size: 1 } } // Get one random meal
    ]);

    if (!meals.length) {
      return NextResponse.json({ error: "No meals found." }, { status: 404 });
    }

    return NextResponse.json(meals[0], { status: 200 }); // Return the random meal
  } catch (error) {
    console.error("Error fetching meal:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

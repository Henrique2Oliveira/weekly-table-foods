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

    if (!type || !["breakfast", "lunch", "dinner"].includes(type)) {
      return NextResponse.json({ error: "Invalid meal type." }, { status: 400 });
    }

    if (isNaN(size) || (size < 1 || size >= 15)) {
      return NextResponse.json({ error: "Invalid sample size." }, { status: 400 });
    }

    const isBreakfast = type === "breakfast";

    // Query meals based on breakfast status with dynamic sample size
    const meals = await Food.aggregate([
      { $match: { breakfast: isBreakfast } },
      { $sample: { size } }, // Get the requested sample size
    ]);

    if (!meals.length) {
      return NextResponse.json({ error: "No meals found." }, { status: 404 });
    }

    return NextResponse.json(meals, { status: 200 }); // Return the random meals
  } catch (error) {
    console.error("Error fetching meal:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

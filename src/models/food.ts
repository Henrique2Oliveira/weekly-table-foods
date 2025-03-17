import mongoose, { Schema, Document } from "mongoose";

interface IFood extends Document {
  name: string;
  type: "breakfast" | "lunch" | "dinner";
  calories: number;
  ingredients: string[];
  origin?: string;
}

const FoodSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["breakfast", "lunch", "dinner"], required: true },
    // calories: { type: Number, required: false },
    // ingredients: { type: [String], required: false },
    origin: { type: String },
  },
  { timestamps: true }
);

const Food = mongoose.model<IFood>("Food", FoodSchema);

export default Food;

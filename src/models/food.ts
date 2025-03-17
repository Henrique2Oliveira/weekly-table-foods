import mongoose, { Schema, Document } from "mongoose";

interface IFood extends Document {
  name: string;
  type: "veg" | "meat" | "fish" | "dessert";
  breakfast: boolean;
  origin?: string;
  description: string;
  ingredients: string[];
  preparation: string;
  price: number;
  calories: number;
}

const FoodSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["veg", "meat", "fish", "dessert"], required: true },
    breakfast: { type: Boolean, required: true },
    origin: { type: String },
    description: { type: String, required: true },
    ingredients: { type: [String], required: true },
    preparation: { type: String, required: true },
    price: { type: Number, required: true },
    calories: { type: Number, required: true },
  },
  { timestamps: true }
);

const Food = mongoose.models.Food || mongoose.model<IFood>("Food", FoodSchema);

export default Food;

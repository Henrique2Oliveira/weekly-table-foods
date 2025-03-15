"use client"; // Required for interactivity in Next.js

import React, { useState } from "react";
import { motion } from "framer-motion";
import Meal from "@/components/mealTemplate/Meal";
import { foodData } from "@/db/db";
import Link from "next/link";

const daysOfTheWeek: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

type FoodType = 'veg' | 'fish' | 'meat' | 'dessert';
type CuisineOrigin = 'korean' | 'japanese' | 'indian' | 'italian' | 'mexican' | 'chinese' | 'thai' | 'mediterranean' | 'american' | 'other';

interface FoodCardProps {
  name: string;
  type: FoodType;
  origin?: CuisineOrigin;
  description?: string;
  ingredients?: string[];
  preparation?: string;
  price?: number;
  calories?: number;
}

// Function to get a random meal from a specific category
const getRandomMeal = (category: keyof typeof foodData): FoodCardProps => {
  const meals = foodData[category] as FoodCardProps[];
  return meals[Math.floor(Math.random() * meals.length)];
};


const Table = () => {

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Function to get the 7 days starting from today
  const getNext7Days = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const day = new Date(today);
      day.setDate(today.getDate() + i);
      days.push(formatDate(day));
    }
    return days;
  };

  // Get the 7 days
  const dataOfThePlanner = getNext7Days();

  // Generate initial weekly meal plan
  const [weeklyMealPlan, setWeeklyMealPlan] = useState(
    daysOfTheWeek.map(() => ({
      breakfast: getRandomMeal("breakfast"),
      lunch: getRandomMeal("lunch"),
      dinner: getRandomMeal("dinner"),
    }))
  );

  // Function to change all meals of a specific day
  const handleDayClick = (dayIndex: number) => {
    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex
          ? {
            breakfast: getRandomMeal("breakfast"),
            lunch: getRandomMeal("lunch"),
            dinner: getRandomMeal("dinner"),
          }
          : dayPlan
      )
    );
  };

  // Function to change a single meal when clicking on a meal cell
  const handleMealClick = (dayIndex: number, mealType: "breakfast" | "lunch" | "dinner") => {
    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex
          ? { ...dayPlan, [mealType]: getRandomMeal(mealType) }
          : dayPlan
      )
    );
  };

  // Function to print just the table
  const handlePrint = (): void => {
    // Get the table content
    const printContent = document.querySelector(".print-table") as HTMLElement;
    const newWindow = window.open('', '_blank'); // Open a new window for the print dialog

    // Write the content of the table to the new window
    if (printContent && newWindow) {
      newWindow.document.write('<html><head><title>Print</title><style>body{font-family: Arial, sans-serif;}table{width: 100%; border-collapse: collapse;}td, th{border: 1px solid #ddd; padding: 8px; text-align: left;}</style></head><body>');
      newWindow.document.write(printContent.innerHTML); // Add the table content to the new window
      newWindow.document.write('</body></html>');
      newWindow.document.close(); // Close the document
      newWindow.print(); // Trigger the print dialog
    }
  };
  return (
    <div className="print-table mx-15">
      <div className="flex flex-row justify-between">
        <p className="text-2xl">My Meal Plan</p>
        <data className="rounded-4xl bg-[#F5EFE9] text-[#6b562b] py-2 px-4">{dataOfThePlanner[0]} - {dataOfThePlanner[6]}</data>
      </div>

      <div className="max-w-[80vw] mx-auto overflow-x-auto">
        <table className="mx-auto my-5 max-w-1">
          <thead>
            <tr className="bg-[#F3F8F3]">
              <th className="text-left rounded-tl-2xl"> </th>
              {daysOfTheWeek.map((day, index) => (
                <th
                  key={index}
                  className="p-4 font-light text-center text-[#273D2C] hover:bg-[#e0f2e0] hover:cursor-pointer transition-colors"
                  onClick={() => handleDayClick(index)}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["breakfast", "lunch", "dinner"].map((mealType, rowIndex) => (
              <tr key={rowIndex} className="bg-white">
                <td className="bg-[#F9F8F6] border-b-1 p-4 font-medium">
                  {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                </td>
                {weeklyMealPlan.map((dayPlan, colIndex) => (
                  <td
                    key={colIndex}
                    className="relative border-b-1 p-2 text-center hover:bg-[#f7f7f7] hover:cursor-pointer transition-colors"
                    onClick={() => handleMealClick(colIndex, mealType as "breakfast" | "lunch" | "dinner")}
                  >
                    <motion.div
                      className="group"
                      key={dayPlan[mealType as keyof typeof dayPlan].name} // Triggers animation when the meal changes
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.8 }}
                    >
                      <div className="absolute bottom-0 right-2 z-5 text-[0.7rem] p-1 rounded-b-lg hover:underline opacity-0 group-hover:opacity-100 duration-75">
                        <Link target="_blank" href={`https://www.youtube.com/results?search_query=How+to+make+${dayPlan[mealType as keyof typeof dayPlan].name}`}>How to?</Link>
                      </div>
                      <Meal meal={dayPlan[mealType as keyof typeof dayPlan]} />
                    </motion.div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Buttons for Download and Print */}
      <div className="flex justify-center mt-4 gap-4">

        <button
          onClick={handlePrint}
          className=" py-2 px-4 rounded-full border-1 border-[#cfcfcf] hover:bg-[#eaeaea] text-[#363636] cursor-pointer transition"
        >
          Print Plan
        </button>
      </div>
    </div>
  );
};

export default Table;

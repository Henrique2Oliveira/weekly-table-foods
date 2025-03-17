"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Meal from "@/components/mealTemplate/Meal";

const daysOfTheWeek: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
type FoodType = 'veg' | 'fish' | 'meat' | 'dessert';
type CuisineOrigin = 'korean' | 'japanese' | 'indian' | 'italian' | 'mexican' | 'chinese' | 'thai' | 'mediterranean' | 'american' | 'other';

interface FoodCardProps {
  name: string;
  type: FoodType;
  breakfast: boolean;
  origin?: CuisineOrigin;
  description: string;
  ingredients: string[];
  preparation: string;
  price: number;
  calories: number;
}

const getRandomMeal = async (category: "breakfast" | "lunch" | "dinner"): Promise<FoodCardProps | null> => {
  try {
    const response = await fetch(`/api/food?type=${category}`);
    if (!response.ok) {
      throw new Error("Failed to fetch meal");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching meal:", error);
    return null;
  }
};

const Table = () => {
  const [weeklyMealPlan, setWeeklyMealPlan] = useState<{
    breakfast: FoodCardProps | null;
    lunch: FoodCardProps | null;
    dinner: FoodCardProps | null;
  }[]>(daysOfTheWeek.map(() => ({
    breakfast: null,
    lunch: null,
    dinner: null,
  })));

  const [loadingMeals, setLoadingMeals] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const fetchMeals = async () => {
      const newPlan = await Promise.all(
        daysOfTheWeek.map(async () => ({
          breakfast: await getRandomMeal("breakfast"),
          lunch: await getRandomMeal("lunch"),
          dinner: await getRandomMeal("dinner"),
        }))
      );
      setWeeklyMealPlan(newPlan);
    };

    fetchMeals();
  }, []);

  const handleMealClick = async (dayIndex: number, mealType: "breakfast" | "lunch" | "dinner") => {
    const key = `${dayIndex}-${mealType}`;
    if (loadingMeals[key]) return; // Prevent further clicks if it's loading

    // Set loading state
    setLoadingMeals((prevState) => ({ ...prevState, [key]: true }));

    const newMeal = await getRandomMeal(mealType);

    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex ? { ...dayPlan, [mealType]: newMeal } : dayPlan
      )
    );

    // Reset loading state after meal is fetched
    setLoadingMeals((prevState) => ({ ...prevState, [key]: false }));
  };

  const handlePrint = (): void => {
    const printContent = document.querySelector(".print-table") as HTMLElement;
    const newWindow = window.open('', '_blank');
    if (printContent && newWindow) {
      newWindow.document.write('<html><head><title>Print</title><style>body{font-family: Arial, sans-serif;}table{width: 100%; border-collapse: collapse;}td, th{border: 1px solid #ddd; padding: 8px; text-align: left;}</style></head><body>');
      newWindow.document.write(printContent.innerHTML);
      newWindow.document.write('</body></html>');
      newWindow.document.close();
      newWindow.print();
    }
  };

  return (
    <div className="print-table">
      <div className="max-w-[80vw] mx-auto overflow-x-auto">
        <table className="mx-auto my-5 max-w-1">
          <thead>
            <tr className="bg-[#F3F8F3]">
              <th className="text-left rounded-tl-2xl"> </th>
              {daysOfTheWeek.map((day, index) => (
                <th
                  key={index}
                  className="p-4 font-light text-center text-[#273D2C] hover:bg-[#e0f2e0] focus:bg-[#5a855a] hover:cursor-pointer transition-colors"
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
                {weeklyMealPlan.map((dayPlan, colIndex) => {
                  const meal = dayPlan[mealType as keyof typeof dayPlan];
                  const isLoading = loadingMeals[`${colIndex}-${mealType}`];

                  return (
                    <td
                      key={colIndex}
                      className="relative border-b-1 p-2 text-center hover:bg-[#f7f7f7] hover:cursor-pointer transition-colors"
                      onClick={() => handleMealClick(colIndex, mealType as "breakfast" | "lunch" | "dinner")}
                    >
                      <motion.div
                        className="group"
                        key={meal?.name || `${mealType}-${colIndex}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.8 }}
                      >
                        {isLoading ? (
                          <div className="text-center">Loading...</div> // You can replace this with a spinner
                        ) : (
                          <Meal meal={meal || { name: "Loading...", type: "veg" }} />
                        )}
                      </motion.div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-center mt-4 gap-4">
        <button
          onClick={handlePrint}
          className="py-2 px-4 rounded-full border-1 border-[#cfcfcf] hover:bg-[#eaeaea] text-[#363636] cursor-pointer transition"
        >
          Print Plan
        </button>
      </div>
    </div>
  );
};

export default Table;

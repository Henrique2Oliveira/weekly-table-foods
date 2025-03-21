"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Meal from "@/components/mealTemplate/Meal";
import { toast } from "sonner";
import Link from "next/link";
// import { Checkbox } from "@/components/ui/checkbox"
import { FoodCardProps } from '@/utils/types';
import { track } from '@vercel/analytics';

const daysOfTheWeek: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const getMultipleMeals = async (category: "breakfast" | "lunch" | "dinner", size: number): Promise<FoodCardProps[]> => {
  try {
    const response = await fetch(`/api/food?type=${category}&size=${size}`);
    if (!response.ok) {
      throw new Error("Failed to fetch meals");
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${category} meals:`, error);
    return Array(size).fill(null);
  }
};

const Table = () => {
  const [weeklyMealPlan, setWeeklyMealPlan] = useState<
    { breakfast: FoodCardProps | null; lunch: FoodCardProps | null; dinner: FoodCardProps | null }[]
  >(
    daysOfTheWeek.map(() => ({
      breakfast: null,
      lunch: null,
      dinner: null,
    }))
  );

  const [loadingMeals, setLoadingMeals] = useState<{ [key: string]: boolean }>({});
  const [isFetching, setIsFetching] = useState(false);

  const fetchMeals = async () => {
    setIsFetching(true);
    track('Click on new plan fetchMeals Button');
    const [breakfasts, others] = await Promise.all([
      getMultipleMeals("breakfast", 7),
      getMultipleMeals("lunch", 14),
    ]);

    setWeeklyMealPlan(
      daysOfTheWeek.map((_, index) => ({
        breakfast: breakfasts[index] || null,
        lunch: others[index] || null,
        dinner: others[index + 7] || null,
      }))
    );
    setIsFetching(false);
  };

  const handleMealClick = async (dayIndex: number, mealType: "breakfast" | "lunch" | "dinner") => {
    const key = `${dayIndex}-${mealType}`;
    track('Click on Single Meal Button', { key: key });
    if (loadingMeals[key]) return;

    setLoadingMeals((prevState) => ({ ...prevState, [key]: true }));

    const newMeal = await getMultipleMeals(mealType, 1);

    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex ? { ...dayPlan, [mealType]: newMeal[0] || null } : dayPlan
      )
    );

    setLoadingMeals((prevState) => ({ ...prevState, [key]: false }));
  };

  /** ✅ Handle changing all meals in a row */
  const handleRowUpdate = async (mealType: "breakfast" | "lunch" | "dinner") => {
    track('Click on Row Meals Button', { mealType: mealType });
    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan) => ({
        ...dayPlan,
        [mealType]: null,
      }))
    );

    // Fetch 1 unique random meal for the entire row
    const [newMeal] = await getMultipleMeals(mealType, 1);

    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan) => ({
        ...dayPlan,
        [mealType]: newMeal || null,
      }))
    );

  };

  const handleColumnUpdate = async (dayIndex: number) => {
    track('Click on Column Meals Button', { dayIndex: dayIndex });
    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex
          ? { breakfast: null, lunch: null, dinner: null }
          : dayPlan
      )
    );

    const [newBreakfast] = await getMultipleMeals("breakfast", 1);
    const [newLunch] = await getMultipleMeals("lunch", 1);
    const [newDinner] = await getMultipleMeals("dinner", 1);

    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex
          ? { breakfast: newBreakfast || null, lunch: newLunch || null, dinner: newDinner || null }
          : dayPlan
      )
    );

  };

  const handleSavePlan = () => {
    track('Click on Save Plan Button');
    localStorage.setItem("mealPlan", JSON.stringify(weeklyMealPlan));
    toast("Your meal plan has been successfully saved!", {
      description: "You can now access it anytime, even after reloading the page.",
    });
  };

  const loadSavedPlan = () => {
    const savedPlan = localStorage.getItem("mealPlan");
    if (savedPlan) {
      setWeeklyMealPlan(JSON.parse(savedPlan));
    } else {
      fetchMeals();
    }
  };

  //Criar lista de ingredientes única para evitar duplicação
  // const getGroceryList = (): { [key: string]: number } => {
  //   const ingredientCount: { [key: string]: number } = {};

  //   weeklyMealPlan.forEach((dayPlan) => {
  //     ["breakfast", "lunch", "dinner"].forEach((mealType) => {
  //       const meal = dayPlan[mealType as keyof typeof dayPlan];
  //       meal?.ingredients?.forEach((ingredient) => {
  //         ingredientCount[ingredient] = (ingredientCount[ingredient] || 0) + 1;
  //       });
  //     });
  //   });

  //   return ingredientCount;
  // };

  // Calculate the total budget (sum of all meal prices)
  // const totalBudget = weeklyMealPlan.reduce((total, dayPlan) => {
  //   const breakfastPrice = dayPlan.breakfast?.price || 0;
  //   const lunchPrice = dayPlan.lunch?.price || 0;
  //   const dinnerPrice = dayPlan.dinner?.price || 0;
  //   return total + breakfastPrice + lunchPrice + dinnerPrice;
  // }, 0);


  useEffect(() => {
    loadSavedPlan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="max-w-[100vw] lg:max-w-[80vw] mx-auto overflow-x-auto">
        <table className="mx-auto my-5 max-w-1 p-145">
          <thead>
            <tr className="bg-[#F3F8F3]">
              <th className="text-left rounded-tl-2xl"> </th>
              {daysOfTheWeek.map((day, index) => (
                <th
                  key={index}
                  className="p-4 font-light text-center text-[#273D2C] hover:bg-[#e0f2e0] transition-colors cursor-pointer "
                  onClick={() => handleColumnUpdate(index)}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["breakfast", "lunch", "dinner"].map((mealType, rowIndex) => (
              <tr key={rowIndex} className="bg-white ">
                <td className="sm:bg-[#F9F8F6] bg-[#ffffff] border-b-1 p-0 sm:p-4 border-[#F5EFE9] font-medium text-center hover:cursor-pointer hover:bg-[#e9e9e9] sm:whitespace-nowrap sm:rotate-0 -rotate-90"
                  onClick={() => handleRowUpdate(mealType as "breakfast" | "lunch" | "dinner")}>

                  {mealType.charAt(0).toUpperCase() + mealType.slice(1)}

                </td>
                {weeklyMealPlan.map((dayPlan, colIndex) => {
                  const meal = dayPlan[mealType as keyof typeof dayPlan];
                  const isLoading = loadingMeals[`${colIndex}-${mealType}`];

                  return (
                    <td
                      key={colIndex}
                      className="relative border-b-1 p-1 sm:p-1.5 text-center border-[#F5EFE9] bg-[#FEFDFC] hover:bg-[#f6f5f4] cursor-pointer transition-colors"
                    >
                      <motion.div
                        className="group"
                        key={`${mealType}-${colIndex}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        // transition={{ duration: 0.3, delay: colIndex * 0.15 }} // ← Stagger Effect
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.8 }}
                      >
                        {isLoading || isFetching ? (
                          <div className="
                            flex text-center justify-center items-center font-normal text-[1.1rem] w-33 h-39 sm:h-31 sm:w-40 duration-400 ">
                            Loading...
                          </div>
                        ) : (
                          <div onClick={() => handleMealClick(colIndex, mealType as "breakfast" | "lunch" | "dinner")}>
                            <Meal meal={meal as FoodCardProps || { name: "Loading...", type: "veg", description: "Fresh ingredients are being prepared..." }
                            } />

                          </div>
                        )}

                        <div className="absolute bottom-1.5 right-4 sm:bottom-0 sm:right-2 z-5 text-[0.8rem] sm:text-[0.7rem] sm:p-1 rounded-b-lg hover:underline opacity-100 sm:opacity-0 group-hover:opacity-100 duration-75">
                          {(meal?.name && !isLoading && !isFetching) &&
                            <Link className="text-gray-500 sm:text-[0.65rem] text-[0.6rem]" target="_blank" href={`https://www.youtube.com/results?search_query=How+to+make+${meal.name}`}
                              onClick={() => track("Click on How to Make Button")}>
                              How to make?
                            </Link>}
                        </div>
                      </motion.div>
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Total Calories Row */}
            <tr className="font-medium">
              <td className="sm:bg-[#F9F8F6] bg-[#ffffff] p-0 sm:p-4 text-center">Total Calories</td>
              {weeklyMealPlan.map((dayPlan, colIndex) => {
                const totalCalories =
                  (dayPlan.breakfast?.calories || 0) +
                  (dayPlan.lunch?.calories || 0) +
                  (dayPlan.dinner?.calories || 0);

                return (
                  <td key={colIndex} className="p-4 text-center text-[#8a8a8a] bg-[#FEFDFC]">
                    {!isFetching && totalCalories > 0 ? `${totalCalories} / ${totalCalories + 110} kcal` : "Loading..."}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex justify-center mt-5 gap-4">
        <motion.button
          onClick={fetchMeals}
          disabled={isFetching}
          className={`py-2 px-4 rounded-full text-matcha-700 cursor-pointer transition ${isFetching ? "bg-gray-300 cursor-not-allowed" : "bg-matcha-200 hover:bg-matcha-300"
            }`}
          whileTap={{ scale: isFetching ? 1 : 0.9 }}
        >
          {isFetching ? "Loading..." : "New Plan"}
        </motion.button>

        <motion.button
          onClick={handleSavePlan}
          className="py-2 px-4 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-700 cursor-pointer transition"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Save Plan
        </motion.button>
      </div>

      {/* Budget Display */}
      {/* <div className="flex justify-center mt-5">
        <div className="text-lg ">
          <p>Total Budget: ${totalBudget.toFixed(2)}</p>
        </div>
      </div>
        */}

      {/* Grocery List */}
      {/* <div className="mt-8 m-5">
        <h2 className="text-lg font-semibold mb-2">🛒 Grocery List:</h2>
        <ul className="grid gap-1 grid-cols-2 sm:grid-cols-5">
          {Object.entries(getGroceryList())
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([ingredient, count], index) => (
              <li key={index} className="text-gray-700">
                <Checkbox  /> {count}x {ingredient}
              </li>
            ))}
        </ul>
      </div> */}

    </div >
  );
};

export default Table;

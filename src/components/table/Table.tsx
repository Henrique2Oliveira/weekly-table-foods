"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Meal from "@/components/mealTemplate/Meal";
import { toast } from "sonner";
import Link from "next/link";
// import { Checkbox } from "@/components/ui/checkbox"
import { FoodCardProps } from '@/lib/utils/types';
import { track } from '@vercel/analytics';
import { Slider } from "../ui/slider";
import { Flame, Youtube } from "lucide-react";
import Sidebar from "../grocerySideBar/GrocerySideBar";

const daysOfTheWeek: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

interface GroceryItem {
  name: string;
  quantity: number;
  unit: string;
}

const getMultipleMeals = async (category: "breakfast" | "lunch" | "dinner", size: number, calories: number): Promise<FoodCardProps[]> => {
  try {
    const response = await fetch(`/api/food?type=${category || "lunch"}&size=${size}&calories=${calories || 2000}`);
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

  const [sliderValue, setSliderValue] = useState(2000); // Initial value
  const [loadingMeals, setLoadingMeals] = useState<{ [key: string]: boolean }>({});
  const [isFetching, setIsFetching] = useState(false);
  const [groceryItems, setGroceryItems] = useState<GroceryItem[]>([]);

  const [weeklyMealPlan, setWeeklyMealPlan] = useState<
    { breakfast: FoodCardProps | null; lunch: FoodCardProps | null; dinner: FoodCardProps | null }[]
  >(
    daysOfTheWeek.map(() => ({
      breakfast: null,
      lunch: null,
      dinner: null,
    }))
  );

  const fetchMeals = async () => {
    setIsFetching(true);
    track('Click on new plan fetchMeals Button');
    const [breakfasts, others] = await Promise.all([
      getMultipleMeals("breakfast", 7, sliderValue),
      getMultipleMeals("lunch", 14, sliderValue),
    ]);

    setWeeklyMealPlan(
      daysOfTheWeek.map((_, index) => ({
        breakfast: breakfasts[index] || null,
        lunch: others[index] || null,
        dinner: others[index + 7] || null, //get the next 7 meals of the array
      }))
    );
    setIsFetching(false);
    updateGroceryList(); // Update the grocery list when a meal is selected
  };

  const updateGroceryList = () => {
    const ingredientCount: { [key: string]: { quantity: number; unit: string } } = {};

    weeklyMealPlan.forEach((dayPlan) => {
      ["breakfast", "lunch", "dinner"].forEach((mealType) => {
        const meal = dayPlan[mealType as keyof typeof dayPlan];

        meal?.ingredients?.forEach((ingredient) => {
          const { name, quantity, unit } = ingredient;
          if (ingredientCount[name]) {
            ingredientCount[name].quantity += quantity;
          } else {
            ingredientCount[name] = { quantity, unit };
          }
        });
      });
    });

    const groceryList = Object.entries(ingredientCount).map(([name, { quantity, unit }]) => ({
      name,
      quantity,
      unit,
    })).sort((a, b) => a.name.localeCompare(b.name));

    setGroceryItems(groceryList);

    // ✅ Save to localStorage
    // localStorage.setItem("groceryList", JSON.stringify(groceryList));
  };


  const handleMealClick = async (dayIndex: number, mealType: "breakfast" | "lunch" | "dinner") => {
    const key = `${dayIndex}-${mealType}`;
    track('Click on Single Meal Button', { key: key });
    if (loadingMeals[key]) return;

    setLoadingMeals((prevState) => ({ ...prevState, [key]: true }));

    const newMeal = await getMultipleMeals(mealType, 1, sliderValue);

    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex ? { ...dayPlan, [mealType]: newMeal[0] || null } : dayPlan
      )
    );

    setLoadingMeals((prevState) => ({ ...prevState, [key]: false }));
    updateGroceryList(); // Update the grocery list when a meal is selected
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
    const [newMeal] = await getMultipleMeals(mealType, 1, sliderValue);

    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan) => ({
        ...dayPlan,
        [mealType]: newMeal || null,
      }))
    );
    updateGroceryList(); // Update the grocery list when a meal is selected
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

    const [newBreakfast] = await getMultipleMeals("breakfast", 1, sliderValue);
    const [newLunch] = await getMultipleMeals("lunch", 1, sliderValue);
    const [newDinner] = await getMultipleMeals("dinner", 1, sliderValue);

    setWeeklyMealPlan((prevPlan) =>
      prevPlan.map((dayPlan, index) =>
        index === dayIndex
          ? { breakfast: newBreakfast || null, lunch: newLunch || null, dinner: newDinner || null }
          : dayPlan
      )
    );
    updateGroceryList(); // Update the grocery list when a meal is selected
  };

  const handleSavePlan = () => {
    track('Click on Save Plan Button');
    // ✅ Save to localStorage
    localStorage.setItem("mealPlan", JSON.stringify(weeklyMealPlan));
    localStorage.setItem("groceryList", JSON.stringify(groceryItems));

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
    updateGroceryList();
  };


  // Calculate the total budget (sum of all meal prices)
  // const totalBudget = weeklyMealPlan.reduce((total, dayPlan) => {
  //   const breakfastPrice = dayPlan.breakfast?.price || 0;
  //   const lunchPrice = dayPlan.lunch?.price || 0;
  //   const dinnerPrice = dayPlan.dinner?.price || 0;
  //   return total + breakfastPrice + lunchPrice + dinnerPrice;
  // }, 0);


  useEffect(() => {
    loadSavedPlan();

    // ✅ Load grocery list from localStorage
    const savedGroceryList = localStorage.getItem("groceryList");
    console.log(savedGroceryList);

    if (savedGroceryList) {
      setGroceryItems(JSON.parse(savedGroceryList));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  return (
    <div>
      <div className="max-w-[90vw] mx-auto overflow-x-auto">
        <table className="mx-auto my-5 max-w-1 p-145">
          <thead>
            <tr className="bg-[#F3F8F3] dark:bg-[#212121]">
              <th className="text-left rounded-tl-3xl"> </th>
              {daysOfTheWeek.map((day, index) => (
                <th
                  key={index}
                  className="p-4 font-light text-center text-[#273D2C]  hover:bg-[#e0f2e0] dark:text-[#ededed] dark:hover:bg-[#282828] transition-colors cursor-pointer last:rounded-tr-3xl "
                  onClick={() => handleColumnUpdate(index)}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["breakfast", "lunch", "dinner"].map((mealType, rowIndex) => (
              <tr key={rowIndex} className="bg-white dark:sm:bg-[#333333] dark:bg-[#363636] ">
                <td className="sm:bg-[#F9F8F6] dark:sm:bg-[#252525] bg-[#ffffff] dark:bg-[#363636] border-b-1 p-0 sm:p-4 border-[#F5EFE9] dark:border-[#313131] font-medium text-center hover:cursor-pointer hover:bg-[#e9e9e9] dark:hover:bg-[#2d2e2d]  sm:whitespace-nowrap sm:rotate-0 -rotate-90"
                  onClick={() => handleRowUpdate(mealType as "breakfast" | "lunch" | "dinner")}>

                  {mealType.charAt(0).toUpperCase() + mealType.slice(1)}

                </td>
                {weeklyMealPlan.map((dayPlan, colIndex) => {
                  const meal = dayPlan[mealType as keyof typeof dayPlan];
                  const isLoading = loadingMeals[`${colIndex}-${mealType}`];

                  return (
                    <td
                      key={colIndex}
                      className="relative border-b-1 p-1 sm:p-1.5 text-center border-[#F5EFE9] dark:border-[#313131] bg-[#FEFDFC] hover:bg-[#f6f5f4] dark:bg-[#313131] cursor-pointer transition-colors"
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

                        <div className="sm:absolute sm:bottom-0 sm:right-2 z-15 text-[0.8rem] sm:text-[0.7rem] sm:p-1 opacity-100 sm:opacity-0 group-hover:opacity-100 duration-75 ">
                          {(meal?.name && !isLoading && !isFetching) &&
                            <Link className="group p-1.5  text-gray-500 dark:text-gray-300  sm:text-sakura-600 sm:text-[0.65rem] text-[0.6rem]" target="_blank" href={`https://www.youtube.com/results?search_query=How+to+make+${meal.name}`}
                              onClick={() => track("Click on How to Make Button")}>
                              <Youtube className="inline group-hover:text-sakura-600" size={22} /><span className="sm:sr-only"> How to make</span>?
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
              <td className="sm:bg-[#F9F8F6] h-25 bg-white dark:bg-[#363636] dark:sm:bg-[#252525] p-0 sm:p-4 text-center rounded-bl-3xl">Total Calories</td>
              {weeklyMealPlan.map((dayPlan, colIndex) => {
                const totalCalories =
                  (dayPlan.breakfast?.calories || 0) +
                  (dayPlan.lunch?.calories || 0) +
                  (dayPlan.dinner?.calories || 0);

                return (
                  <td key={colIndex} className="p-4 text-center text-[#8a8a8a] dark:text-white bg-[#FEFDFC] dark:bg-[#2e2e2e] last:rounded-br-3xl">
                    {!isFetching && totalCalories > 0 ? `${totalCalories} cal` : "Loading..."}
                    <br />
                    <p className="text-[0.7rem]">{sliderValue - totalCalories > 0 ? "+" + (sliderValue - totalCalories) + " cal for snacks" : ""}</p>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex sm:flex-row flex-col items-center justify-center mt-5 gap-4">

        <div className="inline-block">
          <motion.button
            onClick={fetchMeals}
            disabled={isFetching}
            whileHover={{ scale: 1.1 }}
            className={`py-2 px-4 mx-2 rounded-full text-white cursor-pointer transition ${isFetching ? "bg-green-500 cursor-not-allowed" : "bg-green-500 hover:bg-green-400"
              }`}
            translate="yes"
            whileTap={{ scale: isFetching ? 1 : 0.9 }}
          >
            {isFetching ? "Loading..." : "New Plan"}
          </motion.button>

          <motion.button
            onClick={handleSavePlan}
            className="py-2 px-4 mx-2 rounded-full bg-sakura-500 hover:bg-sakura-400 text-white cursor-pointer transition"
            translate="yes"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Save Plan
          </motion.button>
        </div>

        <div>

          <div className="flex flex-row items-center" >
            <Flame color="#f2cf68" fill="#f2cf68" size={19} />
            <Slider
              className="w-50 mx-4"
              aria-label="Calories Slider Range"
              defaultValue={[2000]}
              max={2900}
              min={1000}
              step={20}
              onValueChange={(value) => setSliderValue(value[0])} // Extracts the first value
            />
            <Flame color="#f2cf68" fill="#f2cf68" size={40} />

          </div>
          <p className="text-center pr-5 text-gray-600 dark:text-gray-400" translate="yes">
            Daily Calorie Goal: <span className="text-black dark:text-white">{sliderValue}</span>
          </p>

        </div>

        <Sidebar groceryList={groceryItems} />
      </div>


      {/* Budget Display */}
      {/* <div className="flex justify-center mt-5">
        <div className="text-lg ">
          <p>Total Budget: ${totalBudget.toFixed(2)}</p>
        </div>
      </div>
        */}


    </div >
  );
};

export default Table;

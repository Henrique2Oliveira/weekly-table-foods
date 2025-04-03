"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Meal from "@/components/mealTemplate/Meal";
import { toast } from "sonner";
import { FoodCardProps } from '@/lib/utils/types';
import { track } from '@vercel/analytics';
import { Slider } from "../ui/slider";
import { Cherry, Clock, Fish, Flame, Leaf, RefreshCw, ThumbsDown, ThumbsUp, Utensils, X, Youtube } from "lucide-react";
import Sidebar from "../grocerySideBar/GrocerySideBar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"

const daysOfTheWeek: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

interface GroceryItem {
  name: string;
  quantity: number;
  unit: string;
  section: string;
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'veg':
      return <Leaf className="h-5 w-5 max-[330px]:w-3 max-[330px]:h-3  text-matcha-500" />;
    case 'fish':
      return <Fish className="h-5 w-5 max-[330px]:w-3 max-[330px]:h-3  text-blue-500" />;
    case 'meat':
      return <Utensils className="h-5 w-5 max-[330px]:w-3 max-[330px]:h-3 text-amber-500" />;
    case 'dessert':
      return <Cherry className="h-5 w-5 max-[330px]:w-3 max-[330px]:h-3 text-sakura-500" />;
  }
};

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

  const [sliderValue, setSliderValue] = useState(1400); // Initial value
  const [loadingMeals, setLoadingMeals] = useState<{ [key: string]: boolean }>({});
  const [isFetching, setIsFetching] = useState(false);
  const [groceryItems, setGroceryItems] = useState<GroceryItem[]>([]);

  //Dialog States
  const [open, setOpen] = useState(false)

  const [selectedMeal, setSelectedMeal] = useState<FoodCardProps | null>(null);
  const [colIndex, setColIndex] = useState<number>(0);
  const [mealType, setMealType] = useState<"breakfast" | "lunch" | "dinner" | "others" | null>(null);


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
    const ingredientCount: { [key: string]: { quantity: number; unit: string; section: string } } = {};

    weeklyMealPlan.forEach((dayPlan) => {
      ["breakfast", "lunch", "dinner"].forEach((mealType) => {
        const meal = dayPlan[mealType as keyof typeof dayPlan];

        meal?.ingredients?.forEach((ingredient) => {
          const { name, quantity, unit, section } = ingredient;  // Make sure 'section' exists in the ingredient
          if (ingredientCount[name]) {
            ingredientCount[name].quantity += quantity;
          } else {
            ingredientCount[name] = { quantity, unit, section: section || 'Uncategorized' }; // Set a default section if none exists
          }
        });
      });
    });

    const groceryList = Object.entries(ingredientCount).map(([name, { quantity, unit, section }]) => ({
      name,
      quantity,
      unit,
      section,
    })).sort((a, b) => a.name.localeCompare(b.name));

    setGroceryItems(groceryList);
  }



  const handleMealClick = async (dayIndex: number, mealType: "breakfast" | "lunch" | "dinner") => {
    setOpen(false);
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

  const handleYoutubeClick = (name: string) => {
    const searchQuery = encodeURIComponent(`How to make ${name} ?`);
    window.open(`https://www.youtube.com/results?search_query=${searchQuery}`, '_blank');
  };

  useEffect(() => {
    loadSavedPlan();

    // ✅ Load grocery list from localStorage
    const savedGroceryList = localStorage.getItem("groceryList");

    if (savedGroceryList) {
      setGroceryItems(JSON.parse(savedGroceryList));
    }
    updateGroceryList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[550px] max-w-[96vw] max-h-[520px] sm:max-h-[800px] p-0 overflow-hidden bg-[#2e2e2e] dark:bg-[#2d2c2c] border-0" aria-describedby="New Pop-up Meal Card with details">
          {/* This is only asthetic no functional */}
          <span className="absolute inline-block z-50 top-3 left-3">
            <Button className="bg-matcha-400 w-6 h-6 ml-1 mr-2  focus:scale-115 active:scale-100 transition-transform duration-100 hover:cursor-pointer">
              <ThumbsUp size={12} className="text-green-100" />
            </Button>
            <Button onClick={() => handleMealClick(colIndex, mealType as "breakfast" | "lunch" | "dinner")} className="bg-sakura-400 w-6 h-6  focus:scale-115 active:scale-100 transition-transform duration-100 hover:cursor-pointer">
              <ThumbsDown size={12} className="text-sakura-100" />
            </Button>
          </span>
          
          <DialogClose className="absolute right-3 top-3 z-50 rounded-full bg-white/90 dark:bg-black/90 p-1.5 shadow-sm hover:cursor-pointer">
            <X className="h-4 w-4" />
          </DialogClose>
          {selectedMeal ? (
            <>
              <DialogHeader className="relative">
                <div className="relative w-full h-[150px] sm:h-[260px]">
                  <Image
                    src={selectedMeal?.imgURL || "https://images.unsplash.com/photo-1634141613544-001d33883517?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                    alt={"Picture of " + selectedMeal?.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 75vw, 50vw"
                    className="object-cover opacity-40 dark:opacity-40"
                  />
                </div>


                <DialogTitle>
                  <div className="absolute inset-0 flex flex-col justify-end items-center p-2 mb-1">
                    <div className="flex items-center gap-2 mb-2 ml-2 max-[330px]:mb-0">
                      <span className="text-white/90 text-[0.8rem] sm:text-[1rem] max-[330]:text-[0.5rem] px-2 py-0.5 bg-black/20 rounded-full flex items-center gap-1">{getTypeIcon(selectedMeal.type)}{selectedMeal.type}</span>
                      {selectedMeal.origin != "other" && <span className="text-white/90 text-[0.8rem] sm:text-[1rem] max-[330]:text-[0.5rem] px-2 py-1.5 bg-black/20 rounded-full first-letter:capitalize">{selectedMeal.origin}</span>}

                    </div>
                    <p className="text-[1.3rem] sm:text-[1.8rem] max-[330px]:text-[0.8rem] p-3 font-medium text-white ">
                      {selectedMeal.name}

                    </p>
                    <div>
                      <div className="mb-2 sm:mb-6">
                        <div className=" flex row flex-wrap justify-start sm:justify-around sm:gap-2 sm:grid sm:grid-cols-5 gap-2 text-center  ">
                          <div className="bg-black/30 rounded-2xl  items-start sm:p-2 p-1 ">
                            <div className="p-0 sm:px-3 mb-1">
                              <div className="sm:text-xl text-[0.7rem] font-medium text-amber-500 sm:block inline">{selectedMeal.calories}</div>
                              <div className="sm:text-xs text-[0.6rem]  text-white dark:text-white sm:block inline"> cal</div>
                            </div>
                          </div>
                          <div className="bg-black/40 rounded-2xl sm:p-2 p-1">
                            <div className="p-0 sm:px-3">
                              <div className="sm:text-xl text-[0.7rem] font-medium text-blue-500 sm:block inline">{selectedMeal.macros?.protein || 0}g</div>
                              <div className="sm:text-xs text-[0.6rem] text-white dark:text-white sm:block inline"> protein</div>
                            </div>
                          </div>
                          <div className=" bg-black/40 rounded-2xl  sm:p-2 p-1">
                            <div className="p-0 sm:px-3 ">
                              <div className="sm:text-xl text-[0.7rem] font-medium text-amber-500 sm:block inline">{selectedMeal.macros?.carbs || 0}g</div>
                              <div className="sm:text-xs text-[0.6rem] text-white dark:text-white sm:block inline"> carbs</div>
                            </div>
                          </div>
                          <div className="bg-black/40 rounded-2xl sm:p-2 p-1">
                            <div className="p-0 sm:px-3">
                              <div className="sm:text-xl text-[0.7rem] font-medium text-red-500 sm:block inline">{selectedMeal.macros?.fat || 0}g</div>
                              <div className="sm:text-xs text-[0.6rem] text-white dark:text-white sm:block inline"> fat</div>
                            </div>
                          </div>
                          <div className="bg-black/40 rounded-2xl  sm:p-2 p-1">
                            <div className="p-0 sm:px-3">
                              <div className="sm:text-xl text-[0.7rem] font-medium text-[#13b359] sm:block inline">{selectedMeal.macros?.fiber || 0}g</div>
                              <div className="sm:text-xs text-[0.6rem] text-white dark:text-white sm:block inline"> fiber</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </DialogTitle>
              </DialogHeader>
              <div className="px-6 pb-4">
                <p className="text-white sm:mb-5 mb-1 md:text-[1.12rem] text-[0.8rem] max-[280px]:text-[0.6rem] ">{selectedMeal.description}</p>


                <div className="mt-4">
                  <div className="mb-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 text-white dark:text-white" />
                      <span className="text-[0.7rem] sm:text-sm">Estimated time: 25-30 minutes</span>
                    </div>
                  </div>
                  <h3 className="text-[0.8rem] sm:text-1xl sm:text-2xl text-white">Ingredients:</h3>
                  <ul className="text-[0.6rem] sm:text-[0.8rem] m-3 grid grid-cols-2 text-white">
                    {selectedMeal.ingredients?.map((ingredient, index) => (
                      <li key={index}>
                        {ingredient.name}: <span className="text-[#bdbdbd]">{ingredient.quantity} {ingredient.unit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <DialogFooter>
                  {selectedMeal &&
                    <div className="flex flex-col sm:flex-row gap-2 justify-center my-1 ">
                      <Button
                        className="bg-sakura-50 hover:bg-sakura-200  dark:bg-sakura-50 dark:hover:bg-sakura-200 hover:cursor-pointer text-black"
                        onClick={() => handleYoutubeClick(selectedMeal.name)}
                      >
                        <Youtube className="inline text-sakura-600" size={22} /> How to make?
                      </Button>
                      <Button
                        className="bg-green-600 text-white dark:hover:bg-green-700 hover:cursor-pointer"
                        onClick={() => handleMealClick(colIndex, mealType as "breakfast" | "lunch" | "dinner")}>
                        New Meal  <RefreshCw />
                      </Button>
                    </div>}
                </DialogFooter>
              </div>
            </>
          ) : (
            <p>Loading...</p>
          )}
        </DialogContent>


        <div className="max-w-[100vw] mx-auto overflow-x-auto">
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

            <p className="text-center pr-5 text-gray-600 dark:text-gray-400" translate="yes">
              Daily Calorie Goal: <span className="text-black dark:text-white">{sliderValue}</span>
            </p>
            <div className="flex flex-row items-center" >
              <Flame color="#f2cf68" fill="#f2cf68" size={19} />
              <Slider
                className="w-50 mx-4"
                aria-label="Calories Slider Range"
                defaultValue={[1400]}
                max={2900}
                min={1000}
                step={20}
                onValueChange={(value) => setSliderValue(value[0])} // Extracts the first value
              />
              <Flame color="#f2cf68" fill="#f2cf68" size={40} />

            </div>
          </div>
          <Sidebar groceryList={groceryItems} />
        </div>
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
                  <td className=" sm:bg-[#F9F8F6] dark:sm:bg-[#252525] bg-[#ffffff] dark:bg-[#363636] border-b-1 p-0 sm:p-4 border-[#F5EFE9] dark:border-[#313131] font-medium text-center hover:cursor-pointer hover:bg-[#e9e9e9] dark:hover:bg-[#2d2e2d]  sm:whitespace-nowrap sm:rotate-0 -rotate-90"
                    onClick={() => handleRowUpdate(mealType as "breakfast" | "lunch" | "dinner")}>

                    {mealType.charAt(0).toUpperCase() + mealType.slice(1)} <RefreshCw size={14} className="inline" />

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
                        >
                          <>
                            {isLoading || isFetching || meal === null ? (
                              <div className="
                                flex text-center justify-center items-center font-normal text-[1.1rem] w-33 h-39 sm:h-31 sm:w-40 duration-400 ">
                                Loading...
                              </div>
                            ) : (
                              <DialogTrigger >
                                <div onClick={() => {
                                  setSelectedMeal(meal);
                                  setColIndex(colIndex); // Save the colIndex when meal is clicked
                                  setMealType(mealType as "breakfast" | "lunch" | "dinner"); // or dynamically set "lunch" or "dinner"
                                }}>
                                  <Meal meal={meal as FoodCardProps || { name: "Loading...", type: "veg", description: "Fresh ingredients are being prepared..." }} />
                                </div>
                              </DialogTrigger>
                            )}
                            <div className="absolute bottom-2 right-5 z-50 opacity-0 group-hover:opacity-100 duration-200">
                              {isLoading || !isFetching &&
                                <RefreshCw className="text-[#515151] dark:text-white" onClick={() => { handleMealClick(colIndex, mealType as "breakfast" | "lunch" | "dinner") }} />
                              }
                            </div>
                          </>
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
                    <td key={colIndex} className="p-4 text-center text-[#383838] dark:text-white bg-[#FEFDFC] dark:bg-[#2e2e2e] last:rounded-br-3xl">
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

        
      </Dialog >
    </div >
  );
};

export default Table;

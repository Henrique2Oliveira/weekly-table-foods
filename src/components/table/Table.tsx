import React from 'react';
import Meal from '@/components/mealTemplate/Meal';
import { foodData } from '@/db/db';

const daysOfTheWeek: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// Function to get a random meal from a specific category
const getRandomMeal = (category: keyof typeof foodData) => {
  const meals = foodData[category];
  return meals[Math.floor(Math.random() * meals.length)];
};

const Table = () => {
  // Generate a meal plan for the entire week
  const weeklyMealPlan = daysOfTheWeek.map(() => ({
    breakfast: getRandomMeal('breakfast'),
    lunch: getRandomMeal('lunch'),
    dinner: getRandomMeal('dinner'),
  }));

  return (
    <div className='mx-15'>
      <div className='flex flex-row justify-between'>
        <p className='text-2xl'>Meal Plan</p>
        <data className='rounded-4xl bg-[#F5EFE9] text-[#6b562b] py-2 px-4'>June 10 - June 16, 2024</data>
      </div>

      <div className='max-w-[80vw] mx-auto overflow-x-auto '>
        <table className="mx-auto my-5 max-w-1">
          <thead>
            <tr className="bg-[#F3F8F3]">
              <th className="text-left rounded-tl-2xl"> </th>
              {daysOfTheWeek.map((day, index) => (
                <th key={index} className="p-4 font-light text-center text-[#273D2C]">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {['breakfast', 'lunch', 'dinner'].map((mealType, rowIndex) => (
              <tr key={rowIndex} className="bg-white">
                <td className="bg-[#F9F8F6] border-b-1 p-4 font-medium">
                  {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                </td>
                {weeklyMealPlan.map((dayPlan, colIndex) => (
                  <td key={colIndex} className="border-b-1 p-2 text-center hover:bg-[#f7f7f7] hover:cursor-pointer">
                    <Meal meal={dayPlan[mealType as keyof typeof dayPlan]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
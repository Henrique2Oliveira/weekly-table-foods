import React from "react";
import { Carrot, Cherry, Fish, Utensils, Flame } from 'lucide-react';
import { FoodCardProps, FoodType } from '@/lib/utils/types';
// import { CuisineOrigin } from "@/lib/utils/types"; adicionar no futuro quando precisar dos icones dos paises e nomes (o mesmo do que o de cima)

const Meal = ({ meal }: { meal: FoodCardProps }) => {

  const getIcon = (type: FoodType) => {
    switch (type) {
      case 'veg':
        return <Carrot className="h-4 w-4" />;
      case 'fish':
        return <Fish className="h-4 w-4" />;
      case 'meat':
        return <Utensils className="h-4 w-4" />;
      case 'dessert':
        return <Cherry className="h-4 w-4" />;
      default:
        return null;
    }
  };

const getTypeColor = (type: FoodType) => {
  switch (type) {
    case 'veg':
      return 'bg-matcha-100 text-matcha-700 dark:bg-green-800 dark:text-green-300 mb-0.5';
    case 'fish':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-900  dark:text-blue-300 mb-0.5';
    case 'meat':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-800  dark:text-amber-200 mb-0.5';
    case 'dessert':
      return 'bg-sakura-100 text-sakura-700 dark:bg-pink-800  dark:text-pink-100 mb-0.5';
    default:
      return '';
  }
};

  // const getOriginTag = (origin?: CuisineOrigin) => {
  //   if (!origin || origin === 'other') return null;

  //   const originColors: Record<CuisineOrigin, string> = {
  //     korean: 'bg-blue-50 text-blue-500',
  //     japanese: 'bg-red-50 text-red-500',
  //     indian: 'bg-orange-50 text-orange-500',
  //     italian: 'bg-green-50 text-green-500',
  //     mexican: 'bg-yellow-50 text-yellow-500',
  //     chinese: 'bg-purple-50 text-purple-500',
  //     thai: 'bg-pink-50 text-pink-500',
  //     mediterranean: 'bg-teal-50 text-teal-500',
  //     american: 'bg-slate-50 text-slate-500',
  //     spanish: 'bg-yellow-100 text-yellow-700', // New color for Spanish
  //     greek: 'bg-blue-100 text-blue-700', // New color for Greek
  //     portuguese: 'bg-red-100 text-red-700', // New color for Portuguese
  //     other: '',
  //   };

  //   const originLabels: Record<CuisineOrigin, string> = {
  //     korean: 'KR',
  //     japanese: 'JP',
  //     indian: 'IN',
  //     italian: 'IT',
  //     mexican: 'MX',
  //     chinese: 'CN',
  //     thai: 'TH',
  //     mediterranean: 'MED',
  //     american: 'US',
  //     spanish: 'ES', // New label for Spanish
  //     greek: 'GR', // New label for Greek
  //     portuguese: 'PT', // New label for Portuguese
  //     other: '',
  //   };

  //   return (
  //     <span className={`${originColors[origin]} ml-1 px-2 py-1 rounded-full text-xs`}>
  //       {originLabels[origin]}
  //     </span>
  //   );
  // };

  return (
    <div
      className="relative sm:mx-0 mx-2  w-34 h-35 sm:h-41 sm:w-40 rounded-3xl border-1 border-[#F5EFE9] dark:border-[#363636] bg-white dark:bg-[#2e2e2e] z-2 flex flex-col items-start p-2 pb-4 pl-3 
        hover:drop-shadow-xl shadow-2xs hover:cursor-pointer
        duration-200 text-left"
    >
      <div className="inline-flex gap-1 items-center">
        <div className={`rounded-full p-1 px-2 text-[0.8rem] inline-flex gap-0.5 ${getTypeColor(meal.type)}`}>
          {getIcon(meal.type)}
          {meal.type}
        </div>
        {/* {getOriginTag(meal.origin)} */}
      </div>
      <p className="font-normal text-[0.6rem] sm:text-[0.8rem] dark:text-[#e6e6e6]">{meal.name}</p>
      <p className="text-[#505050] dark:text-[#a2a2a2] max-w-fit h-fit mb-1 overflow-hidden text-ellipsis text-[0.58rem] sm:text-[0.67rem] line-clamp-3">
        {meal.description}
      </p>

      <div className="absolute bottom-1 text-gray-500 left-4 sm:bottom-0 sm:left-3 z-5 text-[0.5rem] sm:text-[0.6rem] sm:p-1 opacity-100">
        {meal?.calories && (
          <div className="flex flex-row sm:flex-row items-center">
            <Flame width={15} height={15} color="#edbe40"/>
            <span className="mt-1">{meal.calories}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Meal;

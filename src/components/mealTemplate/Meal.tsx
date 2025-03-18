import React from "react";
import { Carrot, Cherry, Fish, Utensils } from 'lucide-react';
import Link from "next/link";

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


const Meal = ({ meal }: { meal: FoodCardProps }) => {
  const truncateText = (text: string, maxLength: number) =>
    text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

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
        return 'bg-matcha-100 text-matcha-700';
      case 'fish':
        return 'bg-blue-100 text-blue-700';
      case 'meat':
        return 'bg-amber-100 text-amber-700';
      case 'dessert':
        return 'bg-sakura-100 text-sakura-700';
      default:
        return '';
    }
  };

  const getOriginTag = (origin?: CuisineOrigin) => {
    if (!origin || origin === 'other') return null;

    const originColors: Record<CuisineOrigin, string> = {
      korean: 'bg-blue-50 text-blue-500',
      japanese: 'bg-red-50 text-red-500',
      indian: 'bg-orange-50 text-orange-500',
      italian: 'bg-green-50 text-green-500',
      mexican: 'bg-yellow-50 text-yellow-500',
      chinese: 'bg-purple-50 text-purple-500',
      thai: 'bg-pink-50 text-pink-500',
      mediterranean: 'bg-teal-50 text-teal-500',
      american: 'bg-slate-50 text-slate-500',
      other: '',
    };

    const originLabels: Record<CuisineOrigin, string> = {
      korean: 'KR',
      japanese: 'JP',
      indian: 'IN',
      italian: 'IT',
      mexican: 'MX',
      chinese: 'CN',
      thai: 'TH',
      mediterranean: 'MED',
      american: 'US',
      other: '',
    };

    return (
      <span className={`${originColors[origin]} ml-1 px-2 py-1 rounded-full text-xs`}>
        {originLabels[origin]}
      </span>
    );
  };

  return (
    <div
      className="relative w-33 h-43 sm:h-33 sm:w-40 rounded-3xl border-2 border-[#ebebeb] bg-white z-2 flex flex-col items-start p-2 pb-4 pl-3 
        hover:shadow-2xs
        duration-200  text-left"
    >
      <div className="absolute bottom-0 right-2 z-5 text-[0.8rem] sm:text-[0.7rem] p-1 rounded-b-lg hover:underline opacity-100 sm:opacity-0 group-hover:opacity-100 duration-75">
        <Link className="text-gray-500 hover:text-black" target="_blank" href={`https://www.youtube.com/results?search_query=How+to+make+${meal.name}`}>
          How to?
        </Link>
      </div>
      <div className="inline-flex gap-1 items-center">
        <div className={`rounded-full p-1 px-2 text-[0.8rem] inline-flex gap-0.5 ${getTypeColor(meal.type)}`}>
          {getIcon(meal.type)}
          {meal.type}
        </div>
        {getOriginTag(meal.origin)}
      </div>
      <p className="font-normal text-[0.8rem]">{meal.name}</p>
      <p className="text-[#696969] max-w-fit overflow-hidden text-ellipsis text-[0.7rem]">
        {truncateText(meal.description || "", 45)}
      </p>
    </div>
  );
};

export default Meal;
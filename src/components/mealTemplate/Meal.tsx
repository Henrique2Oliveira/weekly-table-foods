import React from "react";
import { Carrot } from "lucide-react";

const Meal = ({ meal }: { meal: string }) => {
  const truncateText = (text: string, maxLength: number) =>
    text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

  return (
    <div
      className="
        w-40 h-25 rounded-3xl border-2 border-[#ebebeb] bg-white z-2 flex flex-col p-2 pb-4 pl-3
        hover:scale-102 hover:shadow-2xs4
        duration-200 items-start justify-center text-left"
    >
      <div className="inline-flex gap-1">
        <div className="bg-green-100 rounded-full p-1 text-[0.7rem] inline-flex"><Carrot className="align-middle" color="#123123" size={16} /> veg</div>
        <div className="bg-red-300 rounded-full p-1 text-[0.7rem]">JP</div>
      </div>
      {meal}
      <p className="text-[#696969] overflow-hidden text-ellipsis text-[0.7rem]">{ truncateText("Lorem ipsum, dolor sit amet consectetur adipisicing elit. Itaque neque atque hic", 22) }</p>
    </div>
  );
};

export default Meal;
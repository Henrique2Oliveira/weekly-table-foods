import React from "react";

const Meal = ({ meal }: { meal: string }) => {
  return (
    <div
      className="
        w-40 h-25 rounded-3xl border-2 border-[#ebebeb] bg-white z-2
        hover:scale-102 hover:shadow-2xs
        duration-200 flex items-center justify-center text-center p-2"
    >
      {meal}
    </div>
  );
};

export default Meal;
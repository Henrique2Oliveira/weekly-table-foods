import React from 'react'

const TableTitleDate = () => {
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
      day.setDate(today.getDate() + i + 1);
      days.push(formatDate(day));
    }
    return days;
  };

  // Get the 7 days
  const dataOfThePlanner = getNext7Days();


  return (
    <div className="flex flex-row justify-between mx-5" translate='yes'>
      <p className=" text-1xl sm:text-2xl">My Meal Plan</p>
      <data className="text-[12px] sm:text-[1rem] rounded-4xl bg-[#F5EFE9] text-[#6b562b] py-2 px-4">{dataOfThePlanner[0]} - {dataOfThePlanner[6]}</data>
    </div>

  )
}

export default TableTitleDate
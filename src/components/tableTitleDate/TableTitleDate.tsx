import React from 'react';

const TableTitleDate = () => {
  // Use a function to get a fresh date on every render
  const getNext7Days = (): string[] => {
    const formatDate = (date: Date) => {
      const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric' };
      return date.toLocaleDateString('en-US', options);
    };

    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date();
      day.setDate(day.getDate() + i + 1);
      return formatDate(day);
    });
  };

  const dataOfThePlanner = getNext7Days();

  return (
    <div className="flex flex-row justify-between mx-5" translate="yes">
      <p className="text-1xl sm:text-2xl">My Meal Plan</p>
      <data className="text-[12px] sm:text-[1rem] rounded-4xl bg-[#F5EFE9] text-[#6b562b] dark:text-white dark:bg-[#38358f] py-2 px-4">
        {dataOfThePlanner[0]} - {dataOfThePlanner[6]}
      </data>
    </div>
  );
};

export default TableTitleDate;

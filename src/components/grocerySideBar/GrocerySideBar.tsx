"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { NotepadText, X, Printer, ShoppingBasket } from "lucide-react";

interface IIngredient {
  name: string;
  quantity: number;
  unit: string;
}

interface SidebarProps {
  groceryList: IIngredient[];
}

const Sidebar: React.FC<SidebarProps> = ({ groceryList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (printRef.current) {
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Grocery List</title>
              <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h2 { text-align: center; }
                ul { list-style-type: none; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
                li { padding: 5px 0; border-bottom: 1px solid #ddd; display: flex; align-items: center; }
                input { margin-right: 10px; }
                .print-btn { margin-top: 20px; display: flex; justify-content: center; }
                button { background-color: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; font-size: 16px; }
                button:hover { background-color: #0056b3; }
              </style>
            </head>
            <body>
              <h2>🛒 Grocery List (1 person)</h2>
              <ul>
                ${groceryList.map(item => `<li><input type='checkbox'> ${Math.ceil(item.quantity)} ${item.unit} of ${item.name}</li>`).join("")}
              </ul>
              <div class='print-btn'>
                <button onclick='window.print()'>Print Again</button>
              </div>
              <script>window.print();</script>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
    }
  };

  return (
    <div aria-label="Grocery List">
      <button className="hover:cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <p translate="yes">
          <NotepadText className="inline dark:text-white text-black" size={30} /> Grocery List
        </p>
      </button>

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ duration: 0.3 }}
        className="fixed overflow-y-auto top-0 right-0 w-70 sm:w-90 h-full bg-white dark:bg-[#383a44] shadow-xl p-5 z-50"
      >
        <div className="flex  justify-between items-center mb-4">
          <h2 className="text-lg font-semibold "> <ShoppingBasket className="inline-block"/> Grocery List </h2>
          <button
            onClick={handlePrint}
            className="m-4 bg-blue-500 text-white py-1 px-2 rounded flex items-center"
          >
            <Printer className="mr-2" size={20} /> Print 
          </button>
          <button onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {groceryList.length === 0 ? (
          <p className="text-gray-500">No items in the list</p>
        ) : (
          <div ref={printRef}>
            <ul>
              {groceryList.map((item, index) => (
                <li key={index} className="border-b py-2 flex items-center">
                  {/* <input type="checkbox" className="mr-2" /> */}
                  {Math.ceil(item.quantity)} {item.unit} of {item.name}
                </li>
              ))}
            </ul>

          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Sidebar;

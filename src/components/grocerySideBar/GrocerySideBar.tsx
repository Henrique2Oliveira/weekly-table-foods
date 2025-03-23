"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, X } from "lucide-react";
import { Checkbox } from "../ui/checkbox";

interface IIngredient {
  name: string;
  quantity: number;
  unit: string;
}

interface SidebarProps {
  groceryList: IIngredient[]; // Updated to use the new ingredient format
}

const Sidebar: React.FC<SidebarProps> = ({ groceryList }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Button to open sidebar */}
      <button onClick={() => setIsOpen(!isOpen)}>
        <p>
          <ShoppingCart className="inline" color="#edbe40" /> Shopping List
        </p>
      </button>

      {/* Sidebar */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ duration: 0.3 }}
        className="fixed overflow-y-auto top-0 right-0 w-70 h-full bg-white shadow-xl p-5 z-50"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Grocery List</h2>
          <button onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {groceryList.length === 0 ? (
          <p className="text-gray-500">No items in the list</p>
        ) : (
          <ul>
            {groceryList.map((item, index) => (
              <li key={index} className="border-b py-2">
                <Checkbox/> {item.quantity} {item.unit} of {item.name}
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  );
};

export default Sidebar;

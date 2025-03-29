import React, { useRef } from "react";
import { Printer, ShoppingBasket, NotepadText } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "../ui/checkbox";



// Mapping for category emojis
const categoryEmojis: { [key: string]: string } = {
  "Meat & Poultry": "🍗🍖",
  "Fresh Produce": "🍎🥦",
  "Pasta & Grains": "🍝🍚",
  "Dairy & Eggs": "🥛🍳",
  "Bakery & Pastries": "🍞🍰",
  "Seafood & Fish": "🐟🦞",
  "Frozen Foods": "🥶🍦",
  "Snacks & Treats": "🍪🍫",
  "Beverages & Juices": "🍹🍾",
  "Herbs & Spices": "🌿🌶️",
  "Nuts & Seeds": "🥜🌰",
  "Condiments & Sauces": "🍯🥫",
  "Plant-Based & Vegan": "🌱🥑",
  "Canned & Preserved Foods": "🥫🍯",
  "Healthy & Organic": "🥗🍏",
  "International & Specialty": "🌍🍣",
  "Protein & Supplements": "💪🥩",
  "Household Essentials": "🧴"
};

interface IIngredient {
  name: string;
  quantity: number;
  unit: string;
  section: string;  // Added category field to each ingredient
}

interface SidebarProps {
  groceryList: IIngredient[];
}

const Sidebar: React.FC<SidebarProps> = ({ groceryList }) => {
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
                ${groceryList
                  .map(item => `<li><input type='checkbox'> ${Math.ceil(item.quantity)} ${item.unit} of ${item.name}</li>`)
                  .join("")}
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

  // Group the ingredients by category
  const groupedIngredients = groceryList.reduce((acc, item) => {
    if (!acc[item.section]) {
      acc[item.section] = [];
    }
    acc[item.section].push(item);
    return acc;
  }, {} as { [key: string]: IIngredient[] });

  return (
    <Sheet>
      <SheetTrigger asChild>
        <div className="inline hover:cursor-pointer rounded-full h-10">
          <NotepadText size={30} className="inline mr-2 " />
          Grocery List
        </div>
      </SheetTrigger>

      <SheetContent side="right" className="overflow-y-auto bg-white dark:bg-[#242424] shadow-xl p-5">
        <SheetHeader>
          <SheetTitle className="text-2xl">
            <ShoppingBasket size={30} className="inline-block mr-2" /> Grocery List
          </SheetTitle>
          {groceryList.length > 0 && (
            <Button onClick={handlePrint} className="mt-4 flex items-center gap-2 bg-blue-500">
              <Printer size={20} />
              Print
            </Button>
          )}
        </SheetHeader>

        {Object.entries(groupedIngredients).map(([section, items]) => (
          <div key={section} className="mt-4">
            <h3 className="text-xl font-semibold mb-2">
              {section} {categoryEmojis[section] || "🍽️"}
            </h3>
            <ul className="space-y-2">
              {items.map((item, index) => (
                <li key={index} className="border-b py-1 flex items-center">
                  <Checkbox className="mr-2 w-6 h-6" /> {Math.ceil(item.quantity)} {item.unit} of {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </SheetContent>
    </Sheet>
  );
};

export default Sidebar;

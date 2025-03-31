import React from 'react';
import { DollarSign, BrainCircuit, Leaf, CalendarCheck, HeartHandshake, Clock } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  { icon: <DollarSign className="h-10 w-10 text-white" />, title: "Smart Spending", description: "Plan purchases, reduce impulse buys, and save on grocery costs", bgClass: "bg-blue-500" },
  { icon: <CalendarCheck className="h-10 w-10 text-white" />, title: "More Life Control", description: "Organize your week efficiently and reduce daily decision fatigue", bgClass: "bg-teal-500" },
  { icon: <Leaf className="h-10 w-10 text-white" />, title: "Less Waste", description: "Buy only what you need and use everything you purchase", bgClass: "bg-green-500" },
  { icon: <BrainCircuit className="h-10 w-10 text-white" />, title: "Less Mental Load", description: "Eliminate daily 'what's for dinner?' stress with pre-planning", bgClass: "bg-pink-500" },
  { icon: <HeartHandshake className="h-10 w-10 text-white" />, title: "Family Bonding", description: "Involve everyone in meal decisions and preparation time", bgClass: "bg-blue-600" },
  { icon: <Clock className="h-10 w-10 text-white" />, title: "Time Efficiency", description: "Shop once weekly instead of multiple small trips to the store", bgClass: "bg-purple-500" }
];


const BenefitsGrid: React.FC = () => {
  return (
    <div className="relative py-16 overflow-hidden" translate='yes'>
      {/* Colorful background elements */}
      <div className=" relative z-10 mx-auto px-4 animate-fade-up delay-300">
        <h2 className="text-3xl font-medium text-center mb-10">Benefits of Meal Planning</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={benefit.title}
              className={`overflow-hidden border-none py-0 ${benefit.bgClass}`}
              style={{ animationDelay: `${index * 100 + 400}ms` }}
            >
              <CardContent className={`p-5 flex flex-col items-center text-center h-full `}>
                <div className="mb-4 p-3 rounded-full bg-white/20 flex items-center justify-center shadow-sm">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-medium mb-2 text-white">{benefit.title}</h3>
                <p className="text-white/90 text-sm">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BenefitsGrid;
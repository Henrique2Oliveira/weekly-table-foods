import React from 'react';
import { DollarSign, BrainCircuit, Leaf, CalendarCheck, HeartHandshake, Clock } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: <DollarSign className="h-10 w-10 text-white" />,
    title: "Smart Spending",
    description: "Plan purchases, reduce impulse buys, and save on grocery costs",
    bgClass: "from-blue-500 to-purple-600"
  },
  {
    icon: <CalendarCheck className="h-10 w-10 text-white" />,
    title: "More Life Control",
    description: "Organize your week efficiently and reduce daily decision fatigue",
    bgClass: "from-teal-500 to-emerald-600"
  },
  {
    icon: <Leaf className="h-10 w-10 text-white" />,
    title: "Less Waste",
    description: "Buy only what you need and use everything you purchase",
    bgClass: "from-green-400 to-lime-600"
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-white" />,
    title: "Less Mental Load",
    description: "Eliminate daily \"what's for dinner?\" stress with pre-planning",
    bgClass: "from-pink-500 to-rose-600"
  },
  // {
  //   icon: <Book className="h-10 w-10 text-white" />,
  //   title: "Know What You Eat",
  //   description: "Track ingredients and nutrients for more mindful consumption",
  //   bgClass: "from-cyan-500 to-sky-400"
  // },
  {
    icon: <HeartHandshake className="h-10 w-10 text-white" />,
    title: "Family Bonding",
    description: "Involve everyone in meal decisions and preparation time",
    bgClass: "from-cyan-500 to-blue-600"
  },
  {
    icon: <Clock className="h-10 w-10 text-white" />,
    title: "Time Efficiency",
    description: "Shop once weekly instead of multiple small trips to the store",
    bgClass: "from-fuchsia-500 to-violet-600"
  },
  // {
  //   icon: <ShieldCheck className="h-10 w-10 text-white" />,
  //   title: "Nutrition Control",
  //   description: "Balance your meals for optimal health and energy levels",
  //   bgClass: "from-purple-500 to-orange-600"
  // }
];

const BenefitsGrid: React.FC = () => {
  return (
    <div className="relative py-16 overflow-hidden">
      {/* Colorful background elements */}
      <div className=" relative z-10 mx-auto px-4 animate-fade-up delay-300">
        <h2 className="text-3xl font-medium text-center mb-10">Benefits of Meal Planning</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={benefit.title}
              className={`overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border-none py-0`}
              style={{ animationDelay: `${index * 100 + 400}ms` }}
            >
              <CardContent className={`p-5 flex flex-col items-center text-center h-full bg-gradient-to-br ${benefit.bgClass}`}>
                <div className="mb-4 p-3 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-sm">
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
import React from 'react';
import { Calculator, Goal, Dumbbell, MoveRight } from 'lucide-react';

const steps = [
  {
    icon: <Calculator className="h-8 w-8 text-sakura-500" />,
    title: "Calculate Your BMI",
    description: "Start your journey by understanding your current body mass index"
  },
  {
    icon: <Goal className="h-8 w-8 text-cyan-500" />,
    title: "Set Your Goals",
    description: "Choose your target: weight loss, muscle gain, or overall fitness"
  },
  {
    icon: <Dumbbell className="h-8 w-8 text-matcha-400" />,
    title: "Plan Your Journey",
    description: "Follow our personalized meal plans aligned with your fitness goals"
  }
];

const HowItWorks: React.FC = () => {

  return (
    <div className="container mx-auto px-4 py-8 pb-16 animate-fade-up" translate='yes'>
      <div className="text-center mb-12">
        <p className="text-sm uppercase tracking-wider text-sakura-600 mb-2">Simple Steps</p>
        <h2 className="text-3xl font-medium mb-4">How It Works</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Follow these simple steps to start your journey towards a healthier lifestyle
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="p-4 flex flex-col items-center text-center h-full">
                <div className="mb-4 p-4 rounded-full bg-rice-50 dark:bg-[#1c221f]">
                  {step.icon}
                </div>
                <h3 className="text-xl font-medium mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-10 transform -translate-y-1/2 z-10">
                  <MoveRight size={42} />
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default HowItWorks;

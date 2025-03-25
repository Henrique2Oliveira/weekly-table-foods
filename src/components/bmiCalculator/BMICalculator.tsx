"use client";

import React, { useState } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';

type Goal = 'lose' | 'maintain' | 'gain';

const BMICalculator: React.FC = () => {
  const [height, setHeight] = useState<number | ''>('');
  const [weight, setWeight] = useState<number | ''>('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activityLevel, setActivityLevel] = useState<string>('moderate');
  const [goal, setGoal] = useState<Goal>('lose');
  const [bmi, setBmi] = useState<number | null>(null);
  const [calories, setCalories] = useState<number | null>(null);

  const calculateBMI = () => {
    if (height && weight) {
      // Convert height from cm to meters for BMI calculation
      const heightInMeters = height / 100;
      const bmiValue = weight / (heightInMeters * heightInMeters);
      setBmi(parseFloat(bmiValue.toFixed(1)));

      // Calculate BMR using Mifflin-St Jeor Equation
      let bmr;
      if (gender === 'male') {
        bmr = 10 * (weight || 0) + 6.25 * (height || 0) - 5 * (age || 0) + 5;
      } else {
        bmr = 10 * (weight || 0) + 6.25 * (height || 0) - 5 * (age || 0) - 161;
      }

      // Apply activity multiplier
      let activityMultiplier;
      switch (activityLevel) {
        case 'sedentary': activityMultiplier = 1.2; break;
        case 'light': activityMultiplier = 1.375; break;
        case 'moderate': activityMultiplier = 1.55; break;
        case 'active': activityMultiplier = 1.725; break;
        case 'veryActive': activityMultiplier = 1.9; break;
        default: activityMultiplier = 1.55;
      }

      let tdee = bmr * activityMultiplier;

      // Adjust based on goal
      switch (goal) {
        case 'lose': tdee -= 500; break;  // Deficit for weight loss
        case 'gain': tdee += 500; break;  // Surplus for weight gain
        default: break;  // Maintain stays the same
      }

      setCalories(Math.round(tdee));
    }
  };

  const getBMICategory = (bmi: number): string => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal weight';
    if (bmi < 30) return 'Overweight';
    return 'Obesity';
  };

  const getGoalText = (): string => {
    switch (goal) {
      case 'lose': return 'weight loss';
      case 'maintain': return 'weight maintenance';
      case 'gain': return 'muscle gain';
      default: return 'your goal';
    }
  };

 
  return (
    <div className="container mx-auto px-4 py-14 animate-fade-up dark:text-white">
      <div className="max-w-4xl mx-auto japanese-card p-8 md:p-10 rounded-3xl dark:bg-gray-800 dark:border-gray-600">
        <div className="flex items-center justify-center mb-6">
          <Calculator className="h-8 w-8 text-sakura-500 mr-3 dark:text-sakura-400" />
          <h2 className="text-2xl font-medium">BMI & Calorie Calculator</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Input section */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="height">
                Height (cm)
              </label>
              <input
                id="height"
                type="number"
                className="w-full p-3 rounded-lg border border-rice-200 focus:border-sakura-400 focus:ring-1 focus:ring-sakura-400 outline-none transition dark:bg-gray-600 dark:border-gray-500 dark:focus:ring-white"
                placeholder="e.g., 175"
                value={height}
                onChange={(e) => setHeight(e.target.value ? Number(e.target.value) : '')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="weight">
                Weight (kg)
              </label>
              <input
                id="weight"
                type="number"
                className="w-full p-3 rounded-lg border border-rice-200 focus:border-sakura-400 focus:ring-1 focus:ring-sakura-400 outline-none transition dark:bg-gray-600 dark:border-gray-500 dark:focus:ring-white"
                placeholder="e.g., 70"
                value={weight}
                onChange={(e) => setWeight(e.target.value ? Number(e.target.value) : '')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="age">
                Age
              </label>
              <input
                id="age"
                type="number"
                className="w-full p-3 rounded-lg border border-rice-200 focus:border-sakura-400 focus:ring-1 focus:ring-sakura-400 outline-none transition dark:bg-gray-600 dark:border-gray-500 dark:focus:ring-white"
                placeholder="e.g., 30"
                value={age}
                onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    className="mr-2 text-sakura-500 focus:ring-sakura-400 dark:text-sakura-300 dark:focus:ring-sakura-300"
                    checked={gender === 'male'}
                    onChange={() => setGender('male')}
                  />
                  Male
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    className="mr-2 text-sakura-500 focus:ring-sakura-400 dark:text-sakura-300 dark:focus:ring-sakura-300"
                    checked={gender === 'female'}
                    onChange={() => setGender('female')}
                  />
                  Female
                </label>
              </div>
            </div>
          </div>

          {/* Additional inputs and results */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="activity">
                Activity Level
              </label>
              <select
                id="activity"
                className="w-full p-3 text-[0.9rem] sm:text-[1rem] rounded-lg border border-rice-200 focus:border-sakura-400 focus:ring-1 focus:ring-sakura-400 outline-none transition dark:bg-gray-600 dark:border-gray-500 dark:focus:ring-white"
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}
              >
                <option value="sedentary">Sedentary (office job, little exercise)</option>
                <option value="light">Light Activity (light exercise 1-3 days/week)</option>
                <option value="moderate">Moderate Activity (exercise 3-5 days/week)</option>
                <option value="active">Very Active (hard exercise 6-7 days/week)</option>
                <option value="veryActive">Extra Active (physical job & hard exercise)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Your Goal</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  className={`p-3 text-[0.8rem] sm:text-[1rem] rounded-lg border ${goal === 'lose' ? 'bg-sakura-100 dark:bg-sakura-800 border-sakura-300' : 'border-rice-200 hover:bg-rice-50 dark:hover:bg-gray-600 dark:border-gray-500'}`}
                  onClick={() => setGoal('lose')}
                >
                  Lose Weight
                </button>
                <button
                  className={`p-3 text-[0.8rem] sm:text-[1rem] rounded-lg border ${goal === 'maintain' ? 'bg-matcha-100 dark:bg-matcha-800 border-matcha-300' : 'border-rice-200 hover:bg-rice-50 dark:hover:bg-gray-600 dark:border-gray-500'}`}
                  onClick={() => setGoal('maintain')}
                >
                  Maintain
                </button>
                <button
                  className={`p-3 text-[0.8rem] sm:text-[1rem] rounded-lg border ${goal === 'gain' ? 'bg-rice-100 dark:bg-rice-800 border-rice-300' : 'border-rice-200 hover:bg-rice-50 dark:hover:bg-gray-600 dark:border-gray-500'}`}
                  onClick={() => setGoal('gain')}
                >
                  Gain Muscle
                </button>
              </div>
            </div>

            <div className="pt-4">
              <button
                className="w-full py-3 bg-sakura-500 text-white rounded-lg font-medium hover:bg-sakura-600 transition-colors duration-200 flex items-center justify-center cursor-pointer dark:bg-sakura-400 dark:hover:bg-sakura-500"
                onClick={calculateBMI}
                disabled={!height || !weight || !age}
              >
                Calculate <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results section */}
        {bmi !== null && calories !== null && (
          <div className="mt-8 pt-6 border-t border-rice-200 dark:border-gray-600">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-rice-50 rounded-xl dark:bg-gray-600 dark:border-gray-500">
                <h3 className="text-lg font-medium mb-2">Your BMI</h3>
                <div className="flex items-end">
                  <span className="text-3xl font-medium text-sakura-600 dark:text-sakura-400">{bmi}</span>
                  <span className="ml-2 text-sm text-muted-foreground dark:text-gray-300">
                    ({getBMICategory(bmi)})
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground dark:text-gray-300">
                  BMI provides a simple numeric measure of your weight relative to height.
                </p>
              </div>

              <div className="p-5 bg-rice-50 rounded-xl dark:bg-gray-600 dark:border-gray-500">
                <h3 className="text-lg font-medium mb-2">Daily Calories</h3>
                <div className="flex items-end">
                  <span className="text-3xl font-medium text-matcha-600 dark:text-matcha-400">{calories}</span>
                  <span className="ml-2 text-sm text-muted-foreground dark:text-gray-300">calories/day</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground dark:text-gray-300">
                  Recommended daily calorie intake for {getGoalText()}.
                </p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground dark:text-gray-300">
                These calculations are estimates based on general formulas. For personalized advice, consult with a healthcare professional.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BMICalculator;

import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';

const ProblemCTA: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-6 animate-fade-up dark:text-white" translate='yes'>
      <div className="overflow-hidden bg-gradient-to-r from-rice-50 dark:from-gray-800 via-sakura-50 dark:via-gray-800 to-rice-50  dark:to-gray-900 border-l-4 border-sakura-500">
        <div className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-sakura-100 p-3 rounded-full flex-shrink-0">
              <AlertTriangle className="h-8 w-8 text-sakura-600" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-medium mb-2">Struggling with meal consistency?</h3>
              <p className="text-muted-foreground mb-2">
                70% of people abandon their meal plans within 2 weeks due to lack of variety and planning difficulty.
              </p>
              <p className="text-sm text-sakura-600 font-medium">
                Our weekly planner solves this with global recipes and smart shopping lists.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-sakura-200 hover:bg-sakura-50">
                  Learn More
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>How We Help You Stay Consistent</DialogTitle>
                  <DialogDescription>
                    Our meal planning approach is designed to overcome the common pitfalls that cause most people to abandon their health goals.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-sakura-100 flex items-center justify-center text-sakura-600 font-medium">1</div>
                    <div>
                      <h4 className="font-medium">Global Cuisine Variety</h4>
                      <p className="text-sm text-muted-foreground">Explore dishes from around the world to prevent meal fatigue</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-sakura-100 flex items-center justify-center text-sakura-600 font-medium">2</div>
                    <div>
                      <h4 className="font-medium">Smart Shopping Lists</h4>
                      <p className="text-sm text-muted-foreground">Automatically generate shopping lists from your meal plan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-sakura-100 flex items-center justify-center text-sakura-600 font-medium">3</div>
                    <div>
                      <h4 className="font-medium">Customized to Your Goals</h4>
                      <p className="text-sm text-muted-foreground">Personalized meal plans based on your BMI and fitness objectives</p>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Button className="bg-sakura-600 hover:bg-sakura-500 dark:text-white">
              Start Planning Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemCTA;
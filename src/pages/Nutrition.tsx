import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MealCard, MacroChart } from '@/components/fitness/NutritionCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useFitnessStore } from '@/store/fitnessStore';
import { mealPlansByGoal, hydrationTips, getCalorieTarget } from '@/data/nutrition';
import { ArrowLeft, ArrowRight, Apple, Droplets, Target } from 'lucide-react';

const goalLabels: Record<string, string> = {
  bulk: 'Muscle Gain',
  cut: 'Getting Shredded',
  'weight-loss': 'Weight Loss',
};

const Nutrition = () => {
  const navigate = useNavigate();
  const { selectedGoal } = useFitnessStore();

  useEffect(() => {
    if (!selectedGoal) {
      navigate('/');
    }
  }, [selectedGoal, navigate]);

  if (!selectedGoal) return null;

  const mealPlan = mealPlansByGoal[selectedGoal];
  const calorieTarget = getCalorieTarget(selectedGoal);
  const totalCalories = 
    mealPlan.breakfast.calories + 
    mealPlan.lunch.calories + 
    mealPlan.snacks.calories + 
    mealPlan.dinner.calories;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-burn/5 blur-3xl"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-success/5 blur-3xl"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/exercises')}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Exercises
          </Button>

          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-2xl bg-burn/20">
              <Apple className="w-8 h-8 text-burn" />
            </div>
            <div>
              <span className="text-sm text-burn font-medium">
                {goalLabels[selectedGoal]} Diet
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Nutrition Plan
              </h1>
            </div>
          </div>

          {/* Calorie Target */}
          <Card variant="glass" className="p-4 inline-flex items-center gap-4 mt-4">
            <div className="p-2 rounded-xl bg-burn/20">
              <Target className="w-5 h-5 text-burn" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Daily Calorie Target</p>
              <p className="text-xl font-bold text-foreground">
                {calorieTarget.min} - {calorieTarget.max} cal
              </p>
            </div>
            <div className="pl-4 border-l border-border">
              <p className="text-sm text-muted-foreground">Today's Plan</p>
              <p className="text-xl font-bold text-burn">{totalCalories} cal</p>
            </div>
          </Card>
        </motion.div>

        {/* Meal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <MealCard meal={mealPlan.breakfast} mealType="Breakfast" delay={0.1} />
          <MealCard meal={mealPlan.lunch} mealType="Lunch" delay={0.2} />
          <MealCard meal={mealPlan.snacks} mealType="Snacks" delay={0.3} />
          <MealCard meal={mealPlan.dinner} mealType="Dinner" delay={0.4} />
        </div>

        {/* Macros and Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <MacroChart macros={mealPlan.macros} />

          <Card variant="glass" className="p-6">
            <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Droplets className="w-5 h-5 text-energy" />
              Hydration Tips
            </h4>
            <ul className="space-y-3">
              {hydrationTips.map((tip, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-2 text-sm text-foreground/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-energy mt-1.5 shrink-0" />
                  {tip}
                </motion.li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center"
        >
          <Button
            variant="energy"
            size="xl"
            onClick={() => navigate('/dashboard')}
            className="group"
          >
            Go to Dashboard
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Nutrition;

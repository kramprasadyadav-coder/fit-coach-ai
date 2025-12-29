import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BMIDisplay } from '@/components/fitness/BMIDisplay';
import { AICoachChat } from '@/components/fitness/AICoachChat';
import { useFitnessStore } from '@/store/fitnessStore';
import { calculateBMI } from '@/utils/bmi';
import { mealPlansByGoal, getCalorieTarget } from '@/data/nutrition';
import { getExercisesForGoal } from '@/data/exercises';
import { 
  Dumbbell, 
  Apple, 
  Moon, 
  Activity, 
  Target,
  Flame,
  Clock,
  TrendingUp,
  MessageSquare,
  ChevronRight,
  RefreshCw
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const { selectedGoal, selectedWorkout, userProfile, resetSelections } = useFitnessStore();
  const [showChat, setShowChat] = useState(false);

  // Demo user data (would come from onboarding in real app)
  const demoProfile = {
    weight: 75,
    height: 175,
  };

  useEffect(() => {
    if (!selectedGoal) {
      navigate('/');
    }
  }, [selectedGoal, navigate]);

  if (!selectedGoal) return null;

  const bmi = calculateBMI(
    userProfile?.weight || demoProfile.weight,
    userProfile?.height || demoProfile.height
  );
  const mealPlan = mealPlansByGoal[selectedGoal];
  const calorieTarget = getCalorieTarget(selectedGoal);
  const exercises = selectedWorkout 
    ? getExercisesForGoal(selectedWorkout, selectedGoal)
    : [];
  const totalCalories = 
    mealPlan.breakfast.calories + 
    mealPlan.lunch.calories + 
    mealPlan.snacks.calories + 
    mealPlan.dinner.calories;

  const goalLabels = {
    bulk: 'Muscle Gain',
    cut: 'Getting Shredded',
    'weight-loss': 'Weight Loss',
  };

  const handleStartNewPlan = () => {
    resetSelections();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-energy/5 blur-3xl"
          animate={{ y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-power/5 blur-3xl"
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Your Dashboard
              </h1>
              <p className="text-muted-foreground">
                Track your progress and stay on top of your{' '}
                <span className="text-energy">{goalLabels[selectedGoal]}</span> journey
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="glass"
                onClick={() => setShowChat(!showChat)}
                className="gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                AI Coach
              </Button>
              <Button
                variant="outline"
                onClick={handleStartNewPlan}
                className="gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                New Plan
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              <Card variant="energy" className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-energy/20">
                    <Target className="w-5 h-5 text-energy" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Goal</p>
                    <p className="font-bold text-foreground">{goalLabels[selectedGoal]}</p>
                  </div>
                </div>
              </Card>

              <Card variant="burn" className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-burn/20">
                    <Flame className="w-5 h-5 text-burn" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Calories</p>
                    <p className="font-bold text-foreground">{totalCalories}</p>
                  </div>
                </div>
              </Card>

              <Card variant="power" className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-power/20">
                    <Activity className="w-5 h-5 text-power" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Exercises</p>
                    <p className="font-bold text-foreground">{exercises.length}</p>
                  </div>
                </div>
              </Card>

              <Card variant="glass" className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-success/20">
                    <TrendingUp className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">BMI</p>
                    <p className="font-bold text-foreground">{bmi.value}</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Today's Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card variant="glass" className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-energy" />
                  Today's Workout
                </h2>
                
                {selectedWorkout ? (
                  <div className="space-y-3">
                    {exercises.slice(0, 3).map((exercise, index) => (
                      <div
                        key={exercise.id}
                        className="flex items-center justify-between p-3 rounded-xl bg-secondary/30"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">🏋️</span>
                          <div>
                            <p className="font-medium text-foreground">{exercise.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {exercise.sets} sets × {exercise.reps}
                            </p>
                          </div>
                        </div>
                        <div className="text-xs text-energy">{exercise.muscleGroup}</div>
                      </div>
                    ))}
                    {exercises.length > 3 && (
                      <Button
                        variant="ghost"
                        onClick={() => navigate('/exercises')}
                        className="w-full text-muted-foreground"
                      >
                        View all {exercises.length} exercises
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">No workout selected</p>
                    <Button variant="energy" onClick={() => navigate('/workouts')}>
                      Choose Workout
                    </Button>
                  </div>
                )}
              </Card>
            </motion.div>

            {/* Diet Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card variant="glass" className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Apple className="w-5 h-5 text-burn" />
                  Today's Nutrition
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  {[
                    { meal: 'Breakfast', cal: mealPlan.breakfast.calories, icon: '🌅' },
                    { meal: 'Lunch', cal: mealPlan.lunch.calories, icon: '☀️' },
                    { meal: 'Snacks', cal: mealPlan.snacks.calories, icon: '🥜' },
                    { meal: 'Dinner', cal: mealPlan.dinner.calories, icon: '🌙' },
                  ].map((item) => (
                    <div
                      key={item.meal}
                      className="p-3 rounded-xl bg-secondary/30 text-center"
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <p className="text-xs text-muted-foreground mt-1">{item.meal}</p>
                      <p className="font-bold text-foreground">{item.cal} cal</p>
                    </div>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  onClick={() => navigate('/nutrition')}
                  className="w-full text-muted-foreground"
                >
                  View full meal plan
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Card>
            </motion.div>

            {/* Recovery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card variant="glass" className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Moon className="w-5 h-5 text-power" />
                  Recovery Recommendations
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-power/10">
                    <Clock className="w-8 h-8 text-power" />
                    <div>
                      <p className="font-medium text-foreground">Sleep</p>
                      <p className="text-sm text-muted-foreground">7-9 hours recommended</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-energy/10">
                    <Activity className="w-8 h-8 text-energy" />
                    <div>
                      <p className="font-medium text-foreground">Stretching</p>
                      <p className="text-sm text-muted-foreground">10-15 min daily</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-burn/10">
                    <Flame className="w-8 h-8 text-burn" />
                    <div>
                      <p className="font-medium text-foreground">Rest Day</p>
                      <p className="text-sm text-muted-foreground">Every 3-4 days</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* BMI Display */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <BMIDisplay bmi={bmi} />
            </motion.div>

            {/* AI Chat */}
            {showChat && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <AICoachChat />
              </motion.div>
            )}

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card variant="glass" className="p-6">
                <h3 className="font-bold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => navigate('/workouts')}
                  >
                    <Dumbbell className="w-4 h-4 mr-2 text-energy" />
                    Change Workout
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => navigate('/nutrition')}
                  >
                    <Apple className="w-4 h-4 mr-2 text-burn" />
                    View Meal Plan
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => setShowChat(true)}
                  >
                    <MessageSquare className="w-4 h-4 mr-2 text-power" />
                    Ask AI Coach
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

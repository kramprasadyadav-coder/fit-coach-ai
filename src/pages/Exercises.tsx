import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ExerciseItem } from '@/components/fitness/ExerciseItem';
import { Button } from '@/components/ui/button';
import { useFitnessStore } from '@/store/fitnessStore';
import { getExercisesForGoal } from '@/data/exercises';
import { ArrowLeft, ArrowRight, Activity, Clock, Flame } from 'lucide-react';
import { Card } from '@/components/ui/card';

const categoryLabels: Record<string, string> = {
  'full-body': 'Full Body',
  'lower-body': 'Lower Body',
  'shoulder': 'Shoulder',
  'chest': 'Chest',
  'abs': 'Abs',
  'back': 'Back',
  'legs': 'Legs',
};

const Exercises = () => {
  const navigate = useNavigate();
  const { selectedGoal, selectedWorkout } = useFitnessStore();

  useEffect(() => {
    if (!selectedGoal || !selectedWorkout) {
      navigate('/');
    }
  }, [selectedGoal, selectedWorkout, navigate]);

  if (!selectedGoal || !selectedWorkout) return null;

  const exercises = getExercisesForGoal(selectedWorkout, selectedGoal);
  const totalSets = exercises.reduce((acc, ex) => acc + ex.sets, 0);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-1/3 -left-20 w-[400px] h-[400px] rounded-full bg-energy/5 blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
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
            onClick={() => navigate('/workouts')}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Workouts
          </Button>

          <div className="flex items-center gap-4 mb-4">
            <motion.div 
              className="p-3 rounded-2xl bg-energy/20"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Activity className="w-8 h-8 text-energy" />
            </motion.div>
            <div>
              <span className="text-sm text-energy font-medium">
                {categoryLabels[selectedWorkout]} Workout
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Today's Exercises
              </h1>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-4 mt-6">
            <Card variant="glass" className="px-4 py-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-energy" />
              <span className="text-sm text-foreground">{exercises.length} Exercises</span>
            </Card>
            <Card variant="glass" className="px-4 py-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-power" />
              <span className="text-sm text-foreground">{totalSets} Total Sets</span>
            </Card>
            <Card variant="glass" className="px-4 py-3 flex items-center gap-2">
              <Flame className="w-4 h-4 text-burn" />
              <span className="text-sm text-foreground">~45 mins</span>
            </Card>
          </div>
        </motion.div>

        {/* Exercise List */}
        <div className="space-y-4 max-w-3xl mb-10">
          {exercises.map((exercise, index) => (
            <ExerciseItem key={exercise.id} exercise={exercise} index={index} />
          ))}
        </div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center"
        >
          <Button
            variant="energy"
            size="xl"
            onClick={() => navigate('/nutrition')}
            className="group"
          >
            View Nutrition Plan
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Exercises;

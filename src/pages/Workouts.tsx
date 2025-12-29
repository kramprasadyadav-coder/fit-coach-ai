import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WorkoutCard } from '@/components/fitness/WorkoutCard';
import { Button } from '@/components/ui/button';
import { useFitnessStore } from '@/store/fitnessStore';
import { WorkoutCategory } from '@/types/fitness';
import { ArrowLeft, ArrowRight, Dumbbell } from 'lucide-react';

const workoutCategories: { 
  category: WorkoutCategory; 
  title: string; 
  description: string;
  muscleHighlight: string;
}[] = [
  {
    category: 'full-body',
    title: 'Full Body Workout',
    description: 'Complete body training for maximum calorie burn and overall fitness',
    muscleHighlight: 'All Major Muscle Groups',
  },
  {
    category: 'chest',
    title: 'Chest Workout',
    description: 'Build a powerful chest with pressing and fly movements',
    muscleHighlight: 'Pectorals & Triceps',
  },
  {
    category: 'back',
    title: 'Back Workout',
    description: 'Develop a strong V-taper with pulling exercises',
    muscleHighlight: 'Lats, Traps & Rhomboids',
  },
  {
    category: 'shoulder',
    title: 'Shoulder Workout',
    description: 'Create boulder shoulders with pressing and isolation work',
    muscleHighlight: 'Deltoids & Rotator Cuff',
  },
  {
    category: 'legs',
    title: 'Leg Workout',
    description: 'Build powerful legs with squats and compound movements',
    muscleHighlight: 'Quads, Hamstrings & Glutes',
  },
  {
    category: 'abs',
    title: 'Abs Workout',
    description: 'Strengthen your core and reveal those abs',
    muscleHighlight: 'Core & Obliques',
  },
];

const Workouts = () => {
  const navigate = useNavigate();
  const { selectedGoal, selectedWorkout, setSelectedWorkout } = useFitnessStore();

  useEffect(() => {
    if (!selectedGoal) {
      navigate('/');
    }
  }, [selectedGoal, navigate]);

  const goalLabels = {
    bulk: 'Bulk Up',
    cut: 'Get Shredded',
    'weight-loss': 'Weight Loss',
  };

  const handleContinue = () => {
    if (selectedWorkout) {
      navigate('/exercises');
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-energy/5 blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-power/5 blur-3xl"
          animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Goals
          </Button>

          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-2xl bg-energy/20">
              <Dumbbell className="w-8 h-8 text-energy" />
            </div>
            <div>
              <span className="text-sm text-energy font-medium">
                {selectedGoal && goalLabels[selectedGoal]} Program
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Choose Your Workout
              </h1>
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Select a workout category that matches your training focus for today.
            Each workout is optimized for your {selectedGoal} goal.
          </p>
        </motion.div>

        {/* Workout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10">
          {workoutCategories.map((workout, index) => (
            <WorkoutCard
              key={workout.category}
              category={workout.category}
              title={workout.title}
              description={workout.description}
              muscleHighlight={workout.muscleHighlight}
              isSelected={selectedWorkout === workout.category}
              onClick={() => setSelectedWorkout(workout.category)}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Continue Button */}
        <AnimatePresence>
          {selectedWorkout && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex justify-center"
            >
              <Button
                variant="energy"
                size="xl"
                onClick={handleContinue}
                className="group"
              >
                View Exercises
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Workouts;

import { Exercise, WorkoutCategory, FitnessGoal } from '@/types/fitness';

export const exercisesByCategory: Record<WorkoutCategory, Exercise[]> = {
  'full-body': [
    { id: '1', name: 'Burpees', sets: 3, reps: '15', difficulty: 'intermediate', muscleGroup: 'Full Body', description: 'Explosive full-body exercise combining squat, plank, and jump' },
    { id: '2', name: 'Mountain Climbers', sets: 3, reps: '30 sec', difficulty: 'beginner', muscleGroup: 'Core & Cardio', description: 'Dynamic cardio exercise targeting core and legs' },
    { id: '3', name: 'Jump Squats', sets: 4, reps: '12', difficulty: 'intermediate', muscleGroup: 'Legs & Glutes', description: 'Explosive squat variation for power' },
    { id: '4', name: 'Push-up to Plank', sets: 3, reps: '10', difficulty: 'intermediate', muscleGroup: 'Upper Body', description: 'Combination exercise for chest and core' },
    { id: '5', name: 'Kettlebell Swings', sets: 4, reps: '15', difficulty: 'intermediate', muscleGroup: 'Full Body', description: 'Hip-hinge movement for posterior chain' },
  ],
  'lower-body': [
    { id: '6', name: 'Barbell Squats', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Quads & Glutes', description: 'Fundamental leg exercise for strength' },
    { id: '7', name: 'Romanian Deadlifts', sets: 4, reps: '12', difficulty: 'intermediate', muscleGroup: 'Hamstrings', description: 'Hamstring-focused hip hinge movement' },
    { id: '8', name: 'Walking Lunges', sets: 3, reps: '20 steps', difficulty: 'beginner', muscleGroup: 'Legs', description: 'Unilateral leg exercise for balance' },
    { id: '9', name: 'Leg Press', sets: 4, reps: '12', difficulty: 'beginner', muscleGroup: 'Quads', description: 'Machine exercise for quad development' },
    { id: '10', name: 'Calf Raises', sets: 4, reps: '15', difficulty: 'beginner', muscleGroup: 'Calves', description: 'Isolation exercise for calf muscles' },
  ],
  'shoulder': [
    { id: '11', name: 'Overhead Press', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Shoulders', description: 'Compound pressing movement for delts' },
    { id: '12', name: 'Lateral Raises', sets: 3, reps: '15', difficulty: 'beginner', muscleGroup: 'Side Delts', description: 'Isolation for lateral deltoid' },
    { id: '13', name: 'Front Raises', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Front Delts', description: 'Targeting front shoulder' },
    { id: '14', name: 'Face Pulls', sets: 3, reps: '15', difficulty: 'beginner', muscleGroup: 'Rear Delts', description: 'Rear delt and rotator cuff exercise' },
    { id: '15', name: 'Arnold Press', sets: 3, reps: '12', difficulty: 'intermediate', muscleGroup: 'Shoulders', description: 'Rotational shoulder press variation' },
  ],
  'chest': [
    { id: '16', name: 'Bench Press', sets: 4, reps: '8', difficulty: 'intermediate', muscleGroup: 'Chest', description: 'Primary chest compound exercise' },
    { id: '17', name: 'Incline Dumbbell Press', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Upper Chest', description: 'Upper chest focused pressing' },
    { id: '18', name: 'Cable Flyes', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Chest', description: 'Isolation for chest stretch and squeeze' },
    { id: '19', name: 'Push-ups', sets: 3, reps: '20', difficulty: 'beginner', muscleGroup: 'Chest & Triceps', description: 'Classic bodyweight chest exercise' },
    { id: '20', name: 'Dips', sets: 3, reps: '12', difficulty: 'intermediate', muscleGroup: 'Lower Chest', description: 'Lower chest and triceps' },
  ],
  'abs': [
    { id: '21', name: 'Plank', sets: 3, reps: '60 sec', difficulty: 'beginner', muscleGroup: 'Core', description: 'Isometric core stabilization' },
    { id: '22', name: 'Bicycle Crunches', sets: 3, reps: '20', difficulty: 'beginner', muscleGroup: 'Obliques', description: 'Rotational ab exercise' },
    { id: '23', name: 'Hanging Leg Raises', sets: 3, reps: '12', difficulty: 'advanced', muscleGroup: 'Lower Abs', description: 'Advanced lower ab exercise' },
    { id: '24', name: 'Russian Twists', sets: 3, reps: '20', difficulty: 'intermediate', muscleGroup: 'Obliques', description: 'Rotational core exercise' },
    { id: '25', name: 'Ab Wheel Rollouts', sets: 3, reps: '10', difficulty: 'advanced', muscleGroup: 'Core', description: 'Full core engagement exercise' },
  ],
  'back': [
    { id: '26', name: 'Deadlifts', sets: 4, reps: '6', difficulty: 'advanced', muscleGroup: 'Back & Legs', description: 'King of compound exercises' },
    { id: '27', name: 'Pull-ups', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Lats', description: 'Vertical pulling movement' },
    { id: '28', name: 'Barbell Rows', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Back', description: 'Horizontal pulling for back thickness' },
    { id: '29', name: 'Lat Pulldowns', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Lats', description: 'Machine variation of pull-ups' },
    { id: '30', name: 'Seated Cable Rows', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Mid Back', description: 'Horizontal pulling for mid back' },
  ],
  'legs': [
    { id: '31', name: 'Front Squats', sets: 4, reps: '10', difficulty: 'advanced', muscleGroup: 'Quads', description: 'Quad-dominant squat variation' },
    { id: '32', name: 'Leg Curls', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Hamstrings', description: 'Hamstring isolation exercise' },
    { id: '33', name: 'Leg Extensions', sets: 3, reps: '15', difficulty: 'beginner', muscleGroup: 'Quads', description: 'Quad isolation exercise' },
    { id: '34', name: 'Bulgarian Split Squats', sets: 3, reps: '10 each', difficulty: 'intermediate', muscleGroup: 'Legs', description: 'Single-leg squat variation' },
    { id: '35', name: 'Hip Thrusts', sets: 4, reps: '12', difficulty: 'intermediate', muscleGroup: 'Glutes', description: 'Primary glute builder' },
  ],
};

export const getExercisesForGoal = (category: WorkoutCategory, goal: FitnessGoal): Exercise[] => {
  const exercises = exercisesByCategory[category];
  
  // Adjust sets/reps based on goal
  return exercises.map(exercise => {
    switch (goal) {
      case 'bulk':
        return { ...exercise, sets: exercise.sets + 1, reps: adjustRepsForBulk(exercise.reps) };
      case 'cut':
        return { ...exercise, sets: exercise.sets, reps: adjustRepsForCut(exercise.reps) };
      case 'weight-loss':
        return { ...exercise, sets: exercise.sets - 1 > 0 ? exercise.sets - 1 : 2, reps: adjustRepsForWeightLoss(exercise.reps) };
      default:
        return exercise;
    }
  });
};

const adjustRepsForBulk = (reps: string): string => {
  const num = parseInt(reps);
  if (!isNaN(num)) return `${Math.max(6, num - 2)}-${num}`;
  return reps;
};

const adjustRepsForCut = (reps: string): string => {
  const num = parseInt(reps);
  if (!isNaN(num)) return `${num + 3}`;
  return reps;
};

const adjustRepsForWeightLoss = (reps: string): string => {
  const num = parseInt(reps);
  if (!isNaN(num)) return `${num + 5}`;
  return reps;
};

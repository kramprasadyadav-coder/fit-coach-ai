import { Exercise, WorkoutCategory, FitnessGoal } from '@/types/fitness';

// Video URLs for exercise demonstrations
const exerciseVideos: Record<string, string> = {
  'burpees': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-burpee-front.mp4',
  'mountain-climbers': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-mountain-climber-front.mp4',
  'barbell-squats': 'https://media.musclewiki.com/media/uploads/videos/branded/male-barbell-squat-front.mp4',
  'romanian-deadlifts': 'https://media.musclewiki.com/media/uploads/videos/branded/male-barbell-romanian-deadlift-side.mp4',
  'walking-lunges': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-lunge-side.mp4',
  'leg-press': 'https://media.musclewiki.com/media/uploads/videos/branded/male-machine-leg-press-side.mp4',
  'calf-raises': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-calf-raise-side.mp4',
  'overhead-press': 'https://media.musclewiki.com/media/uploads/videos/branded/male-dumbbell-overhead-press-front.mp4',
  'lateral-raises': 'https://media.musclewiki.com/media/uploads/videos/branded/male-dumbbell-lateral-raise-front.mp4',
  'front-raises': 'https://media.musclewiki.com/media/uploads/videos/branded/male-dumbbell-front-raise-side.mp4',
  'face-pulls': 'https://media.musclewiki.com/media/uploads/videos/branded/male-cable-face-pull-side.mp4',
  'arnold-press': 'https://media.musclewiki.com/media/uploads/videos/branded/male-dumbbell-arnold-press-front.mp4',
  'bench-press': 'https://media.musclewiki.com/media/uploads/videos/branded/male-barbell-bench-press-side.mp4',
  'incline-dumbbell-press': 'https://media.musclewiki.com/media/uploads/videos/branded/male-dumbbell-incline-bench-press-side.mp4',
  'cable-flyes': 'https://media.musclewiki.com/media/uploads/videos/branded/male-cable-chest-fly-front.mp4',
  'push-ups': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-push-up-side.mp4',
  'dips': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-tricep-dip-side.mp4',
  'plank': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-front-plank-side.mp4',
  'bicycle-crunches': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-bicycle-crunch-front.mp4',
  'hanging-leg-raises': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-hanging-knee-raise-front.mp4',
  'russian-twists': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-russian-twist-front.mp4',
  'ab-wheel-rollouts': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-ab-wheel-side.mp4',
  'deadlifts': 'https://media.musclewiki.com/media/uploads/videos/branded/male-barbell-deadlift-side.mp4',
  'pull-ups': 'https://media.musclewiki.com/media/uploads/videos/branded/male-bodyweight-pull-up-front.mp4',
  'barbell-rows': 'https://media.musclewiki.com/media/uploads/videos/branded/male-barbell-bent-over-row-side.mp4',
  'lat-pulldowns': 'https://media.musclewiki.com/media/uploads/videos/branded/male-cable-lat-pulldown-front.mp4',
  'seated-cable-rows': 'https://media.musclewiki.com/media/uploads/videos/branded/male-cable-seated-row-side.mp4',
  'front-squats': 'https://media.musclewiki.com/media/uploads/videos/branded/male-barbell-front-squat-side.mp4',
  'leg-curls': 'https://media.musclewiki.com/media/uploads/videos/branded/male-machine-lying-leg-curl-side.mp4',
  'leg-extensions': 'https://media.musclewiki.com/media/uploads/videos/branded/male-machine-leg-extension-side.mp4',
  'bulgarian-split-squats': 'https://media.musclewiki.com/media/uploads/videos/branded/male-dumbbell-bulgarian-split-squat-side.mp4',
  'hip-thrusts': 'https://media.musclewiki.com/media/uploads/videos/branded/male-barbell-hip-thrust-side.mp4',
};

// GIF fallback URLs from ExerciseDB dataset
const exerciseGifs: Record<string, string> = {
  'burpees': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/3294.gif',
  'mountain-climbers': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0662.gif',
  'jump-squats': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0514.gif',
  'push-up-to-plank': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/3638.gif',
  'kettlebell-swings': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0538.gif',
  'barbell-squats': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0043.gif',
  'romanian-deadlifts': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0085.gif',
  'walking-lunges': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/1460.gif',
  'leg-press': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0573.gif',
  'calf-raises': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/1368.gif',
  'overhead-press': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0237.gif',
  'lateral-raises': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0234.gif',
  'front-raises': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0310.gif',
  'face-pulls': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0993.gif',
  'arnold-press': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0209.gif',
  'bench-press': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0025.gif',
  'incline-dumbbell-press': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0314.gif',
  'cable-flyes': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0160.gif',
  'push-ups': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0662.gif',
  'dips': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0716.gif',
  'plank': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/3327.gif',
  'bicycle-crunches': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0003.gif',
  'hanging-leg-raises': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0472.gif',
  'russian-twists': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/2333.gif',
  'ab-wheel-rollouts': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0050.gif',
  'deadlifts': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0032.gif',
  'pull-ups': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0651.gif',
  'barbell-rows': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0027.gif',
  'lat-pulldowns': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0015.gif',
  'seated-cable-rows': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0861.gif',
  'front-squats': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0039.gif',
  'leg-curls': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0576.gif',
  'leg-extensions': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/0585.gif',
  'bulgarian-split-squats': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/1434.gif',
  'hip-thrusts': 'https://raw.githubusercontent.com/omercotkd/exercises-gifs/main/assets/1418.gif',
};

const getVideoUrl = (name: string): string | undefined => {
  const key = name.toLowerCase().replace(/\s+/g, '-');
  return exerciseVideos[key];
};

const getGifUrl = (name: string): string | undefined => {
  const key = name.toLowerCase().replace(/\s+/g, '-');
  return exerciseGifs[key];
};

export const exercisesByCategory: Record<WorkoutCategory, Exercise[]> = {
  'full-body': [
    { id: '1', name: 'Burpees', sets: 3, reps: '15', difficulty: 'intermediate', muscleGroup: 'Full Body', description: 'Explosive full-body exercise combining squat, plank, and jump', videoUrl: getVideoUrl('Burpees'), gifUrl: getGifUrl('Burpees') },
    { id: '2', name: 'Mountain Climbers', sets: 3, reps: '30 sec', difficulty: 'beginner', muscleGroup: 'Core & Cardio', description: 'Dynamic cardio exercise targeting core and legs', videoUrl: getVideoUrl('Mountain Climbers'), gifUrl: getGifUrl('Mountain Climbers') },
    { id: '3', name: 'Jump Squats', sets: 4, reps: '12', difficulty: 'intermediate', muscleGroup: 'Legs & Glutes', description: 'Explosive squat variation for power', videoUrl: getVideoUrl('Jump Squats'), gifUrl: getGifUrl('Jump Squats') },
    { id: '4', name: 'Push-up to Plank', sets: 3, reps: '10', difficulty: 'intermediate', muscleGroup: 'Upper Body', description: 'Combination exercise for chest and core', videoUrl: getVideoUrl('Push-up to Plank'), gifUrl: getGifUrl('Push-up to Plank') },
    { id: '5', name: 'Kettlebell Swings', sets: 4, reps: '15', difficulty: 'intermediate', muscleGroup: 'Full Body', description: 'Hip-hinge movement for posterior chain', videoUrl: getVideoUrl('Kettlebell Swings'), gifUrl: getGifUrl('Kettlebell Swings') },
  ],
  'lower-body': [
    { id: '6', name: 'Barbell Squats', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Quads & Glutes', description: 'Fundamental leg exercise for strength', videoUrl: getVideoUrl('Barbell Squats'), gifUrl: getGifUrl('Barbell Squats') },
    { id: '7', name: 'Romanian Deadlifts', sets: 4, reps: '12', difficulty: 'intermediate', muscleGroup: 'Hamstrings', description: 'Hamstring-focused hip hinge movement', videoUrl: getVideoUrl('Romanian Deadlifts'), gifUrl: getGifUrl('Romanian Deadlifts') },
    { id: '8', name: 'Walking Lunges', sets: 3, reps: '20 steps', difficulty: 'beginner', muscleGroup: 'Legs', description: 'Unilateral leg exercise for balance', videoUrl: getVideoUrl('Walking Lunges'), gifUrl: getGifUrl('Walking Lunges') },
    { id: '9', name: 'Leg Press', sets: 4, reps: '12', difficulty: 'beginner', muscleGroup: 'Quads', description: 'Machine exercise for quad development', videoUrl: getVideoUrl('Leg Press'), gifUrl: getGifUrl('Leg Press') },
    { id: '10', name: 'Calf Raises', sets: 4, reps: '15', difficulty: 'beginner', muscleGroup: 'Calves', description: 'Isolation exercise for calf muscles', videoUrl: getVideoUrl('Calf Raises'), gifUrl: getGifUrl('Calf Raises') },
  ],
  'shoulder': [
    { id: '11', name: 'Overhead Press', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Shoulders', description: 'Compound pressing movement for delts', videoUrl: getVideoUrl('Overhead Press'), gifUrl: getGifUrl('Overhead Press') },
    { id: '12', name: 'Lateral Raises', sets: 3, reps: '15', difficulty: 'beginner', muscleGroup: 'Side Delts', description: 'Isolation for lateral deltoid', videoUrl: getVideoUrl('Lateral Raises'), gifUrl: getGifUrl('Lateral Raises') },
    { id: '13', name: 'Front Raises', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Front Delts', description: 'Targeting front shoulder', videoUrl: getVideoUrl('Front Raises'), gifUrl: getGifUrl('Front Raises') },
    { id: '14', name: 'Face Pulls', sets: 3, reps: '15', difficulty: 'beginner', muscleGroup: 'Rear Delts', description: 'Rear delt and rotator cuff exercise', videoUrl: getVideoUrl('Face Pulls'), gifUrl: getGifUrl('Face Pulls') },
    { id: '15', name: 'Arnold Press', sets: 3, reps: '12', difficulty: 'intermediate', muscleGroup: 'Shoulders', description: 'Rotational shoulder press variation', videoUrl: getVideoUrl('Arnold Press'), gifUrl: getGifUrl('Arnold Press') },
  ],
  'chest': [
    { id: '16', name: 'Bench Press', sets: 4, reps: '8', difficulty: 'intermediate', muscleGroup: 'Chest', description: 'Primary chest compound exercise', videoUrl: getVideoUrl('Bench Press'), gifUrl: getGifUrl('Bench Press') },
    { id: '17', name: 'Incline Dumbbell Press', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Upper Chest', description: 'Upper chest focused pressing', videoUrl: getVideoUrl('Incline Dumbbell Press'), gifUrl: getGifUrl('Incline Dumbbell Press') },
    { id: '18', name: 'Cable Flyes', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Chest', description: 'Isolation for chest stretch and squeeze', videoUrl: getVideoUrl('Cable Flyes'), gifUrl: getGifUrl('Cable Flyes') },
    { id: '19', name: 'Push-ups', sets: 3, reps: '20', difficulty: 'beginner', muscleGroup: 'Chest & Triceps', description: 'Classic bodyweight chest exercise', videoUrl: getVideoUrl('Push-ups'), gifUrl: getGifUrl('Push-ups') },
    { id: '20', name: 'Dips', sets: 3, reps: '12', difficulty: 'intermediate', muscleGroup: 'Lower Chest', description: 'Lower chest and triceps', videoUrl: getVideoUrl('Dips'), gifUrl: getGifUrl('Dips') },
  ],
  'abs': [
    { id: '21', name: 'Plank', sets: 3, reps: '60 sec', difficulty: 'beginner', muscleGroup: 'Core', description: 'Isometric core stabilization', videoUrl: getVideoUrl('Plank'), gifUrl: getGifUrl('Plank') },
    { id: '22', name: 'Bicycle Crunches', sets: 3, reps: '20', difficulty: 'beginner', muscleGroup: 'Obliques', description: 'Rotational ab exercise', videoUrl: getVideoUrl('Bicycle Crunches'), gifUrl: getGifUrl('Bicycle Crunches') },
    { id: '23', name: 'Hanging Leg Raises', sets: 3, reps: '12', difficulty: 'advanced', muscleGroup: 'Lower Abs', description: 'Advanced lower ab exercise', videoUrl: getVideoUrl('Hanging Leg Raises'), gifUrl: getGifUrl('Hanging Leg Raises') },
    { id: '24', name: 'Russian Twists', sets: 3, reps: '20', difficulty: 'intermediate', muscleGroup: 'Obliques', description: 'Rotational core exercise', videoUrl: getVideoUrl('Russian Twists'), gifUrl: getGifUrl('Russian Twists') },
    { id: '25', name: 'Ab Wheel Rollouts', sets: 3, reps: '10', difficulty: 'advanced', muscleGroup: 'Core', description: 'Full core engagement exercise', videoUrl: getVideoUrl('Ab Wheel Rollouts'), gifUrl: getGifUrl('Ab Wheel Rollouts') },
  ],
  'back': [
    { id: '26', name: 'Deadlifts', sets: 4, reps: '6', difficulty: 'advanced', muscleGroup: 'Back & Legs', description: 'King of compound exercises', videoUrl: getVideoUrl('Deadlifts'), gifUrl: getGifUrl('Deadlifts') },
    { id: '27', name: 'Pull-ups', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Lats', description: 'Vertical pulling movement', videoUrl: getVideoUrl('Pull-ups'), gifUrl: getGifUrl('Pull-ups') },
    { id: '28', name: 'Barbell Rows', sets: 4, reps: '10', difficulty: 'intermediate', muscleGroup: 'Back', description: 'Horizontal pulling for back thickness', videoUrl: getVideoUrl('Barbell Rows'), gifUrl: getGifUrl('Barbell Rows') },
    { id: '29', name: 'Lat Pulldowns', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Lats', description: 'Machine variation of pull-ups', videoUrl: getVideoUrl('Lat Pulldowns'), gifUrl: getGifUrl('Lat Pulldowns') },
    { id: '30', name: 'Seated Cable Rows', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Mid Back', description: 'Horizontal pulling for mid back', videoUrl: getVideoUrl('Seated Cable Rows'), gifUrl: getGifUrl('Seated Cable Rows') },
  ],
  'legs': [
    { id: '31', name: 'Front Squats', sets: 4, reps: '10', difficulty: 'advanced', muscleGroup: 'Quads', description: 'Quad-dominant squat variation', videoUrl: getVideoUrl('Front Squats'), gifUrl: getGifUrl('Front Squats') },
    { id: '32', name: 'Leg Curls', sets: 3, reps: '12', difficulty: 'beginner', muscleGroup: 'Hamstrings', description: 'Hamstring isolation exercise', videoUrl: getVideoUrl('Leg Curls'), gifUrl: getGifUrl('Leg Curls') },
    { id: '33', name: 'Leg Extensions', sets: 3, reps: '15', difficulty: 'beginner', muscleGroup: 'Quads', description: 'Quad isolation exercise', videoUrl: getVideoUrl('Leg Extensions'), gifUrl: getGifUrl('Leg Extensions') },
    { id: '34', name: 'Bulgarian Split Squats', sets: 3, reps: '10 each', difficulty: 'intermediate', muscleGroup: 'Legs', description: 'Single-leg squat variation', videoUrl: getVideoUrl('Bulgarian Split Squats'), gifUrl: getGifUrl('Bulgarian Split Squats') },
    { id: '35', name: 'Hip Thrusts', sets: 4, reps: '12', difficulty: 'intermediate', muscleGroup: 'Glutes', description: 'Primary glute builder', videoUrl: getVideoUrl('Hip Thrusts'), gifUrl: getGifUrl('Hip Thrusts') },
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

export type FitnessGoal = 'bulk' | 'cut' | 'weight-loss';

export type WorkoutCategory = 
  | 'full-body' 
  | 'lower-body' 
  | 'shoulder' 
  | 'chest' 
  | 'abs' 
  | 'back' 
  | 'legs';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  difficulty: DifficultyLevel;
  muscleGroup: string;
  description: string;
  videoUrl?: string;
  gifUrl?: string;
}

export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  snacks: Meal;
  dinner: Meal;
  macros: MacroRatio;
}

export interface Meal {
  name: string;
  description: string;
  calories: number;
  items: string[];
}

export interface MacroRatio {
  protein: number;
  carbs: number;
  fats: number;
}

export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // in cm
  weight: number; // in kg
  goal: FitnessGoal;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  personalityTraits: PersonalityTraits;
}

export interface PersonalityTraits {
  motivation: 'low' | 'medium' | 'high';
  discipline: 'low' | 'medium' | 'high';
  stressLevel: 'low' | 'medium' | 'high';
  workoutPreference: 'morning' | 'afternoon' | 'evening';
}

export interface BMIResult {
  value: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
  description: string;
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FitnessGoal, WorkoutCategory, UserProfile } from '@/types/fitness';

interface FitnessState {
  selectedGoal: FitnessGoal | null;
  selectedWorkout: WorkoutCategory | null;
  userProfile: UserProfile | null;
  onboardingComplete: boolean;
  
  setSelectedGoal: (goal: FitnessGoal) => void;
  setSelectedWorkout: (workout: WorkoutCategory) => void;
  setUserProfile: (profile: UserProfile) => void;
  setOnboardingComplete: (complete: boolean) => void;
  resetSelections: () => void;
}

export const useFitnessStore = create<FitnessState>()(
  persist(
    (set) => ({
      selectedGoal: null,
      selectedWorkout: null,
      userProfile: null,
      onboardingComplete: false,

      setSelectedGoal: (goal) => set({ selectedGoal: goal }),
      setSelectedWorkout: (workout) => set({ selectedWorkout: workout }),
      setUserProfile: (profile) => set({ userProfile: profile }),
      setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),
      resetSelections: () => set({ selectedGoal: null, selectedWorkout: null }),
    }),
    {
      name: 'fitness-store',
    }
  )
);

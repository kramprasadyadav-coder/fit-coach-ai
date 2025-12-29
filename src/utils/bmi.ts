import { BMIResult } from '@/types/fitness';

export const calculateBMI = (weight: number, height: number): BMIResult => {
  // height in cm, weight in kg
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  const roundedBMI = Math.round(bmi * 10) / 10;

  let category: BMIResult['category'];
  let description: string;

  if (bmi < 18.5) {
    category = 'underweight';
    description = 'You are underweight. Consider increasing your caloric intake with nutrient-dense foods and strength training to build healthy muscle mass.';
  } else if (bmi < 25) {
    category = 'normal';
    description = 'Great job! You are in a healthy weight range. Focus on maintaining your current lifestyle with balanced nutrition and regular exercise.';
  } else if (bmi < 30) {
    category = 'overweight';
    description = 'You are slightly overweight. A combination of cardio exercise and a calorie-controlled diet can help you reach a healthier weight.';
  } else {
    category = 'obese';
    description = 'Your BMI indicates obesity. We recommend consulting a healthcare provider and starting with low-impact exercises along with dietary changes.';
  }

  return { value: roundedBMI, category, description };
};

export const getBMIColor = (category: BMIResult['category']): string => {
  switch (category) {
    case 'underweight':
      return 'text-burn';
    case 'normal':
      return 'text-success';
    case 'overweight':
      return 'text-burn';
    case 'obese':
      return 'text-destructive';
  }
};

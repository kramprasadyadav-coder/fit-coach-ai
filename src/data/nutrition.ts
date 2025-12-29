import { MealPlan, FitnessGoal } from '@/types/fitness';

export const mealPlansByGoal: Record<FitnessGoal, MealPlan> = {
  bulk: {
    breakfast: {
      name: 'Power Breakfast',
      description: 'High-protein, calorie-dense morning fuel',
      calories: 800,
      items: [
        '4 whole eggs scrambled',
        '2 slices whole grain toast with avocado',
        'Greek yogurt with granola and berries',
        'Glass of whole milk',
      ],
    },
    lunch: {
      name: 'Muscle Builder Lunch',
      description: 'Protein-packed mid-day meal',
      calories: 900,
      items: [
        '8oz grilled chicken breast',
        'Large serving of brown rice',
        'Steamed broccoli and carrots',
        'Side of hummus with pita',
      ],
    },
    snacks: {
      name: 'Gains Snacks',
      description: 'Calorie surplus boosters',
      calories: 500,
      items: [
        'Protein shake with banana and peanut butter',
        'Handful of mixed nuts',
        'Trail mix with dark chocolate',
      ],
    },
    dinner: {
      name: 'Recovery Dinner',
      description: 'Protein and carb refuel',
      calories: 850,
      items: [
        '10oz salmon or steak',
        'Sweet potato with butter',
        'Mixed green salad with olive oil',
        'Quinoa or pasta side',
      ],
    },
    macros: { protein: 35, carbs: 45, fats: 20 },
  },
  cut: {
    breakfast: {
      name: 'Lean Start',
      description: 'High-protein, moderate carb breakfast',
      calories: 450,
      items: [
        '4 egg whites + 1 whole egg omelette',
        'Spinach and tomatoes',
        'Half cup of oatmeal',
        'Black coffee or green tea',
      ],
    },
    lunch: {
      name: 'Shredded Lunch',
      description: 'Lean protein with vegetables',
      calories: 500,
      items: [
        '6oz grilled chicken or turkey breast',
        'Large mixed salad with lemon dressing',
        'Half cup brown rice or quinoa',
        'Steamed asparagus',
      ],
    },
    snacks: {
      name: 'Cut Snacks',
      description: 'Low-calorie, high-protein options',
      calories: 250,
      items: [
        'Protein shake with water',
        'Celery with almond butter',
        'Hard-boiled eggs',
      ],
    },
    dinner: {
      name: 'Lean Dinner',
      description: 'Protein-focused evening meal',
      calories: 450,
      items: [
        '6oz white fish or lean beef',
        'Grilled vegetables',
        'Small sweet potato',
        'Side of cottage cheese',
      ],
    },
    macros: { protein: 45, carbs: 30, fats: 25 },
  },
  'weight-loss': {
    breakfast: {
      name: 'Light Morning',
      description: 'Low-calorie, nutrient-dense start',
      calories: 350,
      items: [
        '2 eggs scrambled',
        'Whole grain toast',
        'Fresh fruit cup',
        'Green tea',
      ],
    },
    lunch: {
      name: 'Balanced Midday',
      description: 'Filling, low-calorie lunch',
      calories: 400,
      items: [
        '4oz grilled chicken',
        'Large mixed green salad',
        'Light vinaigrette dressing',
        'Cup of vegetable soup',
      ],
    },
    snacks: {
      name: 'Light Snacks',
      description: 'Healthy, portion-controlled options',
      calories: 150,
      items: [
        'Apple with cinnamon',
        'Carrot and cucumber sticks',
        'Small handful of almonds',
      ],
    },
    dinner: {
      name: 'Light Dinner',
      description: 'Low-carb evening meal',
      calories: 400,
      items: [
        '5oz grilled fish',
        'Roasted vegetables',
        'Side salad',
        'Herbal tea',
      ],
    },
    macros: { protein: 40, carbs: 35, fats: 25 },
  },
};

export const hydrationTips = [
  'Drink at least 8-10 glasses of water daily',
  'Start your day with a glass of warm lemon water',
  'Drink water 30 minutes before meals',
  'Carry a water bottle with you everywhere',
  'Reduce sugary drinks and sodas',
];

export const getCalorieTarget = (goal: FitnessGoal): { min: number; max: number } => {
  switch (goal) {
    case 'bulk':
      return { min: 2800, max: 3500 };
    case 'cut':
      return { min: 1600, max: 2200 };
    case 'weight-loss':
      return { min: 1200, max: 1800 };
  }
};

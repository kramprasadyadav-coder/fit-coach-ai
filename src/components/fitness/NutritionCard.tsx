import { motion } from 'framer-motion';
import { Meal, MacroRatio } from '@/types/fitness';
import { Card } from '@/components/ui/card';
import { Flame, Apple, Beef, Droplet } from 'lucide-react';

interface MealCardProps {
  meal: Meal;
  mealType: string;
  delay?: number;
}

export const MealCard = ({ meal, mealType, delay = 0 }: MealCardProps) => {
  const mealIcons: Record<string, React.ReactNode> = {
    Breakfast: '🌅',
    Lunch: '☀️',
    Snacks: '🥜',
    Dinner: '🌙',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card variant="glass" className="p-6 h-full hover:border-energy/30 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">{mealIcons[mealType] || '🍽️'}</span>
          <div>
            <h4 className="font-bold text-foreground">{mealType}</h4>
            <p className="text-sm text-muted-foreground">{meal.name}</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5 text-burn">
            <Flame className="w-4 h-4" />
            <span className="font-bold">{meal.calories}</span>
            <span className="text-xs text-muted-foreground">cal</span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">{meal.description}</p>
        
        <ul className="space-y-2">
          {meal.items.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.1 * index }}
              className="flex items-center gap-2 text-sm text-foreground/90"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-energy" />
              {item}
            </motion.li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
};

interface MacroChartProps {
  macros: MacroRatio;
}

export const MacroChart = ({ macros }: MacroChartProps) => {
  return (
    <Card variant="glass" className="p-6">
      <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
        <Apple className="w-5 h-5 text-energy" />
        Daily Macro Split
      </h4>
      
      <div className="space-y-4">
        <MacroBar label="Protein" value={macros.protein} color="bg-energy" icon={<Beef className="w-4 h-4" />} />
        <MacroBar label="Carbs" value={macros.carbs} color="bg-burn" icon={<Apple className="w-4 h-4" />} />
        <MacroBar label="Fats" value={macros.fats} color="bg-power" icon={<Droplet className="w-4 h-4" />} />
      </div>
    </Card>
  );
};

interface MacroBarProps {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}

const MacroBar = ({ label, value, color, icon }: MacroBarProps) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2 text-sm text-foreground">
          {icon}
          {label}
        </div>
        <span className="text-sm font-bold text-foreground">{value}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${color} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

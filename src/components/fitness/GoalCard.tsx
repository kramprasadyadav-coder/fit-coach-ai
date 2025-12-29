import { motion } from 'framer-motion';
import { FitnessGoal } from '@/types/fitness';
import { Card } from '@/components/ui/card';
import { Dumbbell, Scissors, Scale } from 'lucide-react';

interface GoalCardProps {
  goal: FitnessGoal;
  title: string;
  tagline: string;
  icon: 'bulk' | 'cut' | 'weight-loss';
  isSelected: boolean;
  onClick: () => void;
}

const iconMap = {
  bulk: Dumbbell,
  cut: Scissors,
  'weight-loss': Scale,
};

const colorMap = {
  bulk: 'energy',
  cut: 'power',
  'weight-loss': 'burn',
} as const;

export const GoalCard = ({ goal, title, tagline, icon, isSelected, onClick }: GoalCardProps) => {
  const Icon = iconMap[icon];
  const color = colorMap[goal];

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        variant={color}
        onClick={onClick}
        className={`cursor-pointer p-8 h-full relative overflow-hidden group ${
          isSelected ? `glow-${color} border-${color}` : ''
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
          <motion.div
            className={`p-4 rounded-2xl bg-${color}/20`}
            animate={isSelected ? { scale: [1, 1.1, 1] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Icon className={`w-12 h-12 text-${color}`} />
          </motion.div>
          
          <h3 className="text-2xl font-bold text-foreground">{title}</h3>
          <p className="text-muted-foreground text-sm">{tagline}</p>
          
          {isSelected && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`absolute top-4 right-4 w-6 h-6 rounded-full bg-${color} flex items-center justify-center`}
            >
              <span className="text-primary-foreground text-xs">✓</span>
            </motion.div>
          )}
        </div>
        
        <div className="shimmer absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Card>
    </motion.div>
  );
};

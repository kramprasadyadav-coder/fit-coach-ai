import { motion } from 'framer-motion';
import { WorkoutCategory } from '@/types/fitness';
import { Card } from '@/components/ui/card';
import { 
  User, 
  Target, 
  Heart, 
  Zap, 
  Activity,
  Layers,
  ArrowUpCircle
} from 'lucide-react';

interface WorkoutCardProps {
  category: WorkoutCategory;
  title: string;
  description: string;
  muscleHighlight: string;
  isSelected: boolean;
  onClick: () => void;
  delay?: number;
}

const categoryIcons: Record<WorkoutCategory, React.ElementType> = {
  'full-body': User,
  'lower-body': Target,
  'shoulder': ArrowUpCircle,
  'chest': Heart,
  'abs': Layers,
  'back': Zap,
  'legs': Activity,
};

export const WorkoutCard = ({ 
  category, 
  title, 
  description, 
  muscleHighlight, 
  isSelected, 
  onClick,
  delay = 0 
}: WorkoutCardProps) => {
  const Icon = categoryIcons[category];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        variant="glass"
        onClick={onClick}
        className={`cursor-pointer p-6 h-full relative overflow-hidden group transition-all duration-300 ${
          isSelected 
            ? 'border-energy glow-energy' 
            : 'hover:border-energy/50'
        }`}
      >
        <div className="flex items-start gap-4">
          <motion.div
            className="p-3 rounded-xl bg-energy/20 shrink-0"
            animate={isSelected ? { rotate: [0, 10, -10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <Icon className="w-8 h-8 text-energy" />
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{description}</p>
            <div className="inline-flex px-3 py-1 rounded-full bg-energy/10 text-energy text-xs font-medium">
              {muscleHighlight}
            </div>
          </div>
        </div>
        
        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 w-6 h-6 rounded-full bg-energy flex items-center justify-center"
          >
            <span className="text-primary-foreground text-xs">✓</span>
          </motion.div>
        )}
      </Card>
    </motion.div>
  );
};

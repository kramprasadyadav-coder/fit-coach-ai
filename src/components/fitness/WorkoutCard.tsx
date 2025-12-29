import { motion } from 'framer-motion';
import { WorkoutCategory } from '@/types/fitness';
import { Card } from '@/components/ui/card';

// Import workout images
import fullBodyImg from '@/assets/workouts/full-body.jpg';
import lowerBodyImg from '@/assets/workouts/lower-body.jpg';
import shoulderImg from '@/assets/workouts/shoulder.jpg';
import chestImg from '@/assets/workouts/chest.jpg';
import absImg from '@/assets/workouts/abs.jpg';
import backImg from '@/assets/workouts/back.jpg';
import legsImg from '@/assets/workouts/legs.jpg';

interface WorkoutCardProps {
  category: WorkoutCategory;
  title: string;
  description: string;
  muscleHighlight: string;
  isSelected: boolean;
  onClick: () => void;
  delay?: number;
}

const categoryImages: Record<WorkoutCategory, string> = {
  'full-body': fullBodyImg,
  'lower-body': lowerBodyImg,
  'shoulder': shoulderImg,
  'chest': chestImg,
  'abs': absImg,
  'back': backImg,
  'legs': legsImg,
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
  const image = categoryImages[category];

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
        className={`cursor-pointer h-full relative overflow-hidden group transition-all duration-300 ${
          isSelected 
            ? 'border-energy glow-energy' 
            : 'hover:border-energy/50'
        }`}
      >
        {/* Background Image */}
        <div className="relative h-40 md:h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
          
          {/* Selected Indicator */}
          {isSelected && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-energy flex items-center justify-center shadow-lg"
            >
              <span className="text-primary-foreground text-sm font-bold">✓</span>
            </motion.div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{description}</p>
          <div className="inline-flex px-3 py-1 rounded-full bg-energy/10 text-energy text-xs font-medium">
            {muscleHighlight}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

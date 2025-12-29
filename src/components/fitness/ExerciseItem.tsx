import { motion } from 'framer-motion';
import { Exercise, DifficultyLevel } from '@/types/fitness';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Repeat, BarChart3 } from 'lucide-react';

interface ExerciseItemProps {
  exercise: Exercise;
  index: number;
}

const difficultyColors: Record<DifficultyLevel, string> = {
  beginner: 'bg-success/20 text-success border-success/30',
  intermediate: 'bg-burn/20 text-burn border-burn/30',
  advanced: 'bg-power/20 text-power border-power/30',
};

export const ExerciseItem = ({ exercise, index }: ExerciseItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card variant="glass" className="p-5 hover:border-energy/30 transition-all duration-300">
        <div className="flex items-start gap-4">
          {/* Animated Avatar */}
          <motion.div
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-energy/30 to-power/20 flex items-center justify-center shrink-0"
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1
            }}
          >
            <span className="text-3xl">🏋️</span>
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h4 className="text-lg font-bold text-foreground">{exercise.name}</h4>
              <Badge className={`${difficultyColors[exercise.difficulty]} border`}>
                {exercise.difficulty}
              </Badge>
            </div>
            
            <p className="text-sm text-muted-foreground mb-3">{exercise.description}</p>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 text-energy">
                <Repeat className="w-4 h-4" />
                <span className="font-medium">{exercise.sets} sets</span>
              </div>
              <div className="flex items-center gap-1.5 text-power">
                <Activity className="w-4 h-4" />
                <span className="font-medium">{exercise.reps} reps</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <BarChart3 className="w-4 h-4" />
                <span>{exercise.muscleGroup}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

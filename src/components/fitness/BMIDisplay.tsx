import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { BMIResult } from '@/types/fitness';
import { getBMIColor } from '@/utils/bmi';
import { Activity, TrendingUp, Heart } from 'lucide-react';

interface BMIDisplayProps {
  bmi: BMIResult;
}

export const BMIDisplay = ({ bmi }: BMIDisplayProps) => {
  const colorClass = getBMIColor(bmi.category);
  
  const categoryPositions: Record<string, number> = {
    underweight: 15,
    normal: 40,
    overweight: 65,
    obese: 85,
  };

  return (
    <Card variant="glass" className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-energy/20">
          <Activity className="w-5 h-5 text-energy" />
        </div>
        <h4 className="font-bold text-foreground">Body Mass Index</h4>
      </div>
      
      <div className="flex items-center justify-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className={`text-5xl font-bold ${colorClass}`}
        >
          {bmi.value}
        </motion.div>
      </div>
      
      {/* BMI Scale */}
      <div className="relative h-3 rounded-full overflow-hidden mb-2">
        <div className="absolute inset-0 flex">
          <div className="flex-1 bg-burn/50" />
          <div className="flex-1 bg-success/50" />
          <div className="flex-1 bg-burn/50" />
          <div className="flex-1 bg-destructive/50" />
        </div>
        <motion.div
          className="absolute top-0 w-3 h-3 bg-foreground rounded-full border-2 border-background"
          initial={{ left: '0%' }}
          animate={{ left: `${categoryPositions[bmi.category]}%` }}
          transition={{ duration: 0.8 }}
          style={{ transform: 'translateX(-50%)' }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-muted-foreground mb-4">
        <span>Underweight</span>
        <span>Normal</span>
        <span>Overweight</span>
        <span>Obese</span>
      </div>
      
      <div className={`text-center px-4 py-3 rounded-xl bg-secondary/50`}>
        <span className={`font-semibold capitalize ${colorClass}`}>
          {bmi.category}
        </span>
      </div>
      
      <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
        {bmi.description}
      </p>
    </Card>
  );
};

interface HealthTipProps {
  tip: string;
  icon?: React.ReactNode;
}

export const HealthTip = ({ tip, icon }: HealthTipProps) => {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/30">
      <div className="p-1.5 rounded-lg bg-energy/20">
        {icon || <Heart className="w-4 h-4 text-energy" />}
      </div>
      <p className="text-sm text-foreground/80">{tip}</p>
    </div>
  );
};

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GoalCard } from '@/components/fitness/GoalCard';
import { Button } from '@/components/ui/button';
import { useFitnessStore } from '@/store/fitnessStore';
import { FitnessGoal } from '@/types/fitness';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-fitness.jpg';

const goals: { goal: FitnessGoal; title: string; tagline: string }[] = [
  {
    goal: 'bulk',
    title: 'Bulk Up',
    tagline: 'Build muscle mass and increase strength with progressive overload training',
  },
  {
    goal: 'cut',
    title: 'Get Shredded',
    tagline: 'Define your muscles and reveal your hard work with strategic fat burning',
  },
  {
    goal: 'weight-loss',
    title: 'Lose Weight',
    tagline: 'Transform your body with sustainable calorie deficit and cardio focus',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { selectedGoal, setSelectedGoal } = useFitnessStore();
  const [hoveredGoal, setHoveredGoal] = useState<FitnessGoal | null>(null);

  const handleContinue = () => {
    if (selectedGoal) {
      navigate('/workouts');
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Fitness background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-energy/10 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-power/10 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-energy/10 border border-energy/30 mb-6"
          >
            <Sparkles className="w-4 h-4 text-energy" />
            <span className="text-sm text-energy font-medium">AI-Powered Coaching</span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
            <span className="text-foreground">Your Personal</span>
            <br />
            <span className="text-gradient-energy">Fitness Coach</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Get personalized workout plans, nutrition guidance, and AI-powered coaching
            tailored to your body and goals.
          </p>
        </motion.div>

        {/* Goal Selection */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-xl md:text-2xl font-semibold text-center mb-8 text-foreground">
            What's your fitness goal?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {goals.map((item, index) => (
              <motion.div
                key={item.goal}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                onMouseEnter={() => setHoveredGoal(item.goal)}
                onMouseLeave={() => setHoveredGoal(null)}
              >
                <GoalCard
                  goal={item.goal}
                  title={item.title}
                  tagline={item.tagline}
                  icon={item.goal}
                  isSelected={selectedGoal === item.goal}
                  onClick={() => setSelectedGoal(item.goal)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Continue Button */}
        <AnimatePresence>
          {selectedGoal && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex justify-center mt-12"
            >
              <Button
                variant="energy"
                size="xl"
                onClick={handleContinue}
                className="group"
              >
                Continue to Workouts
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { label: 'AI Coach', value: '24/7' },
            { label: 'Workouts', value: '500+' },
            { label: 'Meal Plans', value: 'Custom' },
            { label: 'Progress', value: 'Tracked' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="text-center p-4 rounded-2xl bg-secondary/30 backdrop-blur-sm"
            >
              <div className="text-2xl md:text-3xl font-bold text-energy mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Home;

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Exercise, DifficultyLevel } from '@/types/fitness';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Repeat, BarChart3, Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface ExerciseItemProps {
  exercise: Exercise;
  index: number;
}

const difficultyColors: Record<DifficultyLevel, string> = {
  beginner: 'bg-success/20 text-success border-success/30',
  intermediate: 'bg-burn/20 text-burn border-burn/30',
  advanced: 'bg-power/20 text-power border-power/30',
};

const exerciseEmojis: Record<string, string> = {
  'Burpees': '🏃', 'Mountain Climbers': '⛰️', 'Jump Squats': '🦵',
  'Push-up to Plank': '💪', 'Kettlebell Swings': '🏋️',
  'Barbell Squats': '🏋️', 'Romanian Deadlifts': '🏋️‍♂️',
  'Walking Lunges': '🚶', 'Leg Press': '🦿', 'Calf Raises': '🦶',
  'Overhead Press': '🙆‍♂️', 'Lateral Raises': '💪',
  'Front Raises': '🤸', 'Face Pulls': '🏋️', 'Arnold Press': '💪',
  'Bench Press': '🏋️‍♂️', 'Incline Dumbbell Press': '🏋️',
  'Cable Flyes': '🦅', 'Push-ups': '💪', 'Dips': '🤸‍♂️',
  'Plank': '🧘', 'Bicycle Crunches': '🚴', 'Hanging Leg Raises': '🙆',
  'Russian Twists': '🔄', 'Ab Wheel Rollouts': '🎡',
  'Deadlifts': '🏋️‍♂️', 'Pull-ups': '💪', 'Barbell Rows': '🏋️',
  'Lat Pulldowns': '🦅', 'Seated Cable Rows': '🚣',
  'Front Squats': '🏋️', 'Leg Curls': '🦵', 'Leg Extensions': '🦿',
  'Bulgarian Split Squats': '🦵', 'Hip Thrusts': '🍑',
};

export const ExerciseItem = ({ exercise, index }: ExerciseItemProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [gifError, setGifError] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const emoji = exerciseEmojis[exercise.name] || '🏋️';
  const showVideo = exercise.videoUrl && !videoError;
  const showGif = !showVideo && exercise.gifUrl && !gifError;
  const showEmoji = !showVideo && !showGif;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card variant="glass" className="p-5 hover:border-energy/30 transition-all duration-300">
        <div className="flex flex-col md:flex-row items-start gap-4">
          <div className="relative w-full md:w-40 h-32 md:h-28 rounded-xl overflow-hidden shrink-0 bg-muted">
            {showVideo && (
              <>
                {!videoLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-energy/20 to-power/10 z-10">
                    <motion.div
                      className="w-8 h-8 border-2 border-energy/30 border-t-energy rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                )}
                <video
                  ref={videoRef}
                  src={exercise.videoUrl}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  onLoadedData={() => setVideoLoaded(true)}
                  onError={() => setVideoError(true)}
                />
                {videoLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                      <button onClick={togglePlay} className="p-1.5 rounded-full bg-background/80 hover:bg-background transition-colors">
                        {isPlaying ? <Pause className="w-3.5 h-3.5 text-foreground" /> : <Play className="w-3.5 h-3.5 text-foreground" />}
                      </button>
                      <button onClick={toggleMute} className="p-1.5 rounded-full bg-background/80 hover:bg-background transition-colors">
                        {isMuted ? <VolumeX className="w-3.5 h-3.5 text-foreground" /> : <Volume2 className="w-3.5 h-3.5 text-foreground" />}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
            {showGif && (
              <img
                src={exercise.gifUrl}
                alt={exercise.name}
                className="w-full h-full object-cover"
                onError={() => setGifError(true)}
              />
            )}
            {showEmoji && (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-energy/20 to-power/10">
                <motion.span 
                  className="text-4xl"
                  animate={{ scale: [1, 1.2, 1], y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
                >
                  {emoji}
                </motion.span>
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h4 className="text-lg font-bold text-foreground">{exercise.name}</h4>
              <Badge className={`${difficultyColors[exercise.difficulty]} border`}>
                {exercise.difficulty}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{exercise.description}</p>
            <div className="flex items-center gap-4 text-sm flex-wrap">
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

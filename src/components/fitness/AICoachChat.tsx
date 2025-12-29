import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  "What exercise suits me today?",
  "What should I eat tonight?",
  "Do I need rest today?",
  "How can I improve my endurance?",
];

// Simulated AI responses for demo (will be replaced with real AI)
const getAIResponse = (question: string): string => {
  const responses: Record<string, string> = {
    default: "I'm your AI fitness coach! I can help you with personalized workout plans, nutrition advice, and recovery guidance. What would you like to know?",
    exercise: "Based on your goals and current fitness level, I recommend starting with a moderate intensity workout today. Focus on compound movements like squats and push-ups. Remember to warm up for 5-10 minutes first!",
    eat: "For your goals, I suggest a balanced meal with lean protein (chicken or fish), complex carbs (brown rice or sweet potato), and plenty of vegetables. Stay hydrated and avoid processed foods before bed!",
    rest: "Recovery is crucial for muscle growth and preventing injury. Based on your recent activity, a light stretching session or yoga would be perfect today. Listen to your body - if you're feeling fatigued, take the day off!",
    endurance: "To improve endurance, incorporate interval training into your routine. Start with 30 seconds of high intensity followed by 1 minute of rest. Gradually decrease rest time as your fitness improves. Also, don't forget steady-state cardio 2-3 times per week!",
  };

  const lowerQ = question.toLowerCase();
  if (lowerQ.includes('exercise') || lowerQ.includes('workout')) return responses.exercise;
  if (lowerQ.includes('eat') || lowerQ.includes('food') || lowerQ.includes('nutrition')) return responses.eat;
  if (lowerQ.includes('rest') || lowerQ.includes('recovery')) return responses.rest;
  if (lowerQ.includes('endurance') || lowerQ.includes('cardio')) return responses.endurance;
  return responses.default;
};

export const AICoachChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hey there! 💪 I'm your AI Fitness Coach. I'm here to help you with personalized workout recommendations, nutrition advice, and recovery tips. Ask me anything about your fitness journey!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(userMessage.content),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <Card variant="glass" className="flex flex-col h-[600px] max-h-[80vh]">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center gap-3">
        <div className="p-2 rounded-xl bg-energy/20">
          <Bot className="w-6 h-6 text-energy" />
        </div>
        <div>
          <h3 className="font-bold text-foreground">AI Fitness Coach</h3>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Online & ready to help
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  message.role === 'assistant' ? 'bg-energy/20' : 'bg-power/20'
                }`}
              >
                {message.role === 'assistant' ? (
                  <Bot className="w-5 h-5 text-energy" />
                ) : (
                  <User className="w-5 h-5 text-power" />
                )}
              </div>
              <div
                className={`px-4 py-3 rounded-2xl max-w-[80%] ${
                  message.role === 'assistant'
                    ? 'bg-secondary text-foreground rounded-tl-sm'
                    : 'bg-energy text-primary-foreground rounded-tr-sm'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="p-2 rounded-xl bg-energy/20">
              <Bot className="w-5 h-5 text-energy" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-secondary rounded-tl-sm">
              <Loader2 className="w-5 h-5 text-muted-foreground animate-spin" />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Suggested questions
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedQuestion(question)}
                className="px-3 py-1.5 text-xs rounded-full bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-border">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your fitness coach..."
            className="flex-1 bg-secondary border-border focus:border-energy"
          />
          <Button type="submit" variant="energy" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </Card>
  );
};

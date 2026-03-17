import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { 
  Dumbbell,
  Clock,
  Flame,
  ChevronDown,
  Loader2
} from 'lucide-react';
import { workoutPlans } from '@/lib/fitness-data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Workout() {
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    } else if (!authLoading && user && !profile) {
      navigate('/onboarding');
    }
  }, [user, profile, authLoading, navigate]);

  if (authLoading || !profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const weeklyPlan = workoutPlans[profile.goal as keyof typeof workoutPlans];
  const today = new Date().getDay();
  const todayPlan = weeklyPlan[today];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-medium">
                <Dumbbell className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold text-foreground">
                  Weekly Workout Plan
                </h1>
                <p className="text-muted-foreground">
                  {profile.goal === 'weight_loss' ? 'Fat-burning home workouts' : 'Muscle-building exercises'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Today's Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-6 border border-border shadow-soft mb-8"
          >
            <div className="flex items-center gap-2 text-primary text-sm font-medium mb-3">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Today's Focus
            </div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              {todayPlan.focus}
            </h2>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-5 h-5" />
                <span>{todayPlan.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Flame className="w-5 h-5" />
                <span>{todayPlan.caloriesBurn} kcal</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Dumbbell className="w-5 h-5" />
                <span>{todayPlan.exercises.length} exercises</span>
              </div>
            </div>
          </motion.div>

          {/* Weekly Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              Full Week Schedule
            </h2>
            
            <Accordion type="single" collapsible className="space-y-4">
              {weeklyPlan.map((day, index) => (
                <AccordionItem 
                  key={index} 
                  value={`day-${index}`}
                  className={`bg-card rounded-2xl border shadow-soft overflow-hidden ${
                    index === today ? 'border-primary' : 'border-border'
                  }`}
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-secondary/50 transition-colors">
                    <div className="flex items-center gap-4 w-full">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        index === today 
                          ? 'gradient-primary text-primary-foreground' 
                          : 'bg-secondary text-secondary-foreground'
                      }`}>
                        <span className="font-display font-bold text-sm">
                          {day.day.slice(0, 3)}
                        </span>
                      </div>
                      <div className="text-left flex-1">
                        <div className="font-semibold text-foreground flex items-center gap-2">
                          {day.focus}
                          {index === today && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                              Today
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {day.duration} • {day.caloriesBurn} kcal
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="space-y-3 pt-2">
                      {day.exercises.map((exercise, exIndex) => (
                        <div 
                          key={exIndex}
                          className="flex items-center justify-between p-4 rounded-xl bg-secondary/50"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                              {exIndex + 1}
                            </div>
                            <div>
                              <div className="font-medium text-foreground">{exercise.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {exercise.sets} sets × {exercise.reps}
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Rest: {exercise.rest}
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 p-6 rounded-2xl bg-secondary border border-border"
          >
            <h3 className="font-display font-bold text-lg text-foreground mb-3">💡 Workout Tips</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Warm up for 5-10 minutes before starting</li>
              <li>• Focus on proper form over speed</li>
              <li>• Stay hydrated throughout your workout</li>
              <li>• Take rest days seriously - they're crucial for recovery</li>
              <li>• Listen to your body and modify exercises if needed</li>
            </ul>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

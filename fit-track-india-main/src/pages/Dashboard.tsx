import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Target, 
  Flame, 
  Calendar,
  ChevronRight,
  Check,
  TrendingUp,
  TrendingDown,
  Utensils,
  Dumbbell,
  Loader2
} from 'lucide-react';
import { dietPlans, workoutPlans, estimateDaysToGoal, calculateStreak } from '@/lib/fitness-data';

interface Checkin {
  id: string;
  checkin_date: string;
  workout_completed: boolean;
  diet_followed: boolean;
  current_weight: number | null;
}

export default function Dashboard() {
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [checkins, setCheckins] = useState<Checkin[]>([]);
  const [todayCheckin, setTodayCheckin] = useState<Checkin | null>(null);
  const [checkingIn, setCheckingIn] = useState(false);
  const [loadingCheckins, setLoadingCheckins] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    } else if (!authLoading && user && !profile) {
      navigate('/onboarding');
    }
  }, [user, profile, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchCheckins();
    }
  }, [user]);

  const fetchCheckins = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('daily_checkins')
      .select('*')
      .eq('user_id', user.id)
      .order('checkin_date', { ascending: false });

    if (error) {
      console.error('Error fetching checkins:', error);
    } else {
      setCheckins(data || []);
      
      const today = new Date().toISOString().split('T')[0];
      const todayRecord = data?.find(c => c.checkin_date === today);
      setTodayCheckin(todayRecord || null);
    }
    setLoadingCheckins(false);
  };

  const handleCheckin = async (type: 'workout' | 'diet') => {
    if (!user) return;
    
    setCheckingIn(true);
    const today = new Date().toISOString().split('T')[0];

    try {
      if (todayCheckin) {
        // Update existing checkin
        const { error } = await supabase
          .from('daily_checkins')
          .update({
            [type === 'workout' ? 'workout_completed' : 'diet_followed']: 
              !todayCheckin[type === 'workout' ? 'workout_completed' : 'diet_followed']
          })
          .eq('id', todayCheckin.id);

        if (error) throw error;
      } else {
        // Create new checkin
        const { error } = await supabase
          .from('daily_checkins')
          .insert({
            user_id: user.id,
            checkin_date: today,
            workout_completed: type === 'workout',
            diet_followed: type === 'diet',
          });

        if (error) throw error;
      }

      await fetchCheckins();
      toast({
        title: 'Check-in recorded!',
        description: `Keep up the great work! 💪`,
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setCheckingIn(false);
    }
  };

  if (authLoading || !profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const streak = calculateStreak(checkins as any);
  const goalEstimate = profile.target_weight 
    ? estimateDaysToGoal(profile.weight, profile.target_weight, profile.goal as 'weight_loss' | 'weight_gain')
    : null;
  
  const currentDiet = dietPlans[profile.goal as keyof typeof dietPlans]?.[profile.diet_budget as keyof typeof dietPlans.weight_loss];
  const todayWorkout = workoutPlans[profile.goal as keyof typeof workoutPlans]?.[new Date().getDay()];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-display font-bold text-foreground">
              Welcome back, {profile.full_name.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              {profile.goal === 'weight_loss' ? 'Keep pushing towards your weight loss goal!' : 'Keep building that muscle!'}
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { 
                label: 'Current Weight', 
                value: `${profile.weight} kg`, 
                icon: Activity,
                color: 'bg-primary/10 text-primary'
              },
              { 
                label: 'Target Weight', 
                value: profile.target_weight ? `${profile.target_weight} kg` : 'Not set', 
                icon: Target,
                color: 'bg-accent/10 text-accent'
              },
              { 
                label: 'Current Streak', 
                value: `${streak} days`, 
                icon: Flame,
                color: 'bg-warning/10 text-warning'
              },
              { 
                label: 'Est. Days to Goal', 
                value: goalEstimate ? `~${goalEstimate.weeks} weeks` : '—', 
                icon: Calendar,
                color: 'bg-success/10 text-success'
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-5 border border-border shadow-soft"
              >
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className="text-2xl font-display font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Daily Check-in */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-6 border border-border shadow-soft mb-8"
          >
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              Today's Check-in
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => handleCheckin('workout')}
                disabled={checkingIn}
                className={`p-4 rounded-xl flex items-center gap-4 transition-all ${
                  todayCheckin?.workout_completed
                    ? 'gradient-primary text-primary-foreground shadow-medium'
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  todayCheckin?.workout_completed 
                    ? 'bg-primary-foreground/20' 
                    : 'bg-primary/10'
                }`}>
                  {todayCheckin?.workout_completed ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <Dumbbell className={`w-6 h-6 ${todayCheckin?.workout_completed ? '' : 'text-primary'}`} />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-semibold">Workout Completed</div>
                  <div className={`text-sm ${
                    todayCheckin?.workout_completed 
                      ? 'text-primary-foreground/80' 
                      : 'text-muted-foreground'
                  }`}>
                    {todayCheckin?.workout_completed ? 'Great job!' : 'Tap when done'}
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleCheckin('diet')}
                disabled={checkingIn}
                className={`p-4 rounded-xl flex items-center gap-4 transition-all ${
                  todayCheckin?.diet_followed
                    ? 'gradient-primary text-primary-foreground shadow-medium'
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  todayCheckin?.diet_followed 
                    ? 'bg-primary-foreground/20' 
                    : 'bg-primary/10'
                }`}>
                  {todayCheckin?.diet_followed ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <Utensils className={`w-6 h-6 ${todayCheckin?.diet_followed ? '' : 'text-primary'}`} />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-semibold">Diet Plan Followed</div>
                  <div className={`text-sm ${
                    todayCheckin?.diet_followed 
                      ? 'text-primary-foreground/80' 
                      : 'text-muted-foreground'
                  }`}>
                    {todayCheckin?.diet_followed ? 'Awesome!' : 'Tap when done'}
                  </div>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Quick Links */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Today's Workout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-soft"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-display font-bold text-foreground">
                  Today's Workout
                </h2>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  profile.goal === 'weight_loss' 
                    ? 'bg-red-100 text-red-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {profile.goal === 'weight_loss' ? <TrendingDown className="w-4 h-4 inline mr-1" /> : <TrendingUp className="w-4 h-4 inline mr-1" />}
                  {profile.goal === 'weight_loss' ? 'Fat Burn' : 'Muscle Build'}
                </div>
              </div>
              
              {todayWorkout && (
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Focus</span>
                    <span className="font-medium text-foreground">{todayWorkout.focus}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium text-foreground">{todayWorkout.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Est. Calories</span>
                    <span className="font-medium text-foreground">{todayWorkout.caloriesBurn} kcal</span>
                  </div>
                </div>
              )}
              
              <Button variant="outline" className="w-full" asChild>
                <Link to="/workout">
                  View Full Plan
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            {/* Diet Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-soft"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-display font-bold text-foreground">
                  Today's Diet
                </h2>
                <div className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                  {profile.diet_budget === 'low' ? 'Budget' : profile.diet_budget === 'medium' ? 'Moderate' : 'Premium'}
                </div>
              </div>
              
              {currentDiet && (
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Calories</span>
                    <span className="font-medium text-foreground">{currentDiet.totalCalories} kcal</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Protein</span>
                    <span className="font-medium text-foreground">{currentDiet.totalProtein}g</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Meals</span>
                    <span className="font-medium text-foreground">5 meals/day</span>
                  </div>
                </div>
              )}
              
              <Button variant="outline" className="w-full" asChild>
                <Link to="/diet">
                  View Full Plan
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Goal Estimate Message */}
          {goalEstimate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 p-6 rounded-2xl gradient-primary text-primary-foreground shadow-medium"
            >
              <h3 className="font-display font-bold text-lg mb-2">Your Goal Estimate</h3>
              <p className="text-primary-foreground/90">{goalEstimate.message}</p>
              <p className="text-sm text-primary-foreground/70 mt-2">
                * This is an estimate based on healthy, sustainable progress. Individual results may vary.
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}

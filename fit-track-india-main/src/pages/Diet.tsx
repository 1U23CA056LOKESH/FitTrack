import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { 
  Utensils,
  Flame,
  Egg,
  Coffee,
  Apple,
  Sun,
  Sunset,
  Moon,
  Loader2
} from 'lucide-react';
import { dietPlans } from '@/lib/fitness-data';

const mealIcons = {
  breakfast: Coffee,
  midMorning: Apple,
  lunch: Sun,
  evening: Sunset,
  dinner: Moon,
};

const mealLabels = {
  breakfast: 'Breakfast',
  midMorning: 'Mid-Morning Snack',
  lunch: 'Lunch',
  evening: 'Evening Snack',
  dinner: 'Dinner',
};

export default function Diet() {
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

  const currentDiet = dietPlans[profile.goal as keyof typeof dietPlans]?.[profile.diet_budget as keyof typeof dietPlans.weight_loss];

  if (!currentDiet) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Diet plan not found</p>
      </div>
    );
  }

  const meals = ['breakfast', 'midMorning', 'lunch', 'evening', 'dinner'] as const;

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
                <Utensils className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-bold text-foreground">
                  Daily Diet Plan
                </h1>
                <p className="text-muted-foreground">
                  Indian meals tailored for {profile.goal === 'weight_loss' ? 'weight loss' : 'weight gain'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-6 border border-border shadow-soft mb-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-xl bg-secondary">
                <Flame className="w-6 h-6 mx-auto mb-2 text-accent" />
                <div className="text-2xl font-display font-bold text-foreground">{currentDiet.totalCalories}</div>
                <div className="text-sm text-muted-foreground">Calories/day</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-secondary">
                <Egg className="w-6 h-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-display font-bold text-foreground">{currentDiet.totalProtein}g</div>
                <div className="text-sm text-muted-foreground">Protein/day</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-secondary">
                <Utensils className="w-6 h-6 mx-auto mb-2 text-success" />
                <div className="text-2xl font-display font-bold text-foreground">5</div>
                <div className="text-sm text-muted-foreground">Meals/day</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-secondary">
                <div className="text-2xl mb-2">
                  {profile.diet_budget === 'low' ? '💰' : profile.diet_budget === 'medium' ? '🍽️' : '⭐'}
                </div>
                <div className="text-2xl font-display font-bold text-foreground capitalize">{profile.diet_budget}</div>
                <div className="text-sm text-muted-foreground">Budget</div>
              </div>
            </div>
          </motion.div>

          {/* Meals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              Today's Meals
            </h2>
            
            {meals.map((mealKey, index) => {
              const meal = currentDiet[mealKey];
              const Icon = mealIcons[mealKey];
              
              return (
                <motion.div
                  key={mealKey}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-card rounded-2xl p-6 border border-border shadow-soft"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-display font-bold text-lg text-foreground">
                          {mealLabels[mealKey]}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Flame className="w-4 h-4" />
                            {meal.calories} kcal
                          </span>
                          <span className="flex items-center gap-1">
                            <Egg className="w-4 h-4" />
                            {meal.protein}g protein
                          </span>
                        </div>
                      </div>
                      <ul className="space-y-1">
                        {meal.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 p-6 rounded-2xl bg-secondary border border-border"
          >
            <h3 className="font-display font-bold text-lg text-foreground mb-3">💡 Diet Tips</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Drink at least 8-10 glasses of water daily</li>
              <li>• Eat slowly and chew your food properly</li>
              <li>• Avoid processed foods and sugary drinks</li>
              <li>• Try to eat at consistent times each day</li>
              <li>• Portion control is key - use smaller plates</li>
              {profile.goal === 'weight_loss' && (
                <li>• Avoid eating within 2-3 hours of bedtime</li>
              )}
              {profile.goal === 'weight_gain' && (
                <li>• Add healthy fats like ghee, nuts, and avocado</li>
              )}
            </ul>
          </motion.div>

          {/* Disclaimer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center text-sm text-muted-foreground"
          >
            * This diet plan is for general guidance only. Consult a healthcare professional or nutritionist 
            for personalized dietary advice.
          </motion.p>
        </div>
      </main>
    </div>
  );
}

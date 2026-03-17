import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  User, 
  Target, 
  Wallet,
  ChevronRight,
  ChevronLeft,
  Loader2,
  TrendingDown,
  TrendingUp
} from 'lucide-react';

type Goal = 'weight_loss' | 'weight_gain';
type Budget = 'low' | 'medium' | 'high';
type Gender = 'male' | 'female' | 'other';

interface FormData {
  fullName: string;
  age: number | '';
  gender: Gender | '';
  weight: number | '';
  height: number | '';
  goal: Goal | '';
  dietBudget: Budget | '';
  targetWeight: number | '';
}

const steps = [
  { id: 1, title: 'Personal Details', icon: User },
  { id: 2, title: 'Your Goal', icon: Target },
  { id: 3, title: 'Diet Budget', icon: Wallet },
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    age: '',
    gender: '',
    weight: '',
    height: '',
    goal: '',
    dietBudget: '',
    targetWeight: '',
  });

  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, refreshProfile } = useAuth();

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isStep1Valid = formData.fullName && formData.age && formData.gender && formData.weight;
  const isStep2Valid = formData.goal && formData.targetWeight;
  const isStep3Valid = formData.dietBudget;

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!user) return;
    
    setLoading(true);

    try {
      const { error } = await supabase.from('profiles').upsert({
        user_id: user.id,
        full_name: formData.fullName,
        age: Number(formData.age),
        gender: formData.gender,
        weight: Number(formData.weight),
        height: formData.height ? Number(formData.height) : null,
        goal: formData.goal,
        diet_budget: formData.dietBudget,
        target_weight: formData.targetWeight ? Number(formData.targetWeight) : null,
      }, { onConflict: 'user_id' });

      if (error) throw error;

      await refreshProfile();
      
      toast({
        title: 'Profile created!',
        description: 'Your personalized fitness plan is ready.',
      });
      
      navigate('/dashboard');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create profile',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {steps.map((s, index) => (
            <div key={s.id} className="flex items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  step >= s.id 
                    ? 'gradient-primary text-primary-foreground shadow-medium' 
                    : 'bg-secondary text-muted-foreground'
                }`}
              >
                <s.icon className="w-5 h-5" />
              </div>
              {index < steps.length - 1 && (
                <div 
                  className={`w-12 h-1 mx-2 rounded-full transition-all ${
                    step > s.id ? 'bg-primary' : 'bg-secondary'
                  }`} 
                />
              )}
            </div>
          ))}
        </div>

        <div className="bg-card rounded-3xl p-8 shadow-strong border border-border">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-medium">
              <Activity className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              {steps[step - 1].title}
            </h1>
            <p className="text-muted-foreground mt-2">
              Step {step} of {steps.length}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Personal Details */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="h-12"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="25"
                      value={formData.age}
                      onChange={(e) => updateField('age', e.target.value ? Number(e.target.value) : '')}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['male', 'female', 'other'] as Gender[]).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => updateField('gender', g)}
                          className={`h-12 rounded-lg text-sm font-medium transition-all ${
                            formData.gender === g
                              ? 'gradient-primary text-primary-foreground shadow-medium'
                              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                          }`}
                        >
                          {g.charAt(0).toUpperCase() + g.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="70"
                      value={formData.weight}
                      onChange={(e) => updateField('weight', e.target.value ? Number(e.target.value) : '')}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm) - Optional</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder="170"
                      value={formData.height}
                      onChange={(e) => updateField('height', e.target.value ? Number(e.target.value) : '')}
                      className="h-12"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleNext}
                  variant="hero"
                  size="lg"
                  className="w-full mt-6"
                  disabled={!isStep1Valid}
                >
                  Continue
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </motion.div>
            )}

            {/* Step 2: Goal */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <Label>Select Your Goal</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: 'weight_loss', label: 'Lose Weight', icon: TrendingDown, color: 'from-red-500 to-orange-500' },
                      { value: 'weight_gain', label: 'Gain Weight', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
                    ].map((goal) => (
                      <button
                        key={goal.value}
                        type="button"
                        onClick={() => updateField('goal', goal.value as Goal)}
                        className={`p-6 rounded-2xl text-center transition-all ${
                          formData.goal === goal.value
                            ? 'gradient-primary text-primary-foreground shadow-strong scale-[1.02]'
                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                        }`}
                      >
                        <goal.icon className="w-10 h-10 mx-auto mb-3" />
                        <span className="font-semibold">{goal.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="targetWeight">Target Weight (kg)</Label>
                  <Input
                    id="targetWeight"
                    type="number"
                    placeholder={formData.goal === 'weight_loss' ? '60' : '80'}
                    value={formData.targetWeight}
                    onChange={(e) => updateField('targetWeight', e.target.value ? Number(e.target.value) : '')}
                    className="h-12"
                  />
                  <p className="text-sm text-muted-foreground">
                    Current weight: {formData.weight || '—'} kg
                  </p>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button onClick={handleBack} variant="outline" size="lg" className="flex-1">
                    <ChevronLeft className="w-5 h-5" />
                    Back
                  </Button>
                  <Button
                    onClick={handleNext}
                    variant="hero"
                    size="lg"
                    className="flex-1"
                    disabled={!isStep2Valid}
                  >
                    Continue
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Budget */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <Label>Daily Diet Budget</Label>
                  <div className="space-y-3">
                    {[
                      { value: 'low', label: 'Budget-Friendly', description: '₹150-200/day', icon: '💰' },
                      { value: 'medium', label: 'Moderate', description: '₹300-400/day', icon: '🍽️' },
                      { value: 'high', label: 'Premium', description: '₹500+/day', icon: '⭐' },
                    ].map((budget) => (
                      <button
                        key={budget.value}
                        type="button"
                        onClick={() => updateField('dietBudget', budget.value as Budget)}
                        className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all ${
                          formData.dietBudget === budget.value
                            ? 'gradient-primary text-primary-foreground shadow-medium'
                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                        }`}
                      >
                        <span className="text-2xl">{budget.icon}</span>
                        <div className="text-left">
                          <div className="font-semibold">{budget.label}</div>
                          <div className={`text-sm ${
                            formData.dietBudget === budget.value 
                              ? 'text-primary-foreground/80' 
                              : 'text-muted-foreground'
                          }`}>
                            {budget.description}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button onClick={handleBack} variant="outline" size="lg" className="flex-1">
                    <ChevronLeft className="w-5 h-5" />
                    Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    variant="hero"
                    size="lg"
                    className="flex-1"
                    disabled={!isStep3Valid || loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        Get My Plan
                        <ChevronRight className="w-5 h-5" />
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

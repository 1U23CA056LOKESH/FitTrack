import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Target, 
  Utensils, 
  Dumbbell, 
  CalendarCheck, 
  TrendingUp,
  ChevronRight,
  Check
} from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Goal-Based Plans',
    description: 'Personalized plans for weight loss or muscle gain based on your unique profile.',
  },
  {
    icon: Utensils,
    title: 'Indian Diet Plans',
    description: 'Authentic Indian meals tailored to your budget - from dal-chawal to protein-rich options.',
  },
  {
    icon: Dumbbell,
    title: 'Home Workouts',
    description: 'No gym needed. Equipment-free exercises designed for your living room.',
  },
  {
    icon: CalendarCheck,
    title: 'Daily Check-ins',
    description: 'Track your consistency with daily logs and build lasting habits.',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    description: 'Visualize your journey with streak counts and goal estimates.',
  },
  {
    icon: Activity,
    title: 'Smart Estimates',
    description: 'Know exactly how long it will take to reach your fitness goal.',
  },
];

const benefits = [
  'Personalized Indian diet plans',
  'Weekly home workout schedules',
  'Daily progress tracking',
  'Streak & consistency monitoring',
  'Goal achievement estimates',
  '100% free to use',
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden gradient-hero">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6"
            >
              <Activity className="w-4 h-4" />
              <span className="text-sm font-medium">Your Fitness Journey Starts Here</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
              Transform Your Body with{' '}
              <span className="text-gradient">Smart Fitness</span>{' '}
              Tracking
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Get personalized Indian diet plans and home workouts tailored to your goals. 
              Track your progress, build consistency, and achieve your dream physique.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" asChild className="w-full sm:w-auto">
                <Link to="/auth?mode=signup">
                  Start Your Journey
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="glass" size="xl" asChild className="w-full sm:w-auto">
                <Link to="/auth">
                  Sign In
                </Link>
              </Button>
            </div>
          </motion.div>
          
          {/* Stats */}
          <motion.div 
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {[
              { value: '100%', label: 'Free' },
              { value: '7', label: 'Day Plans' },
              { value: '50+', label: 'Exercises' },
              { value: '3', label: 'Budget Options' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-display font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete fitness companion designed for the Indian lifestyle
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-medium transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
                Why Choose FitTrack?
              </h2>
            </motion.div>
            
            <motion.div 
              className="grid sm:grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border"
                >
                  <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="font-medium text-foreground">{benefit}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-3xl mx-auto text-center p-10 rounded-3xl gradient-primary shadow-strong"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary-foreground mb-4">
              Ready to Transform?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Join thousands of users achieving their fitness goals with personalized plans.
            </p>
            <Button variant="glass" size="xl" asChild className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-primary-foreground/20">
              <Link to="/auth?mode=signup">
                Get Started Free
                <ChevronRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">FitTrack</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Your personal fitness companion for a healthier lifestyle.
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            Disclaimer: This app provides general fitness guidance and is not a substitute for professional medical advice.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Indian Diet Plans based on budget and goal
export const dietPlans = {
  weight_loss: {
    low: {
      breakfast: {
        items: ["2 Boiled eggs", "1 Banana", "Tea (no sugar)"],
        calories: 250,
        protein: 14,
      },
      midMorning: {
        items: ["1 Apple or any seasonal fruit"],
        calories: 80,
        protein: 1,
      },
      lunch: {
        items: ["Rice (1 cup)", "Dal (1 bowl)", "Sabzi", "Salad"],
        calories: 400,
        protein: 14,
      },
      evening: {
        items: ["Roasted chana (small bowl)", "Tea"],
        calories: 120,
        protein: 6,
      },
      dinner: {
        items: ["2 Roti", "Sabzi", "Curd (1 bowl)"],
        calories: 350,
        protein: 12,
      },
      totalCalories: 1200,
      totalProtein: 47,
    },
    medium: {
      breakfast: {
        items: ["2 Boiled eggs", "2 Toast with butter", "1 Banana"],
        calories: 350,
        protein: 16,
      },
      midMorning: {
        items: ["Handful of peanuts", "1 Fruit"],
        calories: 150,
        protein: 6,
      },
      lunch: {
        items: ["Rice (1 cup)", "Chicken curry (1 bowl) / Paneer", "Salad", "Curd"],
        calories: 500,
        protein: 28,
      },
      evening: {
        items: ["1 Banana", "Tea with biscuits"],
        calories: 150,
        protein: 3,
      },
      dinner: {
        items: ["2 Roti", "Egg bhurji (2 eggs) / Dal", "Salad"],
        calories: 380,
        protein: 18,
      },
      totalCalories: 1530,
      totalProtein: 71,
    },
    high: {
      breakfast: {
        items: ["3 Egg omelette", "2 Brown bread toast", "1 Glass milk"],
        calories: 400,
        protein: 24,
      },
      midMorning: {
        items: ["Banana shake", "Almonds (8-10)"],
        calories: 220,
        protein: 8,
      },
      lunch: {
        items: ["Rice (1 cup)", "Grilled chicken / Paneer", "Dal", "Salad"],
        calories: 550,
        protein: 35,
      },
      evening: {
        items: ["Sprouts chaat", "Green tea"],
        calories: 150,
        protein: 8,
      },
      dinner: {
        items: ["2 Roti", "Chicken / Paneer sabzi", "Curd"],
        calories: 450,
        protein: 30,
      },
      totalCalories: 1770,
      totalProtein: 105,
    },
  },
  weight_gain: {
    low: {
      breakfast: {
        items: ["3 Boiled eggs", "2 Banana", "1 Glass milk"],
        calories: 450,
        protein: 22,
      },
      midMorning: {
        items: ["Peanuts (handful)", "1 Banana"],
        calories: 200,
        protein: 7,
      },
      lunch: {
        items: ["Rice (2 cups)", "Dal (1 bowl)", "Sabzi", "Curd", "Ghee (1 tbsp)"],
        calories: 600,
        protein: 18,
      },
      evening: {
        items: ["2 Banana", "Chai with full cream milk"],
        calories: 200,
        protein: 5,
      },
      dinner: {
        items: ["3 Roti with ghee", "Egg curry (2 eggs) / Paneer", "Rice (1 cup)"],
        calories: 600,
        protein: 20,
      },
      totalCalories: 2050,
      totalProtein: 72,
    },
    medium: {
      breakfast: {
        items: ["3 Egg omelette", "2 Paratha", "Curd", "1 Banana"],
        calories: 600,
        protein: 24,
      },
      midMorning: {
        items: ["Banana shake with milk", "Peanuts"],
        calories: 300,
        protein: 12,
      },
      lunch: {
        items: ["Rice (2 cups)", "Chicken curry / Rajma", "Roti (1)", "Salad", "Curd"],
        calories: 750,
        protein: 35,
      },
      evening: {
        items: ["Bread omelette (2 eggs)", "Tea"],
        calories: 350,
        protein: 14,
      },
      dinner: {
        items: ["3 Roti", "Chicken / Paneer", "Dal", "Rice (1 cup)"],
        calories: 700,
        protein: 30,
      },
      totalCalories: 2700,
      totalProtein: 115,
    },
    high: {
      breakfast: {
        items: ["4 Egg omelette with cheese", "3 Toast", "Banana shake"],
        calories: 700,
        protein: 35,
      },
      midMorning: {
        items: ["Dry fruits mix", "2 Banana", "Milk (1 glass)"],
        calories: 400,
        protein: 15,
      },
      lunch: {
        items: ["Rice (2 cups)", "Chicken (200g) / Paneer", "Dal", "Roti (2)", "Curd"],
        calories: 900,
        protein: 50,
      },
      evening: {
        items: ["Peanut butter sandwich", "Banana shake"],
        calories: 450,
        protein: 18,
      },
      dinner: {
        items: ["3 Roti with ghee", "Chicken / Eggs (3)", "Rice (1 cup)", "Dal"],
        calories: 800,
        protein: 45,
      },
      totalCalories: 3250,
      totalProtein: 163,
    },
  },
};

// Weekly Workout Plans
export const workoutPlans = {
  weight_loss: [
    {
      day: "Monday",
      focus: "Full Body HIIT",
      exercises: [
        { name: "Jumping Jacks", sets: 3, reps: "30 seconds", rest: "15s" },
        { name: "Burpees", sets: 3, reps: "10 reps", rest: "30s" },
        { name: "Mountain Climbers", sets: 3, reps: "20 reps", rest: "20s" },
        { name: "High Knees", sets: 3, reps: "30 seconds", rest: "15s" },
        { name: "Squat Jumps", sets: 3, reps: "12 reps", rest: "30s" },
      ],
      duration: "30 mins",
      caloriesBurn: 350,
    },
    {
      day: "Tuesday",
      focus: "Core & Abs",
      exercises: [
        { name: "Plank Hold", sets: 3, reps: "45 seconds", rest: "30s" },
        { name: "Bicycle Crunches", sets: 3, reps: "20 reps", rest: "20s" },
        { name: "Leg Raises", sets: 3, reps: "15 reps", rest: "20s" },
        { name: "Russian Twists", sets: 3, reps: "20 reps", rest: "20s" },
        { name: "Dead Bug", sets: 3, reps: "12 reps each", rest: "20s" },
      ],
      duration: "25 mins",
      caloriesBurn: 200,
    },
    {
      day: "Wednesday",
      focus: "Lower Body",
      exercises: [
        { name: "Bodyweight Squats", sets: 4, reps: "15 reps", rest: "30s" },
        { name: "Lunges", sets: 3, reps: "12 each leg", rest: "30s" },
        { name: "Glute Bridges", sets: 3, reps: "15 reps", rest: "20s" },
        { name: "Wall Sit", sets: 3, reps: "30 seconds", rest: "30s" },
        { name: "Calf Raises", sets: 3, reps: "20 reps", rest: "15s" },
      ],
      duration: "30 mins",
      caloriesBurn: 280,
    },
    {
      day: "Thursday",
      focus: "Active Recovery",
      exercises: [
        { name: "Light Yoga Flow", sets: 1, reps: "15 mins", rest: "N/A" },
        { name: "Stretching Routine", sets: 1, reps: "10 mins", rest: "N/A" },
        { name: "Light Walking", sets: 1, reps: "20 mins", rest: "N/A" },
      ],
      duration: "45 mins",
      caloriesBurn: 150,
    },
    {
      day: "Friday",
      focus: "Upper Body",
      exercises: [
        { name: "Push-ups", sets: 4, reps: "12 reps", rest: "30s" },
        { name: "Tricep Dips", sets: 3, reps: "15 reps", rest: "30s" },
        { name: "Diamond Push-ups", sets: 3, reps: "10 reps", rest: "30s" },
        { name: "Pike Push-ups", sets: 3, reps: "10 reps", rest: "30s" },
        { name: "Arm Circles", sets: 3, reps: "30 seconds", rest: "15s" },
      ],
      duration: "30 mins",
      caloriesBurn: 250,
    },
    {
      day: "Saturday",
      focus: "Cardio Blast",
      exercises: [
        { name: "Jump Rope (or Pretend)", sets: 5, reps: "1 minute", rest: "30s" },
        { name: "Box Jumps (step-up alternative)", sets: 3, reps: "12 reps", rest: "30s" },
        { name: "Speed Skaters", sets: 3, reps: "20 reps", rest: "20s" },
        { name: "Tuck Jumps", sets: 3, reps: "10 reps", rest: "30s" },
      ],
      duration: "35 mins",
      caloriesBurn: 400,
    },
    {
      day: "Sunday",
      focus: "Rest Day",
      exercises: [
        { name: "Complete Rest or Light Walk", sets: 1, reps: "Optional", rest: "N/A" },
      ],
      duration: "Rest",
      caloriesBurn: 0,
    },
  ],
  weight_gain: [
    {
      day: "Monday",
      focus: "Chest & Triceps",
      exercises: [
        { name: "Push-ups (Wide Grip)", sets: 4, reps: "15 reps", rest: "60s" },
        { name: "Diamond Push-ups", sets: 4, reps: "12 reps", rest: "60s" },
        { name: "Incline Push-ups", sets: 3, reps: "15 reps", rest: "45s" },
        { name: "Tricep Dips", sets: 4, reps: "12 reps", rest: "60s" },
        { name: "Close Grip Push-ups", sets: 3, reps: "12 reps", rest: "45s" },
      ],
      duration: "45 mins",
      caloriesBurn: 200,
    },
    {
      day: "Tuesday",
      focus: "Back & Biceps",
      exercises: [
        { name: "Pull-ups / Doorframe Rows", sets: 4, reps: "8-12 reps", rest: "60s" },
        { name: "Superman Hold", sets: 3, reps: "20 seconds", rest: "30s" },
        { name: "Reverse Snow Angels", sets: 3, reps: "15 reps", rest: "45s" },
        { name: "Towel Bicep Curls", sets: 4, reps: "12 reps", rest: "45s" },
        { name: "Inverted Rows", sets: 3, reps: "12 reps", rest: "60s" },
      ],
      duration: "40 mins",
      caloriesBurn: 180,
    },
    {
      day: "Wednesday",
      focus: "Legs & Glutes",
      exercises: [
        { name: "Squats (Slow & Deep)", sets: 5, reps: "15 reps", rest: "60s" },
        { name: "Bulgarian Split Squats", sets: 4, reps: "10 each leg", rest: "60s" },
        { name: "Glute Bridges (Single Leg)", sets: 4, reps: "12 each", rest: "45s" },
        { name: "Romanian Deadlift (Bodyweight)", sets: 4, reps: "12 reps", rest: "60s" },
        { name: "Calf Raises (Elevated)", sets: 4, reps: "20 reps", rest: "30s" },
      ],
      duration: "50 mins",
      caloriesBurn: 250,
    },
    {
      day: "Thursday",
      focus: "Rest & Stretch",
      exercises: [
        { name: "Full Body Stretching", sets: 1, reps: "20 mins", rest: "N/A" },
        { name: "Foam Rolling (if available)", sets: 1, reps: "15 mins", rest: "N/A" },
      ],
      duration: "35 mins",
      caloriesBurn: 50,
    },
    {
      day: "Friday",
      focus: "Shoulders & Core",
      exercises: [
        { name: "Pike Push-ups", sets: 4, reps: "10 reps", rest: "60s" },
        { name: "Lateral Raises (with bottles)", sets: 4, reps: "15 reps", rest: "45s" },
        { name: "Front Raises (with bottles)", sets: 3, reps: "12 reps", rest: "45s" },
        { name: "Plank to Push-up", sets: 3, reps: "10 reps", rest: "45s" },
        { name: "Dead Bug", sets: 3, reps: "15 each side", rest: "30s" },
      ],
      duration: "45 mins",
      caloriesBurn: 180,
    },
    {
      day: "Saturday",
      focus: "Full Body Compound",
      exercises: [
        { name: "Burpees (Controlled)", sets: 4, reps: "8 reps", rest: "60s" },
        { name: "Jump Squats", sets: 4, reps: "12 reps", rest: "60s" },
        { name: "Push-up to Plank", sets: 3, reps: "12 reps", rest: "45s" },
        { name: "Mountain Climbers (Slow)", sets: 3, reps: "20 reps", rest: "45s" },
        { name: "Squat Holds", sets: 3, reps: "30 seconds", rest: "45s" },
      ],
      duration: "45 mins",
      caloriesBurn: 220,
    },
    {
      day: "Sunday",
      focus: "Complete Rest",
      exercises: [
        { name: "Full Rest - Eat Well!", sets: 1, reps: "All day", rest: "Enjoy" },
      ],
      duration: "Rest",
      caloriesBurn: 0,
    },
  ],
};

// Estimate days to reach goal
export function estimateDaysToGoal(
  currentWeight: number,
  targetWeight: number,
  goal: 'weight_loss' | 'weight_gain'
): { days: number; weeks: number; message: string } {
  const weightDifference = Math.abs(targetWeight - currentWeight);
  
  // Safe rate: 0.5-1kg per week for weight loss, 0.25-0.5kg per week for weight gain
  const weeklyRate = goal === 'weight_loss' ? 0.75 : 0.35;
  const weeks = Math.ceil(weightDifference / weeklyRate);
  const days = weeks * 7;
  
  const message = goal === 'weight_loss'
    ? `Based on a healthy weight loss rate of ${weeklyRate}kg per week, you can expect to reach your goal in approximately ${weeks} weeks.`
    : `Based on a sustainable muscle gain rate of ${weeklyRate}kg per week, you can expect to reach your goal in approximately ${weeks} weeks.`;
  
  return { days, weeks, message };
}

// Calculate streak from check-ins
export function calculateStreak(checkins: { checkin_date: string; workout_completed: boolean }[]): number {
  if (!checkins.length) return 0;
  
  const sortedCheckins = [...checkins].sort(
    (a, b) => new Date(b.checkin_date).getTime() - new Date(a.checkin_date).getTime()
  );
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < sortedCheckins.length; i++) {
    const checkinDate = new Date(sortedCheckins[i].checkin_date);
    checkinDate.setHours(0, 0, 0, 0);
    
    const expectedDate = new Date(today);
    expectedDate.setDate(expectedDate.getDate() - i);
    
    if (checkinDate.getTime() === expectedDate.getTime() && sortedCheckins[i].workout_completed) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

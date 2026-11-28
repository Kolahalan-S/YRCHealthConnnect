import type { HabitItem } from '../types';

export const habitItems: HabitItem[] = [
  // Physical
  {
    id: 'h-1',
    category: 'Physical Activity',
    text: 'Walk or exercise for at least 30 minutes today',
    icon: 'Footprints',
    tip: 'Even a brisk 30-minute walk significantly reduces your risk of heart disease, diabetes, and depression. (CDC)',
  },
  {
    id: 'h-2',
    category: 'Physical Activity',
    text: 'Take a 5-minute movement break every hour',
    icon: 'Timer',
    tip: 'Breaking up long sitting periods with brief movement reduces metabolic risk even if you exercise regularly. (WHO)',
  },
  {
    id: 'h-3',
    category: 'Physical Activity',
    text: 'Do stretching or yoga for at least 10 minutes',
    icon: 'PersonStanding',
    tip: 'Regular stretching improves flexibility, reduces muscle tension, and enhances blood flow.',
  },
  // Nutrition
  {
    id: 'h-4',
    category: 'Nutrition',
    text: 'Eat at least 5 portions of fruits and vegetables today',
    icon: 'Apple',
    tip: 'Eating ≥400g of fruits and vegetables daily reduces the risk of heart disease, cancer, and diabetes. (WHO)',
  },
  {
    id: 'h-5',
    category: 'Nutrition',
    text: 'Drink at least 8 glasses (2 litres) of water today',
    icon: 'Droplets',
    tip: 'Adequate hydration supports every body system — from circulation to cognitive function. Check your urine color — pale yellow means you\'re well hydrated.',
  },
  {
    id: 'h-6',
    category: 'Nutrition',
    text: 'Avoid sugary drinks (replace with water or buttermilk)',
    icon: 'Ban',
    tip: 'Replacing just one sugary drink with water daily can significantly reduce calorie intake and lower diabetes risk.',
  },
  {
    id: 'h-7',
    category: 'Nutrition',
    text: 'Eat a nutritious breakfast with protein and fibre',
    icon: 'Sunrise',
    tip: 'A nutritious breakfast improves concentration, stabilises blood sugar, and reduces overeating later in the day.',
  },
  // Sleep
  {
    id: 'h-8',
    category: 'Sleep',
    text: 'Sleep for 7–9 hours tonight',
    icon: 'Moon',
    tip: 'Adults need 7–9 hours of quality sleep for optimal health. Poor sleep is linked to obesity, diabetes, and depression. (CDC)',
  },
  {
    id: 'h-9',
    category: 'Sleep',
    text: 'Avoid screens for 30 minutes before bedtime',
    icon: 'SmartphoneOff',
    tip: 'Blue light from screens suppresses melatonin production, making it harder to fall and stay asleep.',
  },
  // Hygiene
  {
    id: 'h-10',
    category: 'Hygiene',
    text: 'Wash hands for 20 seconds before each meal',
    icon: 'HandWashing',
    tip: 'Handwashing with soap for ≥20 seconds is the single most effective way to prevent infections. (WHO)',
  },
  {
    id: 'h-11',
    category: 'Hygiene',
    text: 'Brush teeth twice with fluoride toothpaste',
    icon: 'Smile',
    tip: 'Brushing twice daily with fluoride toothpaste prevents dental cavities and gum disease.',
  },
  // Mental Health
  {
    id: 'h-12',
    category: 'Mental Wellbeing',
    text: 'Practise 5 minutes of mindfulness or deep breathing',
    icon: 'Wind',
    tip: 'Even 5 minutes of mindfulness practice daily can reduce anxiety, improve focus, and lower cortisol levels.',
  },
  {
    id: 'h-13',
    category: 'Mental Wellbeing',
    text: 'Connect with a friend or family member today',
    icon: 'Users',
    tip: 'Strong social connections are one of the most powerful protective factors for mental health and longevity.',
  },
  {
    id: 'h-14',
    category: 'Mental Wellbeing',
    text: 'Take a 10-minute break from screens and social media',
    icon: 'PauseCircle',
    tip: 'Regular digital breaks reduce stress, improve mood, and help you re-engage with the physical world.',
  },
  // Preventive Health
  {
    id: 'h-15',
    category: 'Preventive Health',
    text: 'Check if you have any upcoming health screenings due',
    icon: 'CalendarCheck',
    tip: 'Regular screenings for blood pressure, blood sugar, and other conditions catch problems early when they\'re easiest to treat.',
  },
];

export const habitCategories = [...new Set(habitItems.map((h) => h.category))];

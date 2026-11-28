import type { Resource } from '../types';

export const resources: Resource[] = [
  // ── OFFICIAL GLOBAL ──────────────────────────────────────────────
  {
    id: 'who-main',
    title: 'World Health Organization (WHO)',
    description: 'Global health authority — comprehensive health information, guidelines, and data on all major health conditions.',
    url: 'https://www.who.int',
    type: 'official',
    country: 'Global',
  },
  {
    id: 'cdc-main',
    title: 'Centers for Disease Control and Prevention (CDC)',
    description: 'Authoritative US public health agency with evidence-based health information, statistics, and prevention guidelines.',
    url: 'https://www.cdc.gov',
    type: 'official',
    country: 'Global',
  },
  {
    id: 'nih-main',
    title: 'National Institutes of Health (NIH)',
    description: 'Leading biomedical research institute with reliable information on diseases, clinical trials, and health topics.',
    url: 'https://www.nih.gov',
    type: 'official',
    country: 'Global',
  },

  // ── OFFICIAL INDIA ───────────────────────────────────────────────
  {
    id: 'moh-india',
    title: 'Ministry of Health & Family Welfare — India',
    description: 'India\'s official government health portal with national health programmes, guidelines, and public health information.',
    url: 'https://mohfw.gov.in',
    type: 'official',
    country: 'India',
  },
  {
    id: 'nhp-india',
    title: 'National Health Portal (NHP) — India',
    description: 'India\'s national health content platform with verified health information in multiple Indian languages.',
    url: 'https://www.nhp.gov.in',
    type: 'official',
    country: 'India',
  },
  {
    id: 'notto',
    title: 'NOTTO — National Organ & Tissue Transplant Organization',
    description: 'India\'s official organ donation registry. Register your pledge to donate organs and tissues here.',
    url: 'https://notto.mohfw.gov.in',
    type: 'official',
    topicId: 'organ-donation',
    country: 'India',
  },
  {
    id: 'eraktakosh',
    title: 'eRaktKosh — National Blood Bank Portal',
    description: 'India\'s national blood bank portal. Find blood banks, check blood availability, and register as a blood donor.',
    url: 'https://eraktakosh.com',
    type: 'tool',
    topicId: 'blood-donation',
    country: 'India',
  },

  // ── TOPIC-SPECIFIC OFFICIAL ───────────────────────────────────────
  {
    id: 'who-mental-health',
    title: 'WHO Mental Health — Official Resources',
    description: 'WHO\'s dedicated mental health page with facts, guidelines, and global mental health data.',
    url: 'https://www.who.int/health-topics/mental-health',
    type: 'official',
    topicId: 'mental-health',
    country: 'Global',
  },
  {
    id: 'idf-diabetes',
    title: 'IDF Diabetes Atlas',
    description: 'International Diabetes Federation\'s authoritative global data on diabetes prevalence, trends, and projections.',
    url: 'https://www.diabetesatlas.org',
    type: 'official',
    topicId: 'diabetes-awareness',
    country: 'Global',
  },
  {
    id: 'who-blood',
    title: 'WHO — Blood Safety & Availability',
    description: 'WHO guidelines on blood donation safety, eligibility, and global blood supply data.',
    url: 'https://www.who.int/health-topics/blood-transfusion-safety',
    type: 'official',
    topicId: 'blood-donation',
    country: 'Global',
  },
  {
    id: 'who-anemia',
    title: 'WHO — Nutritional Anaemia',
    description: 'WHO guidance on anemia prevention, diagnosis, iron deficiency, and supplementation strategies.',
    url: 'https://www.who.int/health-topics/anaemia',
    type: 'official',
    topicId: 'anemia-awareness',
    country: 'Global',
  },
  {
    id: 'who-nutrition',
    title: 'WHO — Healthy Diet',
    description: 'WHO factsheet on healthy eating, recommended intakes, and dietary guidelines for adults.',
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet',
    type: 'official',
    topicId: 'nutrition-lifestyle',
    country: 'Global',
  },
  {
    id: 'cdc-physical-activity',
    title: 'CDC — Physical Activity Guidelines',
    description: 'CDC physical activity recommendations for adults, children, and older adults with practical guidance.',
    url: 'https://www.cdc.gov/physical-activity-basics',
    type: 'official',
    topicId: 'nutrition-lifestyle',
    country: 'Global',
  },
  {
    id: 'cdc-handwashing',
    title: 'CDC — Handwashing: Clean Hands Save Lives',
    description: 'CDC guidance on proper handwashing technique, when to wash, and hand hygiene in everyday life.',
    url: 'https://www.cdc.gov/clean-hands',
    type: 'official',
    topicId: 'hygiene-prevention',
    country: 'Global',
  },

  // ── HELPLINES (INDIA) ─────────────────────────────────────────────
  {
    id: 'icall',
    title: 'iCall — Mental Health Helpline',
    description: 'Psychosocial helpline run by TISS (Tata Institute of Social Sciences). Provides mental health counselling, support, and referrals.',
    url: 'https://icallhelpline.org',
    type: 'helpline',
    topicId: 'mental-health',
    country: 'India',
    phone: '9152987821',
  },
  {
    id: 'vandrevala',
    title: 'Vandrevala Foundation Helpline',
    description: '24/7 free mental health support helpline. Provides crisis counselling and emotional support in multiple languages.',
    url: 'https://www.vandrevalafoundation.com',
    type: 'helpline',
    topicId: 'mental-health',
    country: 'India',
    phone: '1860-2662-345',
  },
  {
    id: 'nimhans',
    title: 'NIMHANS Mental Health Helpline',
    description: 'National Institute of Mental Health and Neurosciences helpline for mental health counselling and referrals.',
    url: 'https://nimhans.ac.in',
    type: 'helpline',
    topicId: 'mental-health',
    country: 'India',
    phone: '080-46110007',
  },
  {
    id: 'healthline-india',
    title: 'National Health Helpline — India',
    description: 'India\'s national health helpline for general health information and guidance on accessing healthcare services.',
    url: 'https://mohfw.gov.in',
    type: 'helpline',
    country: 'India',
    phone: '1800-180-1104',
  },

  // ── EDUCATIONAL ───────────────────────────────────────────────────
  {
    id: 'redcross-india',
    title: 'Indian Red Cross Society',
    description: 'India\'s Red Cross chapter coordinating blood donation drives, disaster relief, and health awareness programmes.',
    url: 'https://www.indianredcross.org',
    type: 'educational',
    topicId: 'blood-donation',
    country: 'India',
  },
  {
    id: 'cdc-food-safety',
    title: 'CDC — Food Safety',
    description: 'Comprehensive food safety resources including the four core steps: Clean, Separate, Cook, Chill.',
    url: 'https://www.cdc.gov/foodsafety',
    type: 'educational',
    topicId: 'hygiene-prevention',
    country: 'Global',
  },
];

export const getResourcesByTopic = (topicId: string): Resource[] =>
  resources.filter((r) => r.topicId === topicId || !r.topicId);

export const getHelplines = (): Resource[] =>
  resources.filter((r) => r.type === 'helpline');

export const getOfficialResources = (): Resource[] =>
  resources.filter((r) => r.type === 'official');

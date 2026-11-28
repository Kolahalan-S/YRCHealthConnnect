import { Link } from 'react-router-dom';
import {
  Utensils, Dumbbell, Moon, Droplets, Hand, Shield,
  CheckCircle, ArrowRight, Info
} from 'lucide-react';

const sections = [
  {
    id: 'nutrition',
    icon: Utensils,
    title: 'Balanced Nutrition',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    summary:
      'Good nutrition is the cornerstone of health. Focus on variety, balance, and moderation rather than perfection.',
    tips: [
      { title: 'Fill half your plate with fruits & vegetables', detail: 'Aim for ≥400g (5 portions) per day. Include a variety of colours — each colour group provides different essential micronutrients. (WHO)' },
      { title: 'Choose whole grains over refined grains', detail: 'Brown rice, whole wheat, oats, and millets provide more fibre, vitamins, and minerals than refined counterparts like white rice or maida. Whole grains lower the risk of heart disease and diabetes.' },
      { title: 'Include quality protein at every meal', detail: 'Good sources: lentils, chickpeas, paneer, curd, fish, lean poultry, eggs, nuts, and seeds. For vegetarians, combining plant proteins (dal + rice) provides all essential amino acids.' },
      { title: 'Limit added sugar and salt', detail: 'WHO recommends less than 5g of salt (≈1 teaspoon) per day and less than 50g (10 teaspoons) of free sugars per day. Excess sugar and salt increase risk of cardiovascular disease and diabetes.' },
      { title: 'Choose healthy fats wisely', detail: 'Replace saturated and trans fats with unsaturated fats from nuts, seeds, olive oil, and fatty fish. Avoid all partially hydrogenated oils (trans fats). (WHO)' },
    ],
    macros: [
      { name: 'Carbohydrates', percent: '45–65%', role: 'Primary energy source', color: 'bg-blue-500' },
      { name: 'Protein', percent: '10–35%', role: 'Builds & repairs tissues', color: 'bg-green-500' },
      { name: 'Healthy Fats', percent: '20–35%', role: 'Brain, hormones, vitamins', color: 'bg-amber-500' },
    ],
    source: 'WHO Healthy Diet Factsheet',
  },
  {
    id: 'physical-activity',
    icon: Dumbbell,
    title: 'Physical Activity',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-100',
    summary:
      'Regular physical activity is one of the most important things you can do for your health — and any amount of movement helps.',
    tips: [
      { title: '150–300 minutes of moderate activity per week', detail: 'This includes brisk walking, cycling, swimming, dancing, or any activity that raises your heart rate. This is the global recommendation for adults aged 18–64. (CDC, WHO)' },
      { title: 'Muscle-strengthening on 2+ days per week', detail: 'Include activities that work all major muscle groups: bodyweight exercises, resistance bands, yoga, or weight training. (CDC)' },
      { title: 'Move more, sit less throughout the day', detail: 'Even light activity — standing, stretching, taking stairs — benefits health, especially for people who are mostly sedentary. Breaking up prolonged sitting reduces metabolic risk. (CDC)' },
      { title: 'Start small and build gradually', detail: 'If you are currently inactive, any increase in activity is beneficial. Start with 10-minute walks and gradually increase duration and intensity. The best exercise is the one you will actually do.' },
      { title: 'Aim for 7,000–10,000 steps per day', detail: 'Using a step-tracking app or pedometer provides motivation and feedback. Research supports significant health benefits from reaching 7,000+ daily steps.' },
    ],
    source: 'CDC Physical Activity Guidelines; WHO Global Action Plan on Physical Activity',
  },
  {
    id: 'sleep',
    icon: Moon,
    title: 'Sleep & Rest',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    border: 'border-indigo-100',
    summary:
      'Quality sleep is non-negotiable for health. Poor sleep is linked to obesity, diabetes, heart disease, depression, and impaired immunity.',
    tips: [
      { title: 'Adults need 7–9 hours per night', detail: 'The National Sleep Foundation and CDC both recommend 7–9 hours for adults. Teenagers need 8–10 hours. Consistently sleeping less than 6 hours significantly increases risk of chronic disease.' },
      { title: 'Keep a consistent sleep schedule', detail: 'Going to bed and waking at the same time every day — including weekends — regulates your circadian rhythm and improves sleep quality.' },
      { title: 'Create a sleep-friendly environment', detail: 'Keep your bedroom dark, cool (18–20°C is ideal), and quiet. Use curtains or eye masks, and consider earplugs or white noise if needed.' },
      { title: 'Avoid screens for 30–60 minutes before bed', detail: 'Blue light from phones, tablets, and computers suppresses melatonin production and delays sleep onset. Use night mode or reading under lamp instead.' },
      { title: 'Limit caffeine after 2 PM', detail: 'Caffeine has a half-life of 5–6 hours, meaning half the caffeine from a 3 PM coffee is still in your system at 8 PM — disrupting sleep quality even if you fall asleep easily.' },
    ],
    source: 'CDC Sleep and Sleep Disorders; National Sleep Foundation',
  },
  {
    id: 'hydration',
    icon: Droplets,
    title: 'Hydration',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    border: 'border-cyan-100',
    summary:
      'Water regulates body temperature, transports nutrients, removes waste, and lubricates joints. Even mild dehydration impairs cognitive function.',
    tips: [
      { title: 'Aim for 2–3 litres (8–10 cups) of fluid daily', detail: 'Total fluid needs vary with body size, climate, activity level, and health status. Hot weather, exercise, illness, and pregnancy increase fluid needs.' },
      { title: 'Use urine colour as your guide', detail: 'Pale yellow urine = well hydrated. Dark yellow or amber = drink more. Colourless = possibly over-hydrated. This is a simple, reliable daily indicator.' },
      { title: 'Drink water before, during, and after exercise', detail: 'Drink 400–600 mL of water 2 hours before exercise, then 150–250 mL every 15–20 minutes during exercise, and rehydrate after finishing.' },
      { title: 'Eat water-rich foods', detail: 'Fruits and vegetables like cucumber, watermelon, oranges, tomatoes, and leafy greens contribute significantly to daily fluid intake alongside drinking water.' },
      { title: 'Replace plain water for coffee, soda, and packaged juice', detail: 'Water has zero calories and provides pure hydration. Sugary drinks add calories with no nutritional benefit. Coconut water and buttermilk are healthy, traditional alternatives.' },
    ],
    source: 'WHO; European Food Safety Authority',
  },
  {
    id: 'hygiene-daily',
    icon: Hand,
    title: 'Personal Hygiene',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
    border: 'border-teal-100',
    summary:
      'Good personal hygiene prevents infections, promotes wellbeing, and shows respect for yourself and others around you.',
    tips: [
      { title: 'Wash hands for 20 seconds with soap and water', detail: 'Especially before eating, after using the toilet, after handling raw food, after coughing or sneezing. This is the single most effective infection prevention measure. (WHO)' },
      { title: 'Brush teeth twice daily with fluoride toothpaste', detail: 'Dental hygiene prevents cavities, gum disease, and oral infections. Floss daily and visit a dentist annually for check-ups and cleaning.' },
      { title: 'Bathe or shower regularly', detail: 'Regular bathing removes sweat, dead skin cells, bacteria, and environmental pollutants — preventing skin infections, body odour, and promoting skin health.' },
      { title: 'Keep fingernails clean and trimmed', detail: 'Bacteria and dirt accumulate easily under long nails. Keep nails trimmed and clean — especially important before preparing food or caring for others.' },
      { title: 'Cover coughs and sneezes', detail: 'Use a tissue or the inside of your elbow — never your hands. Dispose of tissues immediately and wash hands. This prevents respiratory droplet transmission of flu, colds, and COVID-19.' },
    ],
    source: 'WHO; CDC',
  },
  {
    id: 'preventive',
    icon: Shield,
    title: 'Preventive Health',
    color: 'text-primary',
    bg: 'bg-primary-50',
    border: 'border-primary-100',
    summary:
      'Prevention is always better than cure. Regular screenings and vaccinations catch problems early or prevent them entirely.',
    tips: [
      { title: 'Get vaccinated according to the national schedule', detail: 'Vaccines are the most cost-effective and powerful disease prevention tool available. Ensure all routine vaccinations are up to date — including annual flu vaccines if recommended. (WHO)' },
      { title: 'Get regular health check-ups and screenings', detail: 'Blood pressure, blood glucose, cholesterol, eye, dental, and cancer screenings (Pap smear, mammogram for women; prostate for men) catch conditions early when most treatable.' },
      { title: 'Know your family health history', detail: 'Many conditions (heart disease, diabetes, certain cancers) have strong genetic components. Knowing your family history helps guide what screenings and lifestyle modifications you need.' },
      { title: 'Avoid tobacco completely', detail: 'There is no safe level of tobacco use. Smoking causes cancer, heart disease, lung disease, and stroke. It also increases Type 2 diabetes risk by 30–40%. Quitting at any age provides significant health benefits. (WHO)' },
      { title: 'Limit alcohol or avoid it entirely', detail: 'Alcohol is a Group 1 carcinogen — there is no completely safe level. If you consume alcohol, keep it minimal. Avoid alcohol during pregnancy entirely. (WHO, IARC)' },
    ],
    source: 'WHO; Indian National Immunization Schedule; CDC',
  },
];

export default function Lifestyle() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-blue-50 py-16 md:py-24">
        <div className="container-site text-center">
          <span className="section-label">Health & Lifestyle</span>
          <h1 className="section-title mt-2 max-w-3xl mx-auto">
            Building a Healthier Life,{' '}
            <span className="gradient-text">One Habit at a Time</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Evidence-based guidance on nutrition, physical activity, sleep, hydration, 
            hygiene, and preventive health — practical information you can apply today.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="btn-secondary btn-sm"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="container-site py-4">
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
          <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <p>
            <strong>Educational Information Only:</strong> The content below is for general 
            health awareness and education. It is not medical advice. Always consult a qualified 
            healthcare professional for personal health decisions.
          </p>
        </div>
      </div>

      {/* Content Sections */}
      <div className="container-site py-8 space-y-20">
        {sections.map((section, idx) => {
          const Icon = section.icon;
          return (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              {/* Section Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-2xl ${section.bg} ${section.border} border flex items-center justify-center`}>
                  <Icon className={`w-7 h-7 ${section.color}`} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
                    Section {idx + 1}
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary">
                    {section.title}
                  </h2>
                </div>
              </div>

              {/* Summary */}
              <div className={`${section.bg} ${section.border} border rounded-2xl p-5 mb-8`}>
                <p className="text-sm md:text-base text-text-primary leading-relaxed">
                  {section.summary}
                </p>
              </div>

              {/* Macros bar (nutrition only) */}
              {section.macros && (
                <div className="card p-6 mb-8">
                  <h3 className="font-display font-semibold text-lg mb-4">Macronutrient Balance</h3>
                  <div className="space-y-4">
                    {section.macros.map((m) => (
                      <div key={m.name}>
                        <div className="flex items-center justify-between mb-1.5 text-sm">
                          <span className="font-medium text-text-primary">{m.name}</span>
                          <span className="text-text-muted">{m.percent} of daily calories</span>
                        </div>
                        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${m.color} opacity-80`}
                            style={{ width: m.percent.includes('65') ? '65%' : m.percent.includes('35') ? '35%' : '20%' }}
                          />
                        </div>
                        <p className="text-xs text-text-muted mt-1">{m.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tips Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {section.tips.map((tip, tidx) => (
                  <div key={tidx} className="card p-5 flex gap-4">
                    <div className={`w-8 h-8 rounded-full ${section.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                      <CheckCircle className={`w-4 h-4 ${section.color}`} />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-text-primary text-sm mb-1.5">
                        {tip.title}
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed">{tip.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Source */}
              <p className="text-xs text-text-muted mt-4 flex items-center gap-1.5">
                <span className="w-4 h-px bg-border inline-block" />
                Source: {section.source}
              </p>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <section className="bg-primary py-16 mt-16">
        <div className="container-site text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Test Your Health Knowledge?
          </h2>
          <p className="text-primary-200 mb-8 max-w-xl mx-auto">
            Take our interactive health quiz covering nutrition, hygiene, mental health, and more.
          </p>
          <Link to="/learn" className="btn bg-white text-primary hover:bg-gray-50 btn-lg">
            Start the Health Quiz
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

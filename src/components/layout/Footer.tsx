import { Link } from 'react-router-dom';
import { Heart, ExternalLink, Phone, AlertTriangle } from 'lucide-react';

const footerLinks = {
  'Health Topics': [
    { label: 'Mental Health', to: '/topics/mental-health' },
    { label: 'Blood Donation', to: '/topics/blood-donation' },
    { label: 'Diabetes Awareness', to: '/topics/diabetes-awareness' },
    { label: 'Anemia Awareness', to: '/topics/anemia-awareness' },
    { label: 'Nutrition & Lifestyle', to: '/topics/nutrition-lifestyle' },
    { label: 'Hygiene & Prevention', to: '/topics/hygiene-prevention' },
    { label: 'Organ Donation', to: '/topics/organ-donation' },
  ],
  'Learn': [
    { label: 'Health Quiz', to: '/learn' },
    { label: 'Myth vs Fact', to: '/learn#myths' },
    { label: 'Habit Checklist', to: '/learn#habits' },
    { label: 'Your Progress', to: '/learn#progress' },
  ],
  'Information': [
    { label: 'Health & Lifestyle', to: '/lifestyle' },
    { label: 'Resources', to: '/resources' },
    { label: 'About YRC', to: '/about' },
  ],
};

const emergencyNumbers = [
  { name: 'iCall (Mental Health)', number: '9152987821', country: 'India' },
  { name: 'Vandrevala Foundation', number: '1860-2662-345', country: 'India 24/7' },
  { name: 'Emergency Services', number: '112', country: 'India' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      {/* Emergency Banner */}
      <div className="bg-accent/10 border-b border-accent/20">
        <div className="container-site py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-2 text-accent shrink-0">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm font-semibold">Crisis Support Helplines</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {emergencyNumbers.map((e) => (
                <div key={e.number} className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-accent" />
                  <span className="text-sm text-gray-200">
                    <span className="text-gray-400 text-xs">{e.name}: </span>
                    <a
                      href={`tel:${e.number.replace(/-/g, '')}`}
                      className="font-semibold text-white hover:text-accent transition-colors"
                    >
                      {e.number}
                    </a>
                    <span className="text-gray-500 text-xs ml-1">({e.country})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-site py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-xl block">YRCHealthConnect</span>
                <span className="text-xs text-gray-400 block">Youth Red Cross Health Initiative</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5 max-w-sm">
              A health awareness and education platform developed by the Youth Red Cross (YRC). 
              Our mission is to make accurate, trusted health information accessible to college 
              students and the general public.
            </p>
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
              <p className="text-xs text-yellow-200 leading-relaxed">
                <strong className="text-yellow-300">Educational Disclaimer:</strong> This website 
                provides general health education for awareness purposes only. It is not a substitute 
                for professional medical advice, diagnosis, or treatment. Always consult a qualified 
                healthcare provider for medical concerns.
              </p>
            </div>
          </div>

          {/* Nav Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wide mb-4">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-site py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-500 text-center md:text-left">
              <p>© {new Date().getFullYear()} YRCHealthConnect — Youth Red Cross Health Awareness Initiative.</p>
              <p className="mt-1">
                Health information sourced from{' '}
                <a href="https://www.who.int" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">WHO</a>,{' '}
                <a href="https://www.cdc.gov" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">CDC</a>,{' '}
                <a href="https://www.nih.gov" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">NIH</a>, IDF, and{' '}
                <a href="https://notto.mohfw.gov.in" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">NOTTO India</a>.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <a
                href="https://www.indianredcross.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-gray-500 hover:text-white transition-colors"
              >
                Indian Red Cross Society
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

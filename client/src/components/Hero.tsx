import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'wouter';

export default function Hero() {
  const [counters, setCounters] = useState({
    experience: 0,
    cases: 0,
    settlements: 0,
    satisfaction: 0,
  });

  useEffect(() => {
    const animateCounters = () => {
      const targets = { experience: 25, cases: 5000, settlements: 120, satisfaction: 98 };
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounters({
          experience: Math.floor(targets.experience * progress),
          cases: Math.floor(targets.cases * progress),
          settlements: Math.floor(targets.settlements * progress),
          satisfaction: Math.floor(targets.satisfaction * progress),
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setCounters(targets);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    });

    const trustBar = document.getElementById('trust-bar');
    if (trustBar) {
      observer.observe(trustBar);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
        style={{
          background: `linear-gradient(135deg, rgba(10, 14, 39, 0.7) 0%, rgba(26, 31, 58, 0.7) 100%), 
                       url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=800&fit=crop') center/cover`,
        }}
      >
        {/* Radial Gradient Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
                         radial-gradient(circle at 80% 80%, rgba(74, 144, 226, 0.05) 0%, transparent 50%)`,
          }}
        />

        {/* Hero Content */}
        <div className="text-center z-10 max-w-4xl px-4 md:px-8 animate-fade-in-up">
          <h1
            className="mb-6 animate-slide-in-down"
            style={{
              color: '#ffffff',
              textShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
            }}
          >
            Justice Backed By Strategy & Experience
          </h1>

          <p
            className="text-lg md:text-xl font-light tracking-wide mb-8 animate-slide-in-up"
            style={{
              color: '#e0e0e0',
              textShadow: '0 5px 15px rgba(0, 0, 0, 0.5)',
              animationDelay: '0.2s',
            }}
          >
            Trusted legal representation for over 25 years. We fight for your rights with unwavering commitment and proven results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center mb-12 animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
            <Link href="/contact">
              <a className="btn btn-primary">Free Consultation</a>
            </Link>
            <Link href="/practice-areas">
              <a className="btn">Practice Areas</a>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-custom"
          style={{ color: '#d4af37' }}
        >
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Trust Bar */}
      <section
        id="trust-bar"
        className="py-16 md:py-20"
        style={{
          background: `linear-gradient(90deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)`,
          borderTop: `1px solid rgba(212, 175, 55, 0.2)`,
          borderBottom: `1px solid rgba(212, 175, 55, 0.2)`,
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {/* Years of Experience */}
            <div className="fade-in visible">
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
              >
                {counters.experience}+
              </div>
              <p style={{ color: '#a0a0a0', fontSize: '0.95rem' }}>Years of Experience</p>
            </div>

            {/* Cases Won */}
            <div className="fade-in visible">
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
              >
                {counters.cases.toLocaleString()}+
              </div>
              <p style={{ color: '#a0a0a0', fontSize: '0.95rem' }}>Cases Won</p>
            </div>

            {/* Settlements */}
            <div className="fade-in visible">
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
              >
                ${counters.settlements}M+
              </div>
              <p style={{ color: '#a0a0a0', fontSize: '0.95rem' }}>Settlements</p>
            </div>

            {/* Client Satisfaction */}
            <div className="fade-in visible">
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
              >
                {counters.satisfaction}%
              </div>
              <p style={{ color: '#a0a0a0', fontSize: '0.95rem' }}>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

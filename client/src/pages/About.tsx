import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Award, Users, Zap, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of legal practice and client service in everything we do.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with our clients to understand their goals and develop tailored strategies.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We embrace new legal strategies and technologies to better serve our clients.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We operate with unwavering honesty and ethical principles in all our dealings.',
    },
  ];

  return (
    <div style={{ backgroundColor: '#0a0e27' }}>
      <Navigation />

      {/* Hero Section */}
      <section
        className="min-h-[60vh] flex items-center justify-center pt-20"
        style={{
          background: `linear-gradient(135deg, rgba(10, 14, 39, 0.9) 0%, rgba(26, 31, 58, 0.9) 100%)`,
        }}
      >
        <div className="text-center max-w-3xl px-4">
          <h1 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '3rem' }}>
            About Blackstone & Hale
          </h1>
          <p style={{ color: '#e0e0e0', marginTop: '1rem', fontSize: '1.1rem' }}>
            A legacy of legal excellence and unwavering commitment to our clients
          </p>
        </div>
      </section>

      {/* Firm History */}
      <section className="py-20" style={{ backgroundColor: '#1a1f3a' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="fade-in visible">
              <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
                Our Story
              </h2>
              <p style={{ color: '#e0e0e0', marginBottom: '1rem', lineHeight: '1.8' }}>
                Founded in 1999, Blackstone & Hale emerged from a vision to provide sophisticated, results-driven legal representation to individuals and corporations alike. What began as a small partnership has grown into one of the region's most respected law firms.
              </p>
              <p style={{ color: '#e0e0e0', marginBottom: '1rem', lineHeight: '1.8' }}>
                Over more than two decades, we have built our reputation on a foundation of legal excellence, client-focused service, and an unwavering commitment to achieving the best possible outcomes. Our attorneys have successfully handled thousands of cases across multiple practice areas, securing billions in settlements and verdicts for our clients.
              </p>
              <p style={{ color: '#e0e0e0', lineHeight: '1.8' }}>
                Today, Blackstone & Hale stands as a beacon of legal excellence, known for our strategic approach, courtroom prowess, and dedication to our clients' success.
              </p>
            </div>
            <div
              className="fade-in visible h-96 rounded-lg overflow-hidden border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(45, 49, 66, 1) 0%, rgba(26, 31, 58, 1) 100%)',
                backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=500&fit=crop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderColor: '#d4af37',
              }}
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20" style={{ backgroundColor: '#0a0e27' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
              Our Core Values
            </h2>
            <p style={{ color: '#a0a0a0' }}>
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="fade-in visible p-8 rounded-lg text-center border-2 transition-all duration-400 hover:shadow-lg hover:-translate-y-2"
                  style={{
                    background: `linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)`,
                    borderColor: '#d4af37',
                  }}
                >
                  <Icon size={48} style={{ color: '#d4af37', margin: '0 auto 1rem' }} />
                  <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', marginBottom: '0.5rem' }}>
                    {value.title}
                  </h3>
                  <p style={{ color: '#a0a0a0', lineHeight: '1.6' }}>
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20" style={{ backgroundColor: '#1a1f3a' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
              Why Choose Blackstone & Hale?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="fade-in visible p-8 rounded-lg" style={{ background: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
              <h3 style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', marginBottom: '1rem' }}>
                Proven Track Record
              </h3>
              <p style={{ color: '#a0a0a0', lineHeight: '1.6' }}>
                Over 25 years of successful case outcomes, with billions in settlements and verdicts secured for our clients.
              </p>
            </div>

            <div className="fade-in visible p-8 rounded-lg" style={{ background: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
              <h3 style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', marginBottom: '1rem' }}>
                Expert Attorneys
              </h3>
              <p style={{ color: '#a0a0a0', lineHeight: '1.6' }}>
                Our team consists of highly experienced attorneys with deep expertise across multiple practice areas.
              </p>
            </div>

            <div className="fade-in visible p-8 rounded-lg" style={{ background: 'rgba(212, 175, 55, 0.05)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
              <h3 style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', marginBottom: '1rem' }}>
                Client-Focused Service
              </h3>
              <p style={{ color: '#a0a0a0', lineHeight: '1.6' }}>
                We prioritize our clients' needs and maintain transparent communication throughout the legal process.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

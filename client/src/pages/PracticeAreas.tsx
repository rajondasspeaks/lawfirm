import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Briefcase, Gavel, Home, Heart, Shield, FileText, X } from 'lucide-react';

const practiceAreasData = [
  {
    id: 1,
    name: 'Corporate Law',
    icon: Briefcase,
    shortDescription: 'Strategic corporate counsel for mergers, acquisitions, contracts, and business litigation.',
    fullDescription: 'Our corporate law team provides comprehensive legal services to businesses of all sizes. We specialize in mergers and acquisitions, contract negotiation, corporate governance, and business litigation. We help companies navigate complex regulatory environments and protect their interests at every level.',
  },
  {
    id: 2,
    name: 'Litigation',
    icon: Gavel,
    shortDescription: 'Aggressive representation in civil and commercial disputes with proven trial experience.',
    fullDescription: 'With decades of trial experience, our litigation team is prepared to fight for your rights in the courtroom. We handle complex civil disputes, commercial litigation, and appellate matters. Our strategic approach and courtroom expertise have resulted in favorable outcomes for our clients.',
  },
  {
    id: 3,
    name: 'Real Estate',
    icon: Home,
    shortDescription: 'Expert guidance in property transactions, disputes, and real estate development.',
    fullDescription: 'Our real estate lawyers provide comprehensive services for residential and commercial property matters. From purchase and sale transactions to complex development projects and property disputes, we protect your interests and ensure smooth transactions.',
  },
  {
    id: 4,
    name: 'Family Law',
    icon: Heart,
    shortDescription: 'Compassionate yet aggressive representation in divorce, custody, and family matters.',
    fullDescription: 'We understand that family matters are deeply personal. Our compassionate yet aggressive approach ensures your rights and your family\'s future are protected. We handle divorces, custody disputes, child support, and all family law matters with sensitivity and expertise.',
  },
  {
    id: 5,
    name: 'Criminal Defense',
    icon: Shield,
    shortDescription: 'Vigorous defense for individuals facing criminal charges at all levels.',
    fullDescription: 'Our criminal defense attorneys have extensive experience defending clients facing federal and state charges. We provide aggressive representation, protect your constitutional rights, and work tirelessly to achieve the best possible outcome for your case.',
  },
  {
    id: 6,
    name: 'Estate Planning',
    icon: FileText,
    shortDescription: 'Comprehensive estate planning and probate services for peace of mind.',
    fullDescription: 'We help individuals and families plan for the future through wills, trusts, and comprehensive estate planning. Our probate attorneys also guide families through the estate administration process with expertise and compassion.',
  },
];

export default function PracticeAreas() {
  const [selectedArea, setSelectedArea] = useState<typeof practiceAreasData[0] | null>(null);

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
            Our Practice Areas
          </h1>
          <p style={{ color: '#e0e0e0', marginTop: '1rem', fontSize: '1.1rem' }}>
            Comprehensive legal solutions across multiple disciplines
          </p>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="py-20" style={{ backgroundColor: '#0a0e27' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreasData.map((area) => {
              const IconComponent = area.icon;
              return (
                <div
                  key={area.id}
                  className="fade-in visible p-8 rounded-sm border-2 transition-all duration-400 cursor-pointer hover:shadow-lg hover:-translate-y-2"
                  style={{
                    background: `linear-gradient(135deg, rgba(26, 31, 58, 1) 0%, rgba(45, 49, 66, 1) 100%)`,
                    borderColor: '#d4af37',
                  }}
                  onClick={() => setSelectedArea(area)}
                >
                  <IconComponent size={48} style={{ color: '#d4af37', marginBottom: '1rem' }} />
                  <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.5rem', marginBottom: '1rem' }}>
                    {area.name}
                  </h3>
                  <p style={{ color: '#a0a0a0', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    {area.shortDescription}
                  </p>
                  <button className="btn" onClick={(e) => {
                    e.stopPropagation();
                    setSelectedArea(area);
                  }}>
                    Learn More
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selectedArea && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
          onClick={() => setSelectedArea(null)}
        >
          <div
            className="bg-[#1a1f3a] rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 relative animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 p-2 hover:bg-[#2d3142] rounded-lg transition-colors"
              onClick={() => setSelectedArea(null)}
              style={{ color: '#d4af37' }}
            >
              <X size={24} />
            </button>

            <div className="flex items-center gap-4 mb-6">
              {selectedArea.icon && (
                <selectedArea.icon size={48} style={{ color: '#d4af37' }} />
              )}
              <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem' }}>
                {selectedArea.name}
              </h2>
            </div>

            <p style={{ color: '#e0e0e0', lineHeight: '1.8', marginBottom: '2rem' }}>
              {selectedArea.fullDescription}
            </p>

            <button
              className="btn btn-primary"
              onClick={() => {
                setSelectedArea(null);
                window.location.href = '/contact';
              }}
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

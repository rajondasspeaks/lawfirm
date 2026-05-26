import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Mail, Phone, Award, BookOpen } from 'lucide-react';

const attorneysData = [
  {
    id: 1,
    name: 'Margaret Blackstone',
    title: 'Senior Partner & Founder',
    bio: 'With over 30 years of legal experience, Margaret founded Blackstone & Hale with a vision to provide exceptional legal representation. She specializes in complex litigation and corporate law.',
    specializations: ['Corporate Law', 'Litigation', 'Mergers & Acquisitions'],
    barAdmissions: ['New York', 'Federal Court (SDNY)', 'Second Circuit Court of Appeals'],
    education: ['Harvard Law School (J.D.)', 'Yale University (B.A. in Political Science)'],
    email: 'margaret@blackstonehale.com',
    phone: '(212) 555-0100',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
  },
  {
    id: 2,
    name: 'James Hale',
    title: 'Senior Partner',
    bio: 'James brings 28 years of expertise in family law and estate planning. His compassionate approach combined with aggressive advocacy has helped countless families navigate difficult transitions.',
    specializations: ['Family Law', 'Estate Planning', 'Probate'],
    barAdmissions: ['New York', 'New Jersey', 'Connecticut'],
    education: ['Columbia Law School (J.D.)', 'Princeton University (B.A. in Economics)'],
    email: 'james@blackstonehale.com',
    phone: '(212) 555-0101',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
  },
  {
    id: 3,
    name: 'Dr. Sarah Chen',
    title: 'Partner - Criminal Defense',
    bio: 'Sarah is a renowned criminal defense attorney with 22 years of trial experience. She has successfully defended high-profile cases and is known for her meticulous case preparation.',
    specializations: ['Criminal Defense', 'White Collar Crime', 'Appeals'],
    barAdmissions: ['New York', 'Federal Court (EDNY)', 'Second Circuit Court of Appeals'],
    education: ['Yale Law School (J.D.)', 'Stanford University (Ph.D. in Law & Technology)'],
    email: 'sarah@blackstonehale.com',
    phone: '(212) 555-0102',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop',
  },
  {
    id: 4,
    name: 'Robert Martinez',
    title: 'Partner - Real Estate',
    bio: 'Robert specializes in complex real estate transactions and development projects. With 20 years of experience, he has guided clients through some of the city\'s most significant property deals.',
    specializations: ['Real Estate', 'Commercial Transactions', 'Development'],
    barAdmissions: ['New York', 'New Jersey'],
    education: ['NYU Law School (J.D.)', 'University of Pennsylvania (B.S. in Finance)'],
    email: 'robert@blackstonehale.com',
    phone: '(212) 555-0103',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
  },
];

export default function Attorneys() {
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
            Our Attorneys
          </h1>
          <p style={{ color: '#e0e0e0', marginTop: '1rem', fontSize: '1.1rem' }}>
            Experienced legal professionals dedicated to your success
          </p>
        </div>
      </section>

      {/* Attorneys Grid */}
      <section className="py-20" style={{ backgroundColor: '#0a0e27' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {attorneysData.map((attorney) => (
              <div
                key={attorney.id}
                className="fade-in visible rounded-lg overflow-hidden border transition-all duration-400 hover:shadow-xl hover:-translate-y-2"
                style={{
                  background: `linear-gradient(135deg, rgba(26, 31, 58, 1) 0%, rgba(45, 49, 66, 1) 100%)`,
                  borderColor: '#d4af37',
                }}
              >
                {/* Attorney Image */}
                <div
                  className="h-80 bg-cover bg-center relative overflow-hidden"
                  style={{
                    backgroundImage: `url('${attorney.image}')`,
                    borderBottom: `2px solid rgba(212, 175, 55, 0.2)`,
                  }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(10, 14, 39, 0.3) 100%)',
                    }}
                  />
                </div>

                {/* Attorney Info */}
                <div className="p-8">
                  <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    {attorney.name}
                  </h3>
                  <p style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '1px', marginBottom: '1rem', textTransform: 'uppercase' }}>
                    {attorney.title}
                  </p>

                  <p style={{ color: '#a0a0a0', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    {attorney.bio}
                  </p>

                  {/* Specializations */}
                  <div className="mb-4">
                    <p style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                      Specializations
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {attorney.specializations.map((spec, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 rounded-full"
                          style={{
                            background: 'rgba(212, 175, 55, 0.1)',
                            color: '#d4af37',
                            border: '1px solid rgba(212, 175, 55, 0.3)',
                          }}
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bar Admissions */}
                  <div className="mb-4 flex items-start gap-2">
                    <Award size={16} style={{ color: '#d4af37', marginTop: '0.25rem', flexShrink: 0 }} />
                    <div>
                      <p style={{ color: '#a0a0a0', fontSize: '0.85rem' }}>
                        {attorney.barAdmissions.join(', ')}
                      </p>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="mb-6 flex items-start gap-2">
                    <BookOpen size={16} style={{ color: '#d4af37', marginTop: '0.25rem', flexShrink: 0 }} />
                    <div>
                      {attorney.education.map((edu, idx) => (
                        <p key={idx} style={{ color: '#a0a0a0', fontSize: '0.85rem' }}>
                          {edu}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="flex gap-4 pt-4" style={{ borderTop: '1px solid rgba(212, 175, 55, 0.1)' }}>
                    <a
                      href={`mailto:${attorney.email}`}
                      className="flex items-center gap-2 text-sm transition-colors hover:text-[#d4af37]"
                      style={{ color: '#e0e0e0' }}
                    >
                      <Mail size={16} />
                      Email
                    </a>
                    <a
                      href={`tel:${attorney.phone}`}
                      className="flex items-center gap-2 text-sm transition-colors hover:text-[#d4af37]"
                      style={{ color: '#e0e0e0' }}
                    >
                      <Phone size={16} />
                      Call
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

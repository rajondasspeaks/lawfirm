import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

const caseResultsData = [
  {
    id: 1,
    amount: '$8.5M',
    caseTitle: 'Product Liability Settlement',
    caseType: 'Personal Injury',
    outcome: 'Secured maximum compensation for injured plaintiffs in a complex product liability case involving defective manufacturing.',
  },
  {
    id: 2,
    amount: '$12.3M',
    caseTitle: 'Corporate Acquisition Defense',
    caseType: 'Corporate Law',
    outcome: 'Successfully defended client in multi-million dollar acquisition dispute, protecting shareholder interests.',
  },
  {
    id: 3,
    amount: '$5.7M',
    caseTitle: 'Medical Malpractice Verdict',
    caseType: 'Personal Injury',
    outcome: 'Won significant jury verdict in medical malpractice case, securing full compensation for damages.',
  },
  {
    id: 4,
    amount: '$15.2M',
    caseTitle: 'Commercial Real Estate Dispute',
    caseType: 'Real Estate',
    outcome: 'Resolved complex commercial real estate dispute involving multiple parties and regulatory issues.',
  },
  {
    id: 5,
    amount: '$3.1M',
    caseTitle: 'Criminal Defense - Acquittal',
    caseType: 'Criminal Defense',
    outcome: 'Achieved complete acquittal for client facing serious federal charges through vigorous defense.',
  },
  {
    id: 6,
    amount: '$6.8M',
    caseTitle: 'Family Law Settlement',
    caseType: 'Family Law',
    outcome: 'Negotiated favorable settlement protecting client\'s assets and ensuring fair custody arrangements.',
  },
  {
    id: 7,
    amount: '$9.4M',
    caseTitle: 'Estate Dispute Resolution',
    caseType: 'Estate Planning',
    outcome: 'Successfully resolved complex estate dispute involving multiple beneficiaries and significant assets.',
  },
  {
    id: 8,
    amount: '$11.6M',
    caseTitle: 'Litigation Settlement',
    caseType: 'Litigation',
    outcome: 'Secured favorable settlement in high-stakes commercial litigation case after aggressive negotiations.',
  },
];

export default function CaseResults() {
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
            Case Results
          </h1>
          <p style={{ color: '#e0e0e0', marginTop: '1rem', fontSize: '1.1rem' }}>
            Proven track record of successful outcomes and significant settlements
          </p>
        </div>
            <Footer />
    </section>

      {/* Results Grid */}
      <section className="py-20" style={{ backgroundColor: '#0a0e27' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseResultsData.map((caseResult, idx) => (
              <div
                key={caseResult.id}
                className="fade-in visible p-8 rounded-sm border-2 transition-all duration-400 hover:shadow-lg hover:-translate-y-2 text-center"
                style={{
                  background: `linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)`,
                  borderColor: '#d4af37',
                  animationDelay: `${idx * 50}ms`,
                }}
              >
                <div
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {caseResult.amount}
                </div>

                <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', marginBottom: '0.5rem' }}>
                  {caseResult.caseTitle}
                </h3>

                <p
                  className="text-sm font-semibold uppercase tracking-wider mb-4"
                  style={{ color: '#d4af37' }}
                >
                  {caseResult.caseType}
                </p>

                <p style={{ color: '#a0a0a0', lineHeight: '1.6', marginBottom: '1rem' }}>
                  {caseResult.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
            <Footer />
    </section>

      {/* Summary Section */}
      <section
        className="py-20"
        style={{
          background: `linear-gradient(135deg, rgba(26, 31, 58, 1) 0%, rgba(10, 14, 39, 1) 100%)`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '2rem' }}>
            Why Choose Blackstone & Hale?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
              >
                $72.6M+
              </div>
              <p style={{ color: '#e0e0e0' }}>Total Settlements & Verdicts</p>
            </div>

            <div>
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
              >
                98%
              </div>
              <p style={{ color: '#e0e0e0' }}>Client Satisfaction Rate</p>
            </div>

            <div>
              <div
                className="text-3xl font-bold mb-2"
                style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
              >
                25+
              </div>
              <p style={{ color: '#e0e0e0' }}>Years of Combined Experience</p>
            </div>
          </div>
        </div>
            <Footer />
    </section>
    </div>
  );
}

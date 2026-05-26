import { Link } from 'wouter';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const faqData = [
  {
    id: 1,
    question: 'What should I do if I\'ve been injured?',
    answer: 'If you\'ve been injured due to someone else\'s negligence, contact us immediately. We can help you understand your rights and pursue compensation for your injuries.',
  },
  {
    id: 2,
    question: 'How much does a consultation cost?',
    answer: 'Our initial consultation is completely free. We offer no-obligation consultations to discuss your legal matter and determine how we can help.',
  },
  {
    id: 3,
    question: 'What are your fees?',
    answer: 'We work on contingency for personal injury cases, meaning you only pay if we win. For other matters, we offer flexible fee arrangements.',
  },
  {
    id: 4,
    question: 'How long does a case typically take?',
    answer: 'The timeline depends on the complexity of your case. Some matters resolve quickly, while others may take longer. We\'ll keep you informed throughout the process.',
  },
  {
    id: 5,
    question: 'Do you handle appeals?',
    answer: 'Yes, our experienced appellate attorneys handle appeals at all levels, including state and federal courts.',
  },
  {
    id: 6,
    question: 'Can I reach you outside business hours?',
    answer: 'For emergencies, we have an after-hours contact number. Please call our main line for urgent matters.',
  },
];

export default function Footer() {
  return (
    <>
      {/* FAQ Section */}
      <section className="py-20" style={{ backgroundColor: '#0a0e27' }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: '#a0a0a0' }}>
              Find answers to common questions about our services
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq) => (
              <details
                key={faq.id}
                className="group p-6 rounded-lg border-2 transition-all duration-300 cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, rgba(26, 31, 58, 1) 0%, rgba(45, 49, 66, 1) 100%)',
                  borderColor: 'rgba(212, 175, 55, 0.2)',
                }}
              >
                <summary
                  className="flex justify-between items-center list-none"
                  style={{ color: '#ffffff', fontWeight: '600' }}
                >
                  <span>{faq.question}</span>
                  <span
                    className="transition-transform duration-300 group-open:rotate-180"
                    style={{ color: '#d4af37' }}
                  >
                    ▼
                  </span>
                </summary>
                <p
                  className="mt-4 pt-4 transition-all duration-300"
                  style={{
                    color: '#a0a0a0',
                    borderTop: '1px solid rgba(212, 175, 55, 0.1)',
                  }}
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: '#0a0e27',
          borderTop: '1px solid rgba(212, 175, 55, 0.1)',
          padding: '3rem 2rem 1.5rem',
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Footer Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* About */}
            <div>
              <h4 style={{ color: '#d4af37', fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
                About Us
              </h4>
              <p style={{ color: '#a0a0a0', fontSize: '0.9rem', lineHeight: '1.6' }}>
                Blackstone & Hale is a premier law firm dedicated to providing exceptional legal representation and achieving outstanding results for our clients.
              </p>
            </div>

            {/* Practice Areas */}
            <div>
              <h4 style={{ color: '#d4af37', fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
                Practice Areas
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {['Corporate Law', 'Litigation', 'Real Estate', 'Family Law', 'Criminal Defense', 'Estate Planning'].map((area) => (
                  <li key={area} className="mb-2">
                    <a
                      href="/practice-areas"
                      style={{ color: '#a0a0a0', textDecoration: 'none', fontSize: '0.9rem' }}
                      className="hover:text-[#d4af37] transition-colors"
                    >
                      {area}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ color: '#d4af37', fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
                Quick Links
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  { label: 'Home', href: '/' },
                  { label: 'Attorneys', href: '/attorneys' },
                  { label: 'Case Results', href: '/case-results' },
                  { label: 'Blog', href: '/blog' },
                  { label: 'Contact', href: '/contact' },
                ].map((link) => (
                  <li key={link.href} className="mb-2">
                    <Link href={link.href}>
                      <a
                        style={{ color: '#a0a0a0', textDecoration: 'none', fontSize: '0.9rem' }}
                        className="hover:text-[#d4af37] transition-colors"
                      >
                        {link.label}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 style={{ color: '#d4af37', fontSize: '1rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
                Contact
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin size={16} style={{ color: '#d4af37', marginTop: '2px', flexShrink: 0 }} />
                  <p style={{ color: '#a0a0a0', fontSize: '0.9rem', margin: 0 }}>
                    123 Legal Plaza<br />
                    New York, NY 10001
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} style={{ color: '#d4af37', flexShrink: 0 }} />
                  <a href="tel:+12125550100" style={{ color: '#a0a0a0', textDecoration: 'none', fontSize: '0.9rem' }} className="hover:text-[#d4af37] transition-colors">
                    (212) 555-0100
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} style={{ color: '#d4af37', flexShrink: 0 }} />
                  <a href="mailto:info@blackstonehale.com" style={{ color: '#a0a0a0', textDecoration: 'none', fontSize: '0.9rem' }} className="hover:text-[#d4af37] transition-colors">
                    info@blackstonehale.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mb-8 pb-8" style={{ borderTop: '1px solid rgba(212, 175, 55, 0.1)' }}>
            <div className="flex justify-center gap-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 flex items-center justify-center rounded-full border-2 transition-all duration-300 hover:bg-[#d4af37] hover:text-[#0a0e27]"
                    style={{
                      borderColor: '#d4af37',
                      color: '#d4af37',
                    }}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Bottom */}
          <div
            className="text-center py-6"
            style={{
              borderTop: '1px solid rgba(212, 175, 55, 0.1)',
              color: '#a0a0a0',
              fontSize: '0.85rem',
            }}
          >
            <p style={{ margin: '0 0 0.5rem 0' }}>
              © 2026 Blackstone & Hale Attorneys. All rights reserved.
            </p>
            <p style={{ margin: 0 }}>
              This website is for informational purposes only and does not constitute legal advice. Please consult with an attorney for legal matters.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

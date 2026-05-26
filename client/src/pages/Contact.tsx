import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { Mail, Phone, MapPin } from 'lucide-react';

const caseTypes = [
  'Corporate Law',
  'Litigation',
  'Real Estate',
  'Family Law',
  'Criminal Defense',
  'Estate Planning',
  'Personal Injury',
  'Other',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    caseType: '',
    preferredContactMethod: 'email' as const,
    message: '',
  });

  useEffect(() => {
    // Check if there's lead data from chat widget
    const leadDataStr = sessionStorage.getItem('leadData');
    if (leadDataStr) {
      try {
        const leadData = JSON.parse(leadDataStr);
        setFormData((prev) => ({
          ...prev,
          name: leadData.name || '',
          email: leadData.email || '',
          phone: leadData.phone || '',
          caseType: leadData.caseType || '',
          message: leadData.caseDescription || '',
        }));
        // Clear the session storage after using it
        sessionStorage.removeItem('leadData');
      } catch (error) {
        console.error('Error parsing lead data:', error);
      }
    }
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const createConsultation = trpc.consultations.create.useMutation({
    onSuccess: () => {
      toast.success('Consultation request submitted! We will contact you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        caseType: '',
        preferredContactMethod: 'email',
        message: '',
      });
      setIsSubmitting(false);
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to submit consultation request');
      setIsSubmitting(false);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.caseType || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    await createConsultation.mutateAsync(formData);
    // Clear any remaining lead data
    sessionStorage.removeItem('leadData');
  };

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
            Get in Touch
          </h1>
          <p style={{ color: '#e0e0e0', marginTop: '1rem', fontSize: '1.1rem' }}>
            Schedule your free consultation with our experienced legal team
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20" style={{ backgroundColor: '#0a0e27' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.8rem', marginBottom: '2rem' }}>
                Contact Information
              </h2>

              {/* Address */}
              <div className="mb-8 flex gap-4 p-6 rounded-lg" style={{ background: 'rgba(212, 175, 55, 0.05)', borderLeft: '3px solid #d4af37' }}>
                <MapPin size={24} style={{ color: '#d4af37', flexShrink: 0 }} />
                <div>
                  <h4 style={{ color: '#d4af37', fontWeight: '600', marginBottom: '0.5rem' }}>Address</h4>
                  <p style={{ color: '#a0a0a0' }}>
                    123 Legal Plaza<br />
                    New York, NY 10001<br />
                    United States
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="mb-8 flex gap-4 p-6 rounded-lg" style={{ background: 'rgba(212, 175, 55, 0.05)', borderLeft: '3px solid #d4af37' }}>
                <Phone size={24} style={{ color: '#d4af37', flexShrink: 0 }} />
                <div>
                  <h4 style={{ color: '#d4af37', fontWeight: '600', marginBottom: '0.5rem' }}>Phone</h4>
                  <a href="tel:+12125550100" style={{ color: '#a0a0a0', textDecoration: 'none' }} className="hover:text-[#d4af37] transition-colors">
                    (212) 555-0100
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 p-6 rounded-lg" style={{ background: 'rgba(212, 175, 55, 0.05)', borderLeft: '3px solid #d4af37' }}>
                <Mail size={24} style={{ color: '#d4af37', flexShrink: 0 }} />
                <div>
                  <h4 style={{ color: '#d4af37', fontWeight: '600', marginBottom: '0.5rem' }}>Email</h4>
                  <a href="mailto:info@blackstonehale.com" style={{ color: '#a0a0a0', textDecoration: 'none' }} className="hover:text-[#d4af37] transition-colors">
                    info@blackstonehale.com
                  </a>
                </div>
              </div>
            </div>

            {/* Consultation Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="p-8 rounded-lg" style={{ background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(212, 175, 55, 0.02) 100%)', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
                <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.5rem', marginBottom: '2rem' }}>
                  Free Consultation Form
                </h3>

                {/* Name */}
                <div className="mb-6">
                  <label style={{ color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-sm border-2 transition-all duration-300"
                    style={{
                      background: 'rgba(212, 175, 55, 0.05)',
                      borderColor: 'rgba(212, 175, 55, 0.2)',
                      color: '#ffffff',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#d4af37';
                      e.target.style.background = 'rgba(212, 175, 55, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                      e.target.style.background = 'rgba(212, 175, 55, 0.05)';
                    }}
                  />
                </div>

                {/* Email */}
                <div className="mb-6">
                  <label style={{ color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-sm border-2 transition-all duration-300"
                    style={{
                      background: 'rgba(212, 175, 55, 0.05)',
                      borderColor: 'rgba(212, 175, 55, 0.2)',
                      color: '#ffffff',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#d4af37';
                      e.target.style.background = 'rgba(212, 175, 55, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                      e.target.style.background = 'rgba(212, 175, 55, 0.05)';
                    }}
                  />
                </div>

                {/* Phone */}
                <div className="mb-6">
                  <label style={{ color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(212) 555-0100"
                    className="w-full px-4 py-3 rounded-sm border-2 transition-all duration-300"
                    style={{
                      background: 'rgba(212, 175, 55, 0.05)',
                      borderColor: 'rgba(212, 175, 55, 0.2)',
                      color: '#ffffff',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#d4af37';
                      e.target.style.background = 'rgba(212, 175, 55, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                      e.target.style.background = 'rgba(212, 175, 55, 0.05)';
                    }}
                  />
                </div>

                {/* Case Type */}
                <div className="mb-6">
                  <label style={{ color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}>
                    Case Type *
                  </label>
                  <select
                    name="caseType"
                    value={formData.caseType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border-2 transition-all duration-300"
                    style={{
                      background: 'rgba(212, 175, 55, 0.05)',
                      borderColor: 'rgba(212, 175, 55, 0.2)',
                      color: '#ffffff',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#d4af37';
                      e.target.style.background = 'rgba(212, 175, 55, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                      e.target.style.background = 'rgba(212, 175, 55, 0.05)';
                    }}
                  >
                    <option value="">Select a case type...</option>
                    {caseTypes.map((type) => (
                      <option key={type} value={type} style={{ background: '#1a1f3a', color: '#ffffff' }}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Contact Method */}
                <div className="mb-6">
                  <label style={{ color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}>
                    Preferred Contact Method *
                  </label>
                  <select
                    name="preferredContactMethod"
                    value={formData.preferredContactMethod}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border-2 transition-all duration-300"
                    style={{
                      background: 'rgba(212, 175, 55, 0.05)',
                      borderColor: 'rgba(212, 175, 55, 0.2)',
                      color: '#ffffff',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#d4af37';
                      e.target.style.background = 'rgba(212, 175, 55, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                      e.target.style.background = 'rgba(212, 175, 55, 0.05)';
                    }}
                  >
                    <option value="email" style={{ background: '#1a1f3a', color: '#ffffff' }}>Email</option>
                    <option value="phone" style={{ background: '#1a1f3a', color: '#ffffff' }}>Phone</option>
                    <option value="both" style={{ background: '#1a1f3a', color: '#ffffff' }}>Both</option>
                  </select>
                </div>

                {/* Message */}
                <div className="mb-8">
                  <label style={{ color: '#ffffff', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}>
                    Case Details *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your legal matter..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-sm border-2 transition-all duration-300 resize-none"
                    style={{
                      background: 'rgba(212, 175, 55, 0.05)',
                      borderColor: 'rgba(212, 175, 55, 0.2)',
                      color: '#ffffff',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#d4af37';
                      e.target.style.background = 'rgba(212, 175, 55, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                      e.target.style.background = 'rgba(212, 175, 55, 0.05)';
                    }}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Consultation Request'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

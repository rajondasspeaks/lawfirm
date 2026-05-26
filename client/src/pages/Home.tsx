import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0e27' }}>
      <Navigation />
      <Hero />
      
      {/* Testimonials Section */}
      <TestimonialsCarousel />

      {/* About Section */}
      <section className="py-20" style={{ backgroundColor: '#1a1f3a' }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="fade-in visible">
              <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
                About Our Firm
              </h2>
              <p style={{ color: '#e0e0e0', marginBottom: '1rem', lineHeight: '1.8' }}>
                Blackstone & Hale Attorneys stands as a beacon of legal excellence in the American legal landscape. Since our founding, we have been committed to providing sophisticated, strategic, and powerful legal representation to individuals and corporations alike.
              </p>
              <p style={{ color: '#e0e0e0', marginBottom: '2rem', lineHeight: '1.8' }}>
                Our firm combines traditional legal expertise with innovative problem-solving approaches. We understand that every case is unique, and we tailor our strategies to achieve the best possible outcomes for our clients.
              </p>
              <a href="/practice-areas" className="btn btn-primary">Explore Our Services</a>
            </div>
            <div
              className="fade-in visible h-96 rounded-lg overflow-hidden border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(45, 49, 66, 1) 0%, rgba(26, 31, 58, 1) 100%)',
                backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=500&fit=crop)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderColor: '#d4af37',
              }}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonialsData = [
  {
    id: 1,
    name: 'John Anderson',
    title: 'CEO, Tech Innovations Inc.',
    caseType: 'Corporate Law',
    rating: 5,
    testimonial: 'Blackstone & Hale guided us through a complex acquisition that could have derailed our company. Their strategic expertise and attention to detail were invaluable. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    title: 'Business Owner',
    caseType: 'Litigation',
    rating: 5,
    testimonial: 'When we faced a challenging commercial dispute, Margaret Blackstone\'s team fought tirelessly for us. The outcome exceeded our expectations. We couldn\'t have asked for better representation.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    name: 'Michael Chen',
    title: 'Property Developer',
    caseType: 'Real Estate',
    rating: 5,
    testimonial: 'Robert Martinez\'s expertise in real estate law saved us thousands of dollars on a major development project. His attention to regulatory details is exceptional.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
  },
  {
    id: 4,
    name: 'Jennifer Williams',
    title: 'Individual Client',
    caseType: 'Family Law',
    rating: 5,
    testimonial: 'James Hale handled my divorce with compassion and professionalism. He protected my interests while keeping the process as smooth as possible. I\'m grateful for his guidance.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
  {
    id: 5,
    name: 'David Thompson',
    title: 'Criminal Defense Client',
    caseType: 'Criminal Defense',
    rating: 5,
    testimonial: 'Dr. Sarah Chen\'s defense strategy was brilliant. She believed in me when others didn\'t. The acquittal was the best outcome possible. I owe her everything.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
    setAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    setAutoPlay(false);
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="py-20" style={{ backgroundColor: '#1a1f3a' }}>
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', marginBottom: '1rem' }}>
            Client Testimonials
          </h2>
          <p style={{ color: '#a0a0a0' }}>
            Hear from our satisfied clients about their experiences
          </p>
        </div>

        {/* Carousel */}
        <div
          className="p-12 rounded-lg border-2 relative"
          style={{
            background: `linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)`,
            borderColor: '#d4af37',
          }}
        >
          <div className="flex items-center gap-8 mb-8">
            {/* Avatar */}
            <div
              className="w-20 h-20 rounded-full flex-shrink-0 border-2"
              style={{
                backgroundImage: `url('${currentTestimonial.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderColor: '#d4af37',
              }}
            />

            {/* Testimonial Info */}
            <div className="flex-1">
              <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', marginBottom: '0.25rem' }}>
                {currentTestimonial.name}
              </h3>
              <p style={{ color: '#d4af37', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                {currentTestimonial.title}
              </p>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} style={{ color: '#d4af37', fill: '#d4af37' }} />
                ))}
              </div>
              <p style={{ color: '#a0a0a0', fontSize: '0.85rem' }}>
                {currentTestimonial.caseType}
              </p>
            </div>
          </div>

          {/* Testimonial Text */}
          <p
            className="text-lg mb-8"
            style={{
              color: '#e0e0e0',
              lineHeight: '1.8',
              fontStyle: 'italic',
              borderLeft: '3px solid #d4af37',
              paddingLeft: '1.5rem',
            }}
          >
            "{currentTestimonial.testimonial}"
          </p>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            <button
              onClick={goToPrevious}
              className="p-2 rounded-full transition-all duration-300 hover:bg-[#2d3142]"
              style={{
                background: 'rgba(212, 175, 55, 0.1)',
                color: '#d4af37',
                border: '1px solid rgba(212, 175, 55, 0.3)',
              }}
            >
              <ChevronLeft size={24} />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setAutoPlay(false);
                  }}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: idx === currentIndex ? '#d4af37' : 'rgba(212, 175, 55, 0.3)',
                  }}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-2 rounded-full transition-all duration-300 hover:bg-[#2d3142]"
              style={{
                background: 'rgba(212, 175, 55, 0.1)',
                color: '#d4af37',
                border: '1px solid rgba(212, 175, 55, 0.3)',
              }}
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Auto-play indicator */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className="text-xs px-4 py-2 rounded-full transition-all duration-300"
              style={{
                background: autoPlay ? '#d4af37' : 'rgba(212, 175, 55, 0.1)',
                color: autoPlay ? '#0a0e27' : '#d4af37',
                border: `1px solid ${autoPlay ? '#d4af37' : 'rgba(212, 175, 55, 0.3)'}`,
              }}
            >
              {autoPlay ? 'Auto-play: ON' : 'Auto-play: OFF'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

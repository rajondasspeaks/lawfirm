import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Calendar, User, Tag } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Understanding Your Rights in Corporate Acquisitions',
    excerpt: 'Learn how to protect your interests during mergers and acquisitions. Our comprehensive guide covers due diligence, contract negotiation, and post-acquisition integration.',
    category: 'Corporate Law',
    author: 'Margaret Blackstone',
    date: '2026-05-15',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
    content: 'Full article content about corporate acquisitions and rights protection...',
  },
  {
    id: 2,
    title: 'Navigating Family Law: Divorce and Custody Matters',
    excerpt: 'A practical guide to understanding the divorce process, custody arrangements, and how to protect your family\'s future during challenging times.',
    category: 'Family Law',
    author: 'James Hale',
    date: '2026-05-10',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
    content: 'Full article content about family law and divorce matters...',
  },
  {
    id: 3,
    title: 'Real Estate Due Diligence: What You Need to Know',
    excerpt: 'Before purchasing commercial or residential property, understand the critical due diligence steps that protect your investment.',
    category: 'Real Estate',
    author: 'Robert Martinez',
    date: '2026-05-05',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
    content: 'Full article content about real estate due diligence...',
  },
  {
    id: 4,
    title: 'Criminal Defense: Your Rights and Options',
    excerpt: 'If you\'re facing criminal charges, understanding your rights is crucial. This guide covers arrest procedures, bail hearings, and defense strategies.',
    category: 'Criminal Defense',
    author: 'Dr. Sarah Chen',
    date: '2026-04-28',
    image: 'https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=400&h=250&fit=crop',
    content: 'Full article content about criminal defense rights...',
  },
  {
    id: 5,
    title: 'Estate Planning Essentials: Protecting Your Legacy',
    excerpt: 'A comprehensive overview of wills, trusts, and estate planning strategies to ensure your assets are distributed according to your wishes.',
    category: 'Estate Planning',
    author: 'James Hale',
    date: '2026-04-20',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop',
    content: 'Full article content about estate planning...',
  },
  {
    id: 6,
    title: 'Litigation Strategy: Building a Winning Case',
    excerpt: 'Discover the key strategies our litigation team uses to build compelling cases and achieve favorable outcomes in the courtroom.',
    category: 'Litigation',
    author: 'Margaret Blackstone',
    date: '2026-04-15',
    image: 'https://images.unsplash.com/photo-1450101499163-c8917c7b0edc?w=400&h=250&fit=crop',
    content: 'Full article content about litigation strategy...',
  },
];

const categories = ['All', 'Corporate Law', 'Family Law', 'Real Estate', 'Criminal Defense', 'Estate Planning', 'Litigation'];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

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
            Legal Insights & Resources
          </h1>
          <p style={{ color: '#e0e0e0', marginTop: '1rem', fontSize: '1.1rem' }}>
            Expert articles on legal matters, strategy, and industry trends
          </p>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20" style={{ backgroundColor: '#0a0e27' }}>
        <div className="max-w-6xl mx-auto px-4">
          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="px-6 py-2 rounded-full transition-all duration-300"
                style={{
                  background: selectedCategory === category ? '#d4af37' : 'rgba(212, 175, 55, 0.1)',
                  color: selectedCategory === category ? '#0a0e27' : '#d4af37',
                  border: `2px solid ${selectedCategory === category ? '#d4af37' : 'rgba(212, 175, 55, 0.3)'}`,
                  fontWeight: '600',
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="fade-in visible rounded-lg overflow-hidden border-2 transition-all duration-400 hover:shadow-lg hover:-translate-y-2 cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, rgba(26, 31, 58, 1) 0%, rgba(45, 49, 66, 1) 100%)`,
                  borderColor: '#d4af37',
                }}
                onClick={() => setSelectedPost(post)}
              >
                {/* Post Image */}
                <div
                  className="h-48 bg-cover bg-center relative overflow-hidden"
                  style={{
                    backgroundImage: `url('${post.image}')`,
                    borderBottom: `2px solid rgba(212, 175, 55, 0.2)`,
                  }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(180deg, transparent 0%, rgba(10, 14, 39, 0.4) 100%)',
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: '#d4af37',
                        color: '#0a0e27',
                      }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-6">
                  <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', marginBottom: '1rem' }}>
                    {post.title}
                  </h3>

                  <p style={{ color: '#a0a0a0', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    {post.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 text-sm mb-4" style={{ color: '#a0a0a0' }}>
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                  </div>

                  <button
                    className="btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPost(post);
                    }}
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p style={{ color: '#a0a0a0', fontSize: '1.1rem' }}>
                No articles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Article Detail Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-[#1a1f3a] rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 relative animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 p-2 hover:bg-[#2d3142] rounded-lg transition-colors"
              onClick={() => setSelectedPost(null)}
              style={{ color: '#d4af37' }}
            >
              ✕
            </button>

            <div
              className="h-64 bg-cover bg-center rounded-lg mb-6"
              style={{
                backgroundImage: `url('${selectedPost.image}')`,
              }}
            />

            <div className="flex items-center gap-2 mb-4">
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  background: 'rgba(212, 175, 55, 0.2)',
                  color: '#d4af37',
                }}
              >
                {selectedPost.category}
              </span>
            </div>

            <h2 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', marginBottom: '1rem' }}>
              {selectedPost.title}
            </h2>

            <div className="flex flex-wrap gap-6 mb-6 pb-6" style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.1)', color: '#a0a0a0' }}>
              <div className="flex items-center gap-2">
                <User size={16} style={{ color: '#d4af37' }} />
                {selectedPost.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} style={{ color: '#d4af37' }} />
                {new Date(selectedPost.date).toLocaleDateString()}
              </div>
            </div>

            <p style={{ color: '#e0e0e0', lineHeight: '1.8', marginBottom: '2rem' }}>
              {selectedPost.content}
            </p>

            <button
              className="btn btn-primary"
              onClick={() => {
                setSelectedPost(null);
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

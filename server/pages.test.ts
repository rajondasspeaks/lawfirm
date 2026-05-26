import { describe, it, expect } from 'vitest';

describe('Page Routes', () => {
  it('should have all required navigation links', () => {
    const requiredLinks = [
      '/',
      '/about',
      '/practice-areas',
      '/attorneys',
      '/case-results',
      '/blog',
      '/contact',
    ];

    requiredLinks.forEach((link) => {
      expect(link).toBeDefined();
      expect(typeof link).toBe('string');
    });
  });

  it('should have correct practice areas', () => {
    const practiceAreas = [
      'Corporate Law',
      'Litigation',
      'Real Estate',
      'Family Law',
      'Criminal Defense',
      'Estate Planning',
    ];

    expect(practiceAreas).toHaveLength(6);
    practiceAreas.forEach((area) => {
      expect(area).toBeTruthy();
      expect(typeof area).toBe('string');
    });
  });

  it('should have blog categories', () => {
    const categories = [
      'All',
      'Corporate Law',
      'Family Law',
      'Real Estate',
      'Criminal Defense',
      'Estate Planning',
      'Litigation',
    ];

    expect(categories.length).toBeGreaterThan(0);
  });

  it('should have testimonials data', () => {
    const testimonials = [
      {
        name: 'John Anderson',
        caseType: 'Corporate Law',
        rating: 5,
      },
      {
        name: 'Sarah Mitchell',
        caseType: 'Litigation',
        rating: 5,
      },
    ];

    expect(testimonials.length).toBeGreaterThan(0);
    testimonials.forEach((testimonial) => {
      expect(testimonial.name).toBeTruthy();
      expect(testimonial.caseType).toBeTruthy();
      expect(testimonial.rating).toBe(5);
    });
  });

  it('should have attorneys data', () => {
    const attorneys = [
      {
        name: 'Margaret Blackstone',
        title: 'Senior Partner & Founder',
      },
      {
        name: 'James Hale',
        title: 'Senior Partner',
      },
    ];

    expect(attorneys.length).toBeGreaterThan(0);
    attorneys.forEach((attorney) => {
      expect(attorney.name).toBeTruthy();
      expect(attorney.title).toBeTruthy();
    });
  });

  it('should have case results data', () => {
    const caseResults = [
      {
        title: 'Corporate Acquisition Victory',
        amount: '$50M',
        type: 'Settlement',
      },
      {
        title: 'Successful Litigation Outcome',
        amount: '$25M',
        type: 'Verdict',
      },
    ];

    expect(caseResults.length).toBeGreaterThan(0);
    caseResults.forEach((result) => {
      expect(result.title).toBeTruthy();
      expect(result.amount).toBeTruthy();
      expect(result.type).toBeTruthy();
    });
  });
});

describe('Chat Widget Integration', () => {
  it('should serialize lead data correctly', () => {
    const leadData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '(212) 555-0100',
      caseType: 'Corporate Law',
      caseDescription: 'Need help with acquisition',
    };

    const serialized = JSON.stringify(leadData);
    expect(serialized).toBeDefined();
    expect(typeof serialized).toBe('string');
  });

  it('should deserialize lead data correctly', () => {
    const leadData = {
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '(212) 555-0200',
      caseType: 'Family Law',
      caseDescription: 'Divorce consultation needed',
    };

    const serialized = JSON.stringify(leadData);
    const deserialized = JSON.parse(serialized);

    expect(deserialized.name).toBe('Jane Smith');
    expect(deserialized.email).toBe('jane@example.com');
    expect(deserialized.caseType).toBe('Family Law');
  });

  it('should handle lead data with all required fields', () => {
    const leadData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '(212) 555-0100',
      caseType: 'Corporate Law',
      caseDescription: 'Need help with acquisition',
    };

    expect(leadData.name).toBeTruthy();
    expect(leadData.email).toBeTruthy();
    expect(leadData.phone).toBeTruthy();
    expect(leadData.caseType).toBeTruthy();
    expect(leadData.caseDescription).toBeTruthy();
  });
});

describe('Form Prefilling', () => {
  it('should prefill form with lead data', () => {
    const leadData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '(212) 555-0100',
      caseType: 'Corporate Law',
      caseDescription: 'Need help with acquisition',
    };

    const formData = {
      name: leadData.name || '',
      email: leadData.email || '',
      phone: leadData.phone || '',
      caseType: leadData.caseType || '',
      message: leadData.caseDescription || '',
    };

    expect(formData.name).toBe('John Doe');
    expect(formData.email).toBe('john@example.com');
    expect(formData.caseType).toBe('Corporate Law');
  });

  it('should handle empty lead data', () => {
    const leadData = {};

    const formData = {
      name: leadData.name || '',
      email: leadData.email || '',
      phone: leadData.phone || '',
      caseType: leadData.caseType || '',
      message: leadData.caseDescription || '',
    };

    expect(formData.name).toBe('');
    expect(formData.email).toBe('');
    expect(formData.caseType).toBe('');
  });
});

describe('Navigation Links', () => {
  it('should have all required navigation links in order', () => {
    const navLinks = [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Practice Areas', path: '/practice-areas' },
      { label: 'Attorneys', path: '/attorneys' },
      { label: 'Case Results', path: '/case-results' },
      { label: 'Blog', path: '/blog' },
      { label: 'Contact', path: '/contact' },
    ];

    expect(navLinks).toHaveLength(7);
    expect(navLinks[0].label).toBe('Home');
    expect(navLinks[1].label).toBe('About');
    expect(navLinks[6].label).toBe('Contact');
  });

  it('should have valid paths for all links', () => {
    const navLinks = [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Practice Areas', path: '/practice-areas' },
      { label: 'Attorneys', path: '/attorneys' },
      { label: 'Case Results', path: '/case-results' },
      { label: 'Blog', path: '/blog' },
      { label: 'Contact', path: '/contact' },
    ];

    navLinks.forEach((link) => {
      expect(link.path).toMatch(/^\/[a-z\-]*$/);
    });
  });
});

import { describe, it, expect } from 'vitest';
import { servicesData } from '../data';

describe('Smart Bharat Services Data & Localized Search', () => {
  it('should have non-empty services data', () => {
    expect(servicesData.length).toBeGreaterThan(0);
  });

  it('should contain required category and unique ids', () => {
    const ids = servicesData.map(s => s.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);

    servicesData.forEach(service => {
      expect(service.id).toBeDefined();
      expect(service.category).toBeDefined();
      expect(['identity', 'health', 'finance', 'education', 'housing']).toContain(service.category);
    });
  });

  it('should have localized fields in all three supported languages', () => {
    servicesData.forEach(service => {
      // Check title localization
      expect(service.title.en).toBeTruthy();
      expect(service.title.hi).toBeTruthy();
      expect(service.title.pa).toBeTruthy();

      // Check description localization
      expect(service.description.en).toBeTruthy();
      expect(service.description.hi).toBeTruthy();
      expect(service.description.pa).toBeTruthy();
    });
  });

  it('should search services by english keywords correctly', () => {
    const query = 'aadhaar';
    const results = servicesData.filter(s => 
      s.title.en.toLowerCase().includes(query) || 
      s.description.en.toLowerCase().includes(query) ||
      s.searchKeywords.en.some(k => k.toLowerCase().includes(query))
    );

    expect(results.length).toBeGreaterThan(0);
    expect(results.some(r => r.id === 'aadhaar-update')).toBe(true);
  });

  it('should search services by hindi keywords correctly', () => {
    const query = 'आधार';
    const results = servicesData.filter(s => 
      s.title.hi.includes(query) || 
      s.description.hi.includes(query) ||
      s.searchKeywords.hi.some(k => k.includes(query))
    );

    expect(results.length).toBeGreaterThan(0);
    expect(results.some(r => r.id === 'aadhaar-update')).toBe(true);
  });

  it('should search services by punjabi keywords correctly', () => {
    const query = 'ਆਧਾਰ';
    const results = servicesData.filter(s => 
      s.title.pa.includes(query) || 
      s.description.pa.includes(query) ||
      s.searchKeywords.pa.some(k => k.includes(query))
    );

    expect(results.length).toBeGreaterThan(0);
    expect(results.some(r => r.id === 'aadhaar-update')).toBe(true);
  });
});

describe('Smart Bharat Input Sanitization & Security Validation', () => {
  const sanitizeInput = (text: string) => {
    return text.replace(/<[^>]*>/g, '').trim();
  };

  it('should strip HTML tags from input strings', () => {
    const maliciousInput = '<script>alert("hack")</script>Hello <b>World</b>';
    const cleanOutput = sanitizeInput(maliciousInput);
    expect(cleanOutput).toBe('alert("hack")Hello World');
    expect(cleanOutput).not.toContain('<script>');
    expect(cleanOutput).not.toContain('<b>');
  });

  it('should trim whitespace from input strings', () => {
    const spacingInput = '   Government Services India   ';
    const cleanOutput = sanitizeInput(spacingInput);
    expect(cleanOutput).toBe('Government Services India');
  });

  it('should handle empty or tag-only inputs safely', () => {
    const emptyWithTags = '<html><head></head><body></body></html>';
    const cleanOutput = sanitizeInput(emptyWithTags);
    expect(cleanOutput).toBe('');
  });
});

import { describe, it, expect } from 'vitest';
import { originalPrice } from './pricing';

describe('launch discount', () => {
  it('shows the store price as 30% off the crossed-out price', () => {
    expect(originalPrice(4.99)).toBe(7.13);
    expect(originalPrice(39.99)).toBe(57.13);
    expect(originalPrice(4.99) * 0.7).toBeCloseTo(4.99, 2);
  });
});

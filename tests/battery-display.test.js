import { describe, it, expect } from 'vitest';
import { formatBatteryDisplay } from '../src/battery-display.js';

describe('battery header text', () => {
  it('keeps range as the default and preserves the sensor unit', () => {
    expect(formatBatteryDisplay(undefined, '82', '371.694', 'km')).toBe('372 km');
    expect(formatBatteryDisplay('range', '82', '231.4', 'mi')).toBe('231 mi');
  });

  it('shows percentage independently of range availability', () => {
    expect(formatBatteryDisplay('percentage', '82', 'unavailable')).toBe('82%');
    expect(formatBatteryDisplay('percentage', '0', 'unknown')).toBe('0%');
    expect(formatBatteryDisplay('percentage', '99.6', 'unknown')).toBe('100%');
  });

  it('bounds state of charge to the battery bar range', () => {
    expect(formatBatteryDisplay('percentage', '-1', '300')).toBe('0%');
    expect(formatBatteryDisplay('percentage', '101', '300')).toBe('100%');
  });

  it.each([undefined, null, '', ' ', 'unknown', 'unavailable', 'NaN', Infinity])(
    'shows a placeholder for missing/invalid readings (%s)', value => {
      expect(formatBatteryDisplay('percentage', value, '300')).toBe('—');
      expect(formatBatteryDisplay('range', '82', value)).toBe('—');
    },
  );
});

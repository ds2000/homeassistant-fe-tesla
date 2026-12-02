// Presentation only: selecting percentage must not change range entity mappings.
export const BATTERY_DISPLAY_MODES = ['range', 'percentage'];

export function formatBatteryDisplay(mode, batteryLevel, range, rangeUnit = 'km') {
  const value = mode === 'percentage' ? batteryLevel : range;
  // HA unknown/unavailable values (and empty values) must not become NaN or 0%.
  if (value == null || String(value).trim() === '') return '—';
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  return mode === 'percentage'
    ? `${Math.round(Math.max(0, Math.min(100, number)))}%`
    : `${Math.round(number)} ${rangeUnit}`;
}

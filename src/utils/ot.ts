import type { DayType, Language, OvertimeSession, StaffMember } from '../types';

export const DAY_TYPE_MULTIPLIER: Record<DayType, number> = {
  weekday: 1.5,
  rest: 2.0,
  public: 3.0,
};

export function getMultiplier(dayType: DayType): number {
  return DAY_TYPE_MULTIPLIER[dayType];
}

export function calculateSessionAmount(
  hours: number,
  hourlyRate: number,
  dayType: DayType
): number {
  return Math.round(hours * hourlyRate * getMultiplier(dayType) * 100) / 100;
}

export function calculateStaffTotals(staff: StaffMember): {
  totalHours: number;
  totalAmount: number;
} {
  let totalHours = 0;
  let totalAmount = 0;

  for (const session of staff.sessions) {
    totalHours += session.hours;
    totalAmount += calculateSessionAmount(
      session.hours,
      staff.hourlyRate,
      session.dayType
    );
  }

  return {
    totalHours: Math.round(totalHours * 10) / 10,
    totalAmount: Math.round(totalAmount * 100) / 100,
  };
}

export function formatRM(amount: number): string {
  return `RM ${amount.toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatHours(hours: number, lang: Language): string {
  const unit = lang === 'BM' ? 'jam' : 'hrs';
  if (hours === 0) return `0 ${unit}`;
  return `${hours.toFixed(1)} ${unit}`;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export function calculateHoursFromRange(startTime: string, endTime: string): number {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(sm) || Number.isNaN(eh) || Number.isNaN(em)) {
    return 0;
  }
  let diffMinutes = eh * 60 + em - (sh * 60 + sm);
  if (diffMinutes < 0) {
    diffMinutes += 24 * 60;
  }
  return Math.round((diffMinutes / 60) * 10) / 10;
}

const MONTHS_BM = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogos', 'Sep', 'Okt', 'Nov', 'Dis'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const WEEKDAYS_BM = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function formatSessionDate(
  isoDate: string,
  lang: Language,
  includeWeekday = false
): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [y, m, d] = parts;
  const months = lang === 'BM' ? MONTHS_BM : MONTHS_EN;
  const dayPadded = includeWeekday ? String(d).padStart(2, '0') : String(d);
  const base = `${dayPadded} ${months[m - 1]} ${y}`;
  if (!includeWeekday) return base;

  const dateObj = new Date(y, m - 1, d);
  const weekdays = lang === 'BM' ? WEEKDAYS_BM : WEEKDAYS_EN;
  const weekday = weekdays[dateObj.getDay()];
  return `${base} (${weekday})`;
}

export function sortSessionsByDate(sessions: OvertimeSession[]): OvertimeSession[] {
  return [...sessions].sort((a, b) => a.date.localeCompare(b.date));
}

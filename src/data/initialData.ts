import type { StaffMember } from '../types';

export const STORAGE_KEY = 'kiraot_staff_records_v1';

export const INITIAL_STAFF_LIST: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Ahmad Faizal bin Rosli',
    role: 'Eksekutif Operasi',
    hourlyRate: 15.0,
    avatarTone: 'blue',
    status: 'completed',
    referenceNo: 'OT-202612-0042',
    sessions: [
      { id: 's-101', date: '2026-12-04', dayType: 'weekday', hours: 3.5 },
      { id: 's-102', date: '2026-12-09', dayType: 'weekday', hours: 4.0 },
      { id: 's-103', date: '2026-12-14', dayType: 'weekday', hours: 3.0 },
      { id: 's-104', date: '2026-12-18', dayType: 'weekday', hours: 4.5 },
      { id: 's-105', date: '2026-12-23', dayType: 'weekday', hours: 3.5 },
    ],
  },
  {
    id: 'staff-2',
    name: 'Nurul Aina binti Karim',
    role: 'Eksekutif HR',
    hourlyRate: 15.0,
    avatarTone: 'green',
    status: 'completed',
    referenceNo: 'OT-202612-0043',
    sessions: [
      { id: 's-201', date: '2026-12-03', dayType: 'weekday', hours: 4.0 },
      { id: 's-202', date: '2026-12-10', dayType: 'weekday', hours: 4.5 },
      { id: 's-203', date: '2026-12-17', dayType: 'weekday', hours: 3.5 },
    ],
  },
  {
    id: 'staff-3',
    name: 'Jason Tan Wei Ming',
    role: 'Jurutera Sokongan',
    hourlyRate: 18.0,
    avatarTone: 'neutral',
    status: 'pending',
    referenceNo: 'OT-202612-0044',
    sessions: [],
  },
  {
    id: 'staff-4',
    name: 'Kavitha Subramaniam',
    role: 'Akauntan',
    hourlyRate: 16.0,
    avatarTone: 'amber',
    status: 'completed',
    referenceNo: 'OT-202612-0045',
    sessions: [
      { id: 's-401', date: '2026-12-05', dayType: 'weekday', hours: 5.0 },
      { id: 's-402', date: '2026-12-12', dayType: 'weekday', hours: 6.0 },
      { id: 's-403', date: '2026-12-19', dayType: 'weekday', hours: 4.0 },
    ],
  },
  {
    id: 'staff-5',
    name: 'Siti Sarah binti Yusof',
    role: 'Penyelaras Logistik',
    hourlyRate: 15.0,
    avatarTone: 'blue',
    status: 'completed',
    referenceNo: 'OT-202612-0046',
    sessions: [
      { id: 's-501', date: '2026-12-02', dayType: 'weekday', hours: 5.0 },
      { id: 's-502', date: '2026-12-08', dayType: 'weekday', hours: 6.0 },
      { id: 's-503', date: '2026-12-15', dayType: 'weekday', hours: 5.5 },
      { id: 's-504', date: '2026-12-21', dayType: 'weekday', hours: 4.5 },
    ],
  },
  {
    id: 'staff-6',
    name: 'Muhammad Hafiz bin Zulkifli',
    role: 'Juruteknik Fasiliti',
    hourlyRate: 12.5,
    avatarTone: 'neutral',
    status: 'pending',
    referenceNo: 'OT-202612-0047',
    sessions: [],
  },
  {
    id: 'staff-7',
    name: 'Chong Mei Ling',
    role: 'Penyelia Pengeluaran',
    hourlyRate: 21.0,
    avatarTone: 'green',
    status: 'completed',
    referenceNo: 'OT-202612-0048',
    sessions: [
      { id: 's-701', date: '2026-12-05', dayType: 'rest', hours: 5.0 },
      { id: 's-702', date: '2026-12-11', dayType: 'weekday', hours: 10.0 },
      { id: 's-703', date: '2026-12-19', dayType: 'weekday', hours: 10.0 },
    ],
  },
  {
    id: 'staff-8',
    name: 'Faridah binti Hassan',
    role: 'Pegawai Khidmat Pelanggan',
    hourlyRate: 15.5,
    avatarTone: 'amber',
    status: 'completed',
    referenceNo: 'OT-202612-0049',
    sessions: [
      { id: 's-801', date: '2026-12-06', dayType: 'rest', hours: 2.0 },
      { id: 's-802', date: '2026-12-07', dayType: 'weekday', hours: 10.0 },
      { id: 's-803', date: '2026-12-13', dayType: 'weekday', hours: 12.0 },
      { id: 's-804', date: '2026-12-20', dayType: 'weekday', hours: 11.0 },
      { id: 's-805', date: '2026-12-27', dayType: 'weekday', hours: 10.0 },
    ],
  },
  {
    id: 'staff-9',
    name: 'Muhammad Haziq bin Rosman',
    role: 'Pembantu Gudang',
    hourlyRate: 12.5,
    avatarTone: 'neutral',
    status: 'pending',
    referenceNo: 'OT-202612-0050',
    sessions: [],
  },
  {
    id: 'staff-10',
    name: 'Siti Aisyah binti Rahman',
    role: 'Kerani Akaun',
    hourlyRate: 14.0,
    avatarTone: 'neutral',
    status: 'pending',
    referenceNo: 'OT-202612-0051',
    sessions: [],
  },
];

export function loadStaffRecords(): StaffMember[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STAFF_LIST;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_STAFF_LIST;
  } catch {
    return INITIAL_STAFF_LIST;
  }
}

export function saveStaffRecords(records: StaffMember[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

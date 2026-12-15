import type { DayType, Language } from './types';

export interface Translations {
  navDashboard: string;
  navStaff: string;
  periodLabel: string;
  periodName: string;
  kpiBudget: string;
  kpiBudgetSub: string;
  kpiHours: string;
  kpiHoursAvgPrefix: string;
  kpiHoursAvgSuffix: string;
  kpiStaffDone: string;
  ctaCalculateOt: string;
  tableTitle: string;
  tableSub: string;
  filterAll: string;
  filterCompleted: string;
  filterPending: string;
  searchPlaceholder: string;
  colStaffName: string;
  colRole: string;
  colHours: string;
  colAllowance: string;
  colStatus: string;
  colAction: string;
  statusCompleted: string;
  statusPending: string;
  btnViewSlip: string;
  btnCalculateOt: string;
  showingPrefix: string;
  showingMiddle: string;
  showingSuffix: string;
  viewAllStaff: string;
  viewSummaryStaff: string;
  emptyDashboardSearch: string;
  emptyStaffAction: string;

  // Auto-Kira OT Form
  formBreadcrumb: string;
  formTitle: string;
  formSubtitle: string;
  formPeriodBadge: string;
  formCardTitle: string;
  formLegalBadge: string;
  formStaffLabel: string;
  formPerHour: string;
  formInputMethodLabel: string;
  formTabHours: string;
  formTabRange: string;
  formDayTypeLabel: string;
  dayTypes: Record<DayType, { label: string; slipLabel: string; hint: string }>;
  formDateLabel: string;
  formHoursLabel: string;
  formStartLabel: string;
  formEndLabel: string;
  formAddSessionBtn: string;
  formPreviewTitle: string;
  formPreviewSub: string;
  formPreviewLive: string;
  formDeleteSession: string;
  formEmptySessions: string;
  formGrandTotalLabel: string;
  formGrandTotalSub: string;
  formSaveBtn: string;
  formViewSlipAfterSave: string;
  toastSessionAdded: string;
  toastInvalidHours: string;
  toastNeedSession: string;
  toastSaved: string;

  // Slip View
  slipBackBtn: string;
  slipCopyBtn: string;
  slipCopiedBtn: string;
  slipEditBtn: string;
  slipExportPdfBtn: string;
  slipOfficialKicker: string;
  slipTitlePrefix: string;
  slipBaseRateLabel: string;
  slipBreakdownTitle: string;
  slipSessionsCountSuffix: string;
  slipColDate: string;
  slipColDayRate: string;
  slipColOtHours: string;
  slipColAmount: string;
  slipEmptyTable: string;
  slipTotalAllowanceLabel: string;
  slipAccumulatedPrefix: string;
  slipBaseRateInlinePrefix: string;
  slipFooterAuto: string;
  slipFooterRef: string;
  toastCopied: string;
  toastGeneratingPdf: string;

  // Staff List & Rates View
  staffPageTitle: string;
  staffPageSub: string;
  staffAddBtn: string;
  staffTotalCount: string;
  staffColRate: string;
  staffEditBtn: string;
  staffNoResults: string;
  modalAddTitle: string;
  modalEditTitle: string;
  modalNameLabel: string;
  modalNamePlaceholder: string;
  modalRoleLabel: string;
  modalRolePlaceholder: string;
  modalRateLabel: string;
  modalCancelBtn: string;
  modalSaveBtn: string;
  modalDeleteBtn: string;
  toastStaffAdded: string;
  toastStaffUpdated: string;
  toastStaffDeleted: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  BM: {
    navDashboard: 'Dashboard',
    navStaff: 'Senarai Staf',
    periodLabel: 'Tempoh Penggajian Semasa',
    periodName: 'Disember 2026',
    kpiBudget: 'Jumlah Bajet OT',
    kpiBudgetSub: 'Diluluskan untuk Disember',
    kpiHours: 'Jumlah Jam OT',
    kpiHoursAvgPrefix: 'Purata',
    kpiHoursAvgSuffix: 'jam / staf',
    kpiStaffDone: 'Staf Selesai',
    ctaCalculateOt: '+ Kira OT',
    tableTitle: 'Senarai Kiraan OT Staf',
    tableSub: 'Semak rekod jam kerja lebih masa dan jumlah elaun bulanan',
    filterAll: 'Semua',
    filterCompleted: 'Selesai',
    filterPending: 'Belum Kira',
    searchPlaceholder: 'Cari nama atau jawatan...',
    colStaffName: 'Nama Staf',
    colRole: 'Jawatan',
    colHours: 'Jumlah Jam',
    colAllowance: 'Jumlah Elaun (RM)',
    colStatus: 'Status',
    colAction: 'Tindakan',
    statusCompleted: 'Selesai',
    statusPending: 'Belum Kira',
    btnViewSlip: 'Lihat Slip',
    btnCalculateOt: 'Kira OT',
    showingPrefix: 'Menunjukkan',
    showingMiddle: 'daripada',
    showingSuffix: 'orang staf',
    viewAllStaff: 'Lihat semua staf',
    viewSummaryStaff: 'Tunjukkan ringkas',
    emptyDashboardSearch: 'Tiada staf ditemui untuk carian atau penapis ini.',
    emptyStaffAction: 'Kira OT Pertama',

    formBreadcrumb: 'Borang Auto-Kira OT',
    formTitle: 'Borang Auto-Kira OT',
    formSubtitle: 'Rekod sesi kerja lebih masa staf dan semak kiraan elaun dalam RM secara langsung.',
    formPeriodBadge: 'Tempoh Gaji: Disember 2026',
    formCardTitle: 'Maklumat Sesi OT',
    formLegalBadge: 'Akta Kerja 1955',
    formStaffLabel: 'Nama Staf',
    formPerHour: '/jam',
    formInputMethodLabel: 'Kaedah Input Masa',
    formTabHours: 'Taip Jumlah Jam',
    formTabRange: 'Waktu Mula & Tamat',
    formDayTypeLabel: 'Jenis Hari & Kadar Gandaan',
    dayTypes: {
      weekday: { label: 'Hari Biasa', slipLabel: 'Hari Bekerja Biasa', hint: 'Isnin – Jumaat' },
      rest: { label: 'Hari Rehat', slipLabel: 'Hari Rehat Mingguan', hint: 'Sabtu / Ahad' },
      public: { label: 'Cuti Umum', slipLabel: 'Cuti Umum Diwartakan', hint: 'Cuti Diwartakan' },
    },
    formDateLabel: 'Tarikh Sesi OT',
    formHoursLabel: 'Jumlah Jam OT',
    formStartLabel: 'Mula',
    formEndLabel: 'Tamat',
    formAddSessionBtn: '+ Tambah Sesi OT',
    formPreviewTitle: 'Ringkasan Kiraan Automatik',
    formPreviewSub: 'Pratonton langsung mengikut sesi ditambah',
    formPreviewLive: 'Langsung',
    formDeleteSession: 'Padam sesi',
    formEmptySessions: 'Belum ada sesi ditambah. Tambah sesi OT di sebelah kiri untuk melihat kiraan automatik.',
    formGrandTotalLabel: 'Jumlah Keseluruhan OT',
    formGrandTotalSub: 'Dibayar bersama gaji Disember 2026',
    formSaveBtn: 'Simpan & Tandakan Selesai',
    formViewSlipAfterSave: 'Lihat Slip Staf',
    toastSessionAdded: 'Sesi OT berjaya ditambah ke ringkasan.',
    toastInvalidHours: 'Sila masukkan jumlah jam OT yang sah (lebih daripada 0).',
    toastNeedSession: 'Sila tambah sekurang-kurangnya satu sesi OT sebelum menyimpan.',
    toastSaved: 'Rekod OT berjaya disimpan dan ditandakan selesai!',

    slipBackBtn: 'Kembali ke Dashboard',
    slipCopyBtn: 'Salin Ringkasan',
    slipCopiedBtn: 'Disalin!',
    slipEditBtn: 'Edit Kiraan',
    slipExportPdfBtn: 'Eksport PDF',
    slipOfficialKicker: 'Dokumen Rasmi Penggajian',
    slipTitlePrefix: 'Slip Elaun Overtime (OT)',
    slipBaseRateLabel: 'Kadar Asas',
    slipBreakdownTitle: 'Pecahan Sesi Overtime',
    slipSessionsCountSuffix: 'sesi direkodkan',
    slipColDate: 'Tarikh',
    slipColDayRate: 'Jenis Hari & Kadar',
    slipColOtHours: 'Jam OT',
    slipColAmount: 'Jumlah (RM)',
    slipEmptyTable: 'Tiada sesi overtime direkodkan untuk tempoh ini.',
    slipTotalAllowanceLabel: 'Jumlah Keseluruhan Elaun OT',
    slipAccumulatedPrefix: 'Tempoh terkumpul:',
    slipBaseRateInlinePrefix: 'Kadar Asas',
    slipFooterAuto: 'Dijana secara automatik oleh sistem KiraOT HR Malaysia.',
    slipFooterRef: 'Rujukan:',
    toastCopied: 'Ringkasan slip OT berjaya disalin ke papan klip!',
    toastGeneratingPdf: 'Membuka dialog cetakan / eksport PDF...',

    staffPageTitle: 'Senarai Staf & Tetapan Kadar',
    staffPageSub: 'Urus maklumat pekerja dan kadar asas sejam untuk pengiraan kerja lebih masa (OT).',
    staffAddBtn: '+ Tambah Staf',
    staffTotalCount: 'Jumlah Staf:',
    staffColRate: 'Kadar Asas Sejam (RM)',
    staffEditBtn: 'Edit',
    staffNoResults: 'Tiada rekod staf ditemui.',
    modalAddTitle: 'Tambah Staf Baharu',
    modalEditTitle: 'Edit Maklumat Staf',
    modalNameLabel: 'Nama Penuh Staf',
    modalNamePlaceholder: 'Contoh: Ahmad Faizal bin Rosli',
    modalRoleLabel: 'Jawatan',
    modalRolePlaceholder: 'Contoh: Eksekutif Operasi',
    modalRateLabel: 'Kadar Asas Sejam',
    modalCancelBtn: 'Batal',
    modalSaveBtn: 'Simpan',
    modalDeleteBtn: 'Padam Staf',
    toastStaffAdded: 'Staf baharu berjaya ditambah.',
    toastStaffUpdated: 'Maklumat dan kadar staf berjaya dikemas kini.',
    toastStaffDeleted: 'Rekod staf telah dipadam.',
  },
  EN: {
    navDashboard: 'Dashboard',
    navStaff: 'Staff Directory',
    periodLabel: 'Current Payroll Period',
    periodName: 'December 2026',
    kpiBudget: 'Total OT Budget',
    kpiBudgetSub: 'Approved for December',
    kpiHours: 'Total OT Hours',
    kpiHoursAvgPrefix: 'Average',
    kpiHoursAvgSuffix: 'hrs / staff',
    kpiStaffDone: 'Staff Completed',
    ctaCalculateOt: '+ Calculate OT',
    tableTitle: 'Staff OT Calculation List',
    tableSub: 'Review overtime hours recorded and monthly allowance payouts',
    filterAll: 'All',
    filterCompleted: 'Completed',
    filterPending: 'Pending',
    searchPlaceholder: 'Search name or role...',
    colStaffName: 'Staff Name',
    colRole: 'Role',
    colHours: 'Total Hours',
    colAllowance: 'Allowance (RM)',
    colStatus: 'Status',
    colAction: 'Action',
    statusCompleted: 'Completed',
    statusPending: 'Pending',
    btnViewSlip: 'View Slip',
    btnCalculateOt: 'Calculate OT',
    showingPrefix: 'Showing',
    showingMiddle: 'of',
    showingSuffix: 'staff members',
    viewAllStaff: 'View all staff',
    viewSummaryStaff: 'Show compact view',
    emptyDashboardSearch: 'No staff records match your search or filter.',
    emptyStaffAction: 'Calculate First OT',

    formBreadcrumb: 'Auto-Calculate OT Form',
    formTitle: 'Auto-Calculate OT Form',
    formSubtitle: 'Log staff overtime sessions and preview allowance calculations in RM live.',
    formPeriodBadge: 'Pay Period: December 2026',
    formCardTitle: 'OT Session Details',
    formLegalBadge: 'Employment Act 1955',
    formStaffLabel: 'Staff Name',
    formPerHour: '/hr',
    formInputMethodLabel: 'Time Input Method',
    formTabHours: 'Enter Total Hours',
    formTabRange: 'Start & End Time',
    formDayTypeLabel: 'Day Type & Multiplier Rate',
    dayTypes: {
      weekday: { label: 'Normal Day', slipLabel: 'Normal Working Day', hint: 'Monday – Friday' },
      rest: { label: 'Rest Day', slipLabel: 'Weekly Rest Day', hint: 'Saturday / Sunday' },
      public: { label: 'Public Holiday', slipLabel: 'Gazetted Public Holiday', hint: 'Gazetted Holiday' },
    },
    formDateLabel: 'OT Session Date',
    formHoursLabel: 'Total OT Hours',
    formStartLabel: 'Start',
    formEndLabel: 'End',
    formAddSessionBtn: '+ Add OT Session',
    formPreviewTitle: 'Automatic Calculation Summary',
    formPreviewSub: 'Live preview as sessions are added',
    formPreviewLive: 'Live',
    formDeleteSession: 'Delete session',
    formEmptySessions: 'No sessions added yet. Add an OT session on the left to see the live calculation.',
    formGrandTotalLabel: 'Total OT Allowance',
    formGrandTotalSub: 'Paid with December 2026 payroll',
    formSaveBtn: 'Save & Mark Completed',
    formViewSlipAfterSave: 'View Staff Slip',
    toastSessionAdded: 'OT session added to summary.',
    toastInvalidHours: 'Please enter valid OT hours greater than 0.',
    toastNeedSession: 'Please add at least one OT session before saving.',
    toastSaved: 'OT record saved and marked as completed!',

    slipBackBtn: 'Back to Dashboard',
    slipCopyBtn: 'Copy Summary',
    slipCopiedBtn: 'Copied!',
    slipEditBtn: 'Edit Calculation',
    slipExportPdfBtn: 'Export PDF',
    slipOfficialKicker: 'Official Payroll Document',
    slipTitlePrefix: 'Overtime (OT) Allowance Slip',
    slipBaseRateLabel: 'Base Rate',
    slipBreakdownTitle: 'Overtime Session Breakdown',
    slipSessionsCountSuffix: 'sessions recorded',
    slipColDate: 'Date',
    slipColDayRate: 'Day Type & Rate',
    slipColOtHours: 'OT Hours',
    slipColAmount: 'Amount (RM)',
    slipEmptyTable: 'No overtime sessions recorded for this period.',
    slipTotalAllowanceLabel: 'Total OT Allowance',
    slipAccumulatedPrefix: 'Accumulated hours:',
    slipBaseRateInlinePrefix: 'Base Rate',
    slipFooterAuto: 'Automatically generated by KiraOT HR Malaysia.',
    slipFooterRef: 'Reference:',
    toastCopied: 'OT slip summary copied to clipboard!',
    toastGeneratingPdf: 'Opening print / PDF export view...',

    staffPageTitle: 'Staff Directory & Rate Settings',
    staffPageSub: 'Manage employee profiles and base hourly rates for overtime (OT) calculations.',
    staffAddBtn: '+ Add Staff',
    staffTotalCount: 'Total Staff:',
    staffColRate: 'Base Hourly Rate (RM)',
    staffEditBtn: 'Edit',
    staffNoResults: 'No staff records found.',
    modalAddTitle: 'Add New Staff',
    modalEditTitle: 'Edit Staff Details',
    modalNameLabel: 'Full Staff Name',
    modalNamePlaceholder: 'Example: Ahmad Faizal bin Rosli',
    modalRoleLabel: 'Job Role',
    modalRolePlaceholder: 'Example: Operations Executive',
    modalRateLabel: 'Base Hourly Rate',
    modalCancelBtn: 'Cancel',
    modalSaveBtn: 'Save',
    modalDeleteBtn: 'Delete Staff',
    toastStaffAdded: 'New staff member added.',
    toastStaffUpdated: 'Staff details and rate updated.',
    toastStaffDeleted: 'Staff record removed.',
  },
};

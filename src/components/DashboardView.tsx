import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  TrendingUp,
} from 'lucide-react';
import type { Language, StaffMember, StaffStatus } from '../types';
import type { Translations } from '../i18n';
import {
  calculateStaffTotals,
  formatHours,
  formatRM,
  getInitials,
} from '../utils/ot';

interface DashboardViewProps {
  staffList: StaffMember[];
  lang: Language;
  t: Translations;
  onStartCalculate: (staffId?: string) => void;
  onViewSlip: (staffId: string) => void;
}

const AVATAR_TONE_CLASSES: Record<StaffMember['avatarTone'], string> = {
  blue: 'bg-[#dbe1ff] text-[#004ac6]',
  green: 'bg-[#6cf8bb]/40 text-[#00714d]',
  amber: 'bg-[#ffdbcd] text-[#7d2d00]',
  neutral: 'bg-[#e6e8ea] text-[#434655]',
};

export function DashboardView({
  staffList,
  lang,
  t,
  onStartCalculate,
  onViewSlip,
}: DashboardViewProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | StaffStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRows, setShowAllRows] = useState(false);

  const metrics = useMemo(() => {
    let totalBudget = 0;
    let totalHours = 0;
    let completedCount = 0;

    for (const staff of staffList) {
      const totals = calculateStaffTotals(staff);
      totalBudget += totals.totalAmount;
      totalHours += totals.totalHours;
      if (staff.status === 'completed') {
        completedCount += 1;
      }
    }

    const avgHours = staffList.length > 0 ? totalHours / staffList.length : 0;
    const progressPct =
      staffList.length > 0
        ? Math.round((completedCount / staffList.length) * 100)
        : 0;

    return {
      totalBudget,
      totalHours,
      completedCount,
      totalStaff: staffList.length,
      avgHours,
      progressPct,
    };
  }, [staffList]);

  const filteredStaff = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return staffList.filter((staff) => {
      const matchesStatus =
        statusFilter === 'all' || staff.status === statusFilter;
      const matchesQuery =
        !q ||
        staff.name.toLowerCase().includes(q) ||
        staff.role.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [staffList, statusFilter, searchQuery]);

  const isFiltering = statusFilter !== 'all' || searchQuery.trim().length > 0;
  const visibleStaff =
    showAllRows || isFiltering ? filteredStaff : filteredStaff.slice(0, 6);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6">
      {/* Page Header: Month Title & Primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[#434655] text-[12px] leading-[16px] font-medium mb-1">
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.periodLabel}</span>
          </div>
          <h1 className="font-display text-[22px] sm:text-[24px] leading-[30px] sm:leading-[32px] font-semibold tracking-[-0.01em] text-[#191c1e]">
            {t.periodName}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onStartCalculate()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2563eb] hover:bg-[#004ac6] text-white text-[14px] leading-[20px] font-medium px-4 py-2.5 rounded-lg transition-colors duration-150 card-shadow whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
          >
            <Plus className="w-4.5 h-4.5" aria-hidden="true" />
            <span>{t.ctaCalculateOt.replace(/^\+\s*/, '')}</span>
          </button>
        </div>
      </div>

      {/* 3 Summary KPI Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Card 1: Total OT Budget */}
        <div className="bg-white border border-[#c3c6d7]/60 rounded-xl p-4 sm:p-6 card-shadow flex items-start justify-between gap-3">
          <div className="space-y-1.5 sm:space-y-2 min-w-0">
            <p className="text-[13px] sm:text-[14px] leading-[20px] font-medium text-[#434655]">
              {t.kpiBudget}
            </p>
            <p className="font-display text-[22px] sm:text-[24px] leading-[30px] sm:leading-[32px] font-semibold tracking-[-0.01em] text-[#191c1e] tabular-nums">
              {formatRM(metrics.totalBudget)}
            </p>
            <p className="text-[12px] leading-[18px] text-[#006c49] flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.kpiBudgetSub}</span>
            </p>
          </div>
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#dbe1ff] flex items-center justify-center text-[#004ac6] shrink-0">
            <Banknote className="w-5 h-5 sm:w-5.5 sm:h-5.5" aria-hidden="true" />
          </div>
        </div>

        {/* Card 2: Total OT Hours */}
        <div className="bg-white border border-[#c3c6d7]/60 rounded-xl p-4 sm:p-6 card-shadow flex items-start justify-between gap-3">
          <div className="space-y-1.5 sm:space-y-2 min-w-0">
            <p className="text-[13px] sm:text-[14px] leading-[20px] font-medium text-[#434655]">
              {t.kpiHours}
            </p>
            <p className="font-display text-[22px] sm:text-[24px] leading-[30px] sm:leading-[32px] font-semibold tracking-[-0.01em] text-[#191c1e] tabular-nums">
              {formatHours(metrics.totalHours, lang)}
            </p>
            <p className="text-[12px] leading-[18px] text-[#434655] tabular-nums">
              {t.kpiHoursAvgPrefix} {metrics.avgHours.toFixed(1)} {t.kpiHoursAvgSuffix}
            </p>
          </div>
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#f2f4f6] flex items-center justify-center text-[#434655] shrink-0">
            <Clock className="w-5 h-5 sm:w-5.5 sm:h-5.5" aria-hidden="true" />
          </div>
        </div>

        {/* Card 3: Staff Completed */}
        <div className="bg-white border border-[#c3c6d7]/60 rounded-xl p-4 sm:p-6 card-shadow flex items-start justify-between gap-3">
          <div className="space-y-1.5 sm:space-y-2 min-w-0 flex-1">
            <p className="text-[13px] sm:text-[14px] leading-[20px] font-medium text-[#434655]">
              {t.kpiStaffDone}
            </p>
            <p className="font-display text-[22px] sm:text-[24px] leading-[30px] sm:leading-[32px] font-semibold tracking-[-0.01em] text-[#191c1e] tabular-nums">
              {metrics.completedCount} / {metrics.totalStaff}
            </p>
            <div className="w-full max-w-[144px] h-1.5 bg-[#f2f4f6] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#006c49] rounded-full transition-all duration-300"
                style={{ width: `${metrics.progressPct}%` }}
              />
            </div>
          </div>
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#6cf8bb]/40 flex items-center justify-center text-[#006c49] shrink-0">
            <CheckCircle2 className="w-5 h-5 sm:w-5.5 sm:h-5.5" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Staff OT List / Table Card */}
      <section className="bg-white border border-[#c3c6d7]/60 rounded-xl card-shadow overflow-hidden">
        {/* Table Header Bar */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#c3c6d7]/60 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[16px] leading-[24px] font-semibold text-[#191c1e]">
              {t.tableTitle}
            </h2>
            <p className="text-[12px] leading-[18px] text-[#434655]">
              {t.tableSub}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Status Filter Segmented Bar */}
            <div
              role="group"
              aria-label="Status filter"
              className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto items-center bg-[#f2f4f6] border border-[#c3c6d7]/60 rounded-full p-0.5"
            >
              {(
                [
                  { id: 'all', label: t.filterAll },
                  { id: 'completed', label: t.filterCompleted },
                  { id: 'pending', label: t.filterPending },
                ] as const
              ).map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-2 sm:px-3 py-1.5 sm:py-1 rounded-full text-[12px] leading-[16px] whitespace-nowrap truncate transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-white text-[#004ac6] font-semibold shadow-sm'
                        : 'text-[#434655] hover:text-[#191c1e] font-medium'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-[#434655] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#c3c6d7] bg-[#f7f9fb] text-[#191c1e] text-[14px] leading-[20px] placeholder:text-[#434655] focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb] transition-all duration-150"
              />
            </div>
          </div>
        </div>

        {/* Mobile Card List (Zero Horizontal Scroll) */}
        <div className="md:hidden divide-y divide-[#c3c6d7]/50">
          {visibleStaff.length === 0 ? (
            <div className="px-4 py-10 text-center text-[14px] text-[#434655]">
              <p className="mb-3">{t.emptyDashboardSearch}</p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f2f4f6] text-[13px] font-medium text-[#191c1e] transition-colors cursor-pointer"
              >
                {t.filterAll}
              </button>
            </div>
          ) : (
            visibleStaff.map((staff) => {
              const { totalHours, totalAmount } = calculateStaffTotals(staff);
              const isDone = staff.status === 'completed';
              const toneClass = AVATAR_TONE_CLASSES[staff.avatarTone];

              return (
                <div key={staff.id} className="px-4 py-4 space-y-3">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div
                        className={`w-9 h-9 rounded-full ${toneClass} text-[12px] leading-[16px] font-semibold flex items-center justify-center shrink-0`}
                      >
                        {getInitials(staff.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] leading-[20px] font-semibold text-[#191c1e] break-words">
                          {staff.name}
                        </p>
                        <p className="text-[12px] leading-[18px] text-[#434655] truncate">
                          {staff.role}
                        </p>
                      </div>
                    </div>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] leading-[16px] font-semibold bg-[#6cf8bb]/40 text-[#00714d] shrink-0 whitespace-nowrap">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        <span>{t.statusCompleted}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] leading-[16px] font-semibold bg-[#f2f4f6] text-[#434655] shrink-0 whitespace-nowrap">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{t.statusPending}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pl-12">
                    <div className="min-w-0">
                      <p
                        className={`text-[15px] leading-[20px] font-semibold tabular-nums ${
                          isDone ? 'text-[#191c1e]' : 'text-[#434655]'
                        }`}
                      >
                        {formatRM(totalAmount)}
                      </p>
                      <p className="text-[12px] leading-[16px] text-[#434655] tabular-nums">
                        {formatHours(totalHours, lang)}
                      </p>
                    </div>

                    {isDone ? (
                      <button
                        type="button"
                        onClick={() => onViewSlip(staff.id)}
                        className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f2f4f6] text-[#191c1e] text-[12px] leading-[16px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.btnViewSlip}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onStartCalculate(staff.id)}
                        className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-[12px] leading-[16px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.btnCalculateOt}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table Container */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f2f4f6]/70 border-b border-[#c3c6d7]/60">
                <th className="px-6 py-3.5 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider">
                  {t.colStaffName}
                </th>
                <th className="px-6 py-3.5 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider">
                  {t.colRole}
                </th>
                <th className="px-6 py-3.5 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider text-right">
                  {t.colHours}
                </th>
                <th className="px-6 py-3.5 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider text-right">
                  {t.colAllowance}
                </th>
                <th className="px-6 py-3.5 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider">
                  {t.colStatus}
                </th>
                <th className="px-6 py-3.5 text-[12px] leading-[16px] font-medium text-[#434655] uppercase tracking-wider text-right">
                  {t.colAction}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c3c6d7]/50">
              {visibleStaff.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-[14px] text-[#434655]"
                  >
                    <p className="mb-3">{t.emptyDashboardSearch}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatusFilter('all');
                        setSearchQuery('');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f2f4f6] text-[13px] font-medium text-[#191c1e] transition-colors cursor-pointer"
                    >
                      {t.filterAll}
                    </button>
                  </td>
                </tr>
              ) : (
                visibleStaff.map((staff) => {
                  const { totalHours, totalAmount } = calculateStaffTotals(staff);
                  const isDone = staff.status === 'completed';
                  const toneClass = AVATAR_TONE_CLASSES[staff.avatarTone];

                  return (
                    <tr
                      key={staff.id}
                      className="hover:bg-[#f2f4f6]/50 transition-colors duration-150"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full ${toneClass} text-[12px] leading-[16px] font-semibold flex items-center justify-center shrink-0`}
                          >
                            {getInitials(staff.name)}
                          </div>
                          <span className="text-[14px] leading-[20px] font-medium text-[#191c1e] whitespace-nowrap">
                            {staff.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[14px] leading-[20px] text-[#434655] whitespace-nowrap">
                        {staff.role}
                      </td>
                      <td
                        className={`px-6 py-4 text-[14px] leading-[20px] text-right tabular-nums whitespace-nowrap ${
                          isDone ? 'text-[#191c1e]' : 'text-[#434655]'
                        }`}
                      >
                        {formatHours(totalHours, lang)}
                      </td>
                      <td
                        className={`px-6 py-4 text-[14px] leading-[20px] font-semibold text-right tabular-nums whitespace-nowrap ${
                          isDone ? 'text-[#191c1e]' : 'text-[#434655]'
                        }`}
                      >
                        {formatRM(totalAmount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isDone ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] leading-[16px] font-semibold bg-[#6cf8bb]/40 text-[#00714d]">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.statusCompleted}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] leading-[16px] font-semibold bg-[#f2f4f6] text-[#434655]">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.statusPending}</span>
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        {isDone ? (
                          <button
                            type="button"
                            onClick={() => onViewSlip(staff.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f2f4f6] text-[#191c1e] text-[12px] leading-[16px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {t.btnViewSlip}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onStartCalculate(staff.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-[12px] leading-[16px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {t.btnCalculateOt}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-[#c3c6d7]/60 bg-[#f2f4f6]/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-[12px] leading-[18px] text-[#434655] tabular-nums">
            {t.showingPrefix} {visibleStaff.length} {t.showingMiddle}{' '}
            {filteredStaff.length} {t.showingSuffix}
          </p>
          {filteredStaff.length > 6 && !isFiltering && (
            <button
              type="button"
              onClick={() => setShowAllRows((prev) => !prev)}
              className="text-[12px] leading-[16px] font-medium text-[#004ac6] hover:underline inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <span>{showAllRows ? t.viewSummaryStaff : t.viewAllStaff}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </main>
  );
}

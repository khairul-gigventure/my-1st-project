import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileDown,
  Pencil,
} from 'lucide-react';
import type { Language, StaffMember } from '../types';
import type { Translations } from '../i18n';
import {
  calculateSessionAmount,
  calculateStaffTotals,
  formatHours,
  formatRM,
  formatSessionDate,
  getMultiplier,
  sortSessionsByDate,
} from '../utils/ot';

interface SlipViewProps {
  staff: StaffMember;
  lang: Language;
  t: Translations;
  onBackToDashboard: () => void;
  onEditCalculation: (staffId: string) => void;
  onNotify: (message: string, tone?: 'info' | 'success') => void;
}

export function SlipView({
  staff,
  lang,
  t,
  onBackToDashboard,
  onEditCalculation,
  onNotify,
}: SlipViewProps) {
  const [copied, setCopied] = useState(false);

  const sortedSessions = sortSessionsByDate(staff.sessions);
  const { totalHours, totalAmount } = calculateStaffTotals(staff);
  const isDone = staff.status === 'completed';

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const fallbackCopyText = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleCopySummary = async () => {
    const summary = [
      `${t.slipTitlePrefix} — ${t.periodName}`,
      `${t.colStaffName}: ${staff.name}`,
      `${t.colRole}: ${staff.role}`,
      `${t.slipBaseRateLabel}: RM ${staff.hourlyRate.toFixed(2)} ${t.formPerHour}`,
      `${t.slipAccumulatedPrefix} ${formatHours(totalHours, lang)}`,
      `${t.slipTotalAllowanceLabel}: ${formatRM(totalAmount)}`,
      `${t.slipFooterRef} ${staff.referenceNo}`,
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        fallbackCopyText(summary);
      }
    } catch {
      fallbackCopyText(summary);
    }

    setCopied(true);
    onNotify(t.toastCopied, 'success');
  };

  const handleExportPdf = () => {
    onNotify(t.toastGeneratingPdf, 'info');
    window.setTimeout(() => {
      window.print();
    }, 250);
  };

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-10">
      {/* Top Action Bar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-6">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-white border border-[#c3c6d7] text-[14px] leading-[20px] font-medium text-[#191c1e] hover:bg-[#f2f4f6] transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.slipBackBtn}</span>
        </button>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg bg-white border border-[#c3c6d7] text-[13px] sm:text-[14px] leading-[20px] font-medium text-[#191c1e] hover:bg-[#f2f4f6] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#006c49] shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4 text-[#434655] shrink-0" aria-hidden="true" />
            )}
            <span className="truncate">{copied ? t.slipCopiedBtn : t.slipCopyBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => onEditCalculation(staff.id)}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg bg-white border border-[#c3c6d7] text-[13px] sm:text-[14px] leading-[20px] font-medium text-[#191c1e] hover:bg-[#f2f4f6] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <Pencil className="w-4 h-4 text-[#434655] shrink-0" aria-hidden="true" />
            <span className="truncate">{t.slipEditBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleExportPdf}
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-[#2563eb] text-white text-[14px] leading-[20px] font-medium hover:bg-[#004ac6] transition-colors duration-150 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.slipExportPdfBtn}</span>
          </button>
        </div>
      </div>

      {/* Official Slip Document Card */}
      <section className="slip-card bg-white rounded-xl border border-[#c3c6d7]/70 card-shadow overflow-hidden">
        {/* Document Header & Staff Info */}
        <div className="p-4 sm:p-8 border-b border-[#c3c6d7]/60">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              <p className="text-[11px] leading-[16px] font-semibold text-[#004ac6] uppercase tracking-wider mb-1.5">
                {t.slipOfficialKicker}
              </p>
              <h1 className="font-display text-[20px] sm:text-[24px] leading-[28px] sm:leading-[32px] font-semibold tracking-[-0.01em] text-[#191c1e]">
                {t.slipTitlePrefix} — {t.periodName}
              </h1>
            </div>

            {isDone ? (
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-md bg-[#6ffbbe]/50 text-[#005236] text-[12px] leading-[16px] font-semibold whitespace-nowrap shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.statusCompleted}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-md bg-[#f2f4f6] text-[#434655] text-[12px] leading-[16px] font-semibold whitespace-nowrap shrink-0">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.statusPending}</span>
              </span>
            )}
          </div>

          {/* 3-Column Staff Metadata Strip */}
          <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 p-4 rounded-xl bg-[#f2f4f6]/70 border border-[#c3c6d7]/50">
            <div className="min-w-0">
              <p className="text-[12px] leading-[16px] font-medium text-[#434655]">
                {t.colStaffName}
              </p>
              <p className="text-[15px] sm:text-[16px] leading-[22px] sm:leading-[24px] font-semibold text-[#191c1e] mt-0.5 break-words">
                {staff.name}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[12px] leading-[16px] font-medium text-[#434655]">
                {t.colRole}
              </p>
              <p className="text-[15px] sm:text-[16px] leading-[22px] sm:leading-[24px] font-semibold text-[#191c1e] mt-0.5 break-words">
                {staff.role}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[12px] leading-[16px] font-medium text-[#434655]">
                {t.slipBaseRateLabel}
              </p>
              <p className="text-[15px] sm:text-[16px] leading-[22px] sm:leading-[24px] font-semibold text-[#191c1e] mt-0.5 tabular-nums">
                RM {staff.hourlyRate.toFixed(2)} {t.formPerHour}
              </p>
            </div>
          </div>
        </div>

        {/* Sessions Breakdown & Total */}
        <div className="p-4 sm:p-8">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-[15px] sm:text-[16px] leading-[22px] sm:leading-[24px] font-semibold text-[#191c1e]">
              {t.slipBreakdownTitle}
            </h2>
            <span className="text-[12px] leading-[18px] text-[#434655] tabular-nums shrink-0">
              {sortedSessions.length} {t.slipSessionsCountSuffix}
            </span>
          </div>

          {/* Mobile Itemized List (Zero Horizontal Scroll) */}
          <div className="sm:hidden print:hidden rounded-xl border border-[#c3c6d7]/60 divide-y divide-[#c3c6d7]/50 overflow-hidden">
            {sortedSessions.length === 0 ? (
              <div className="py-8 px-4 text-center text-[14px] text-[#434655]">
                {t.slipEmptyTable}
              </div>
            ) : (
              sortedSessions.map((session) => {
                const multiplier = getMultiplier(session.dayType);
                const amount = calculateSessionAmount(
                  session.hours,
                  staff.hourlyRate,
                  session.dayType
                );
                const dayTypeLabel = t.dayTypes[session.dayType].slipLabel;

                return (
                  <div
                    key={session.id}
                    className="px-4 py-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-[14px] leading-[20px] font-medium text-[#191c1e]">
                        {formatSessionDate(session.date, lang, true)}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[12px] leading-[18px] text-[#434655]">
                        <span>{dayTypeLabel}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[11px] leading-[14px] font-semibold tabular-nums ${
                            session.dayType === 'public'
                              ? 'bg-[#ffdbcd] text-[#7d2d00]'
                              : session.dayType === 'rest'
                                ? 'bg-[#eceef0] text-[#434655]'
                                : 'bg-[#dbe1ff]/60 text-[#003ea8]'
                          }`}
                        >
                          {multiplier.toFixed(1)}x
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-[15px] leading-[20px] font-semibold text-[#191c1e] tabular-nums">
                        {formatRM(amount)}
                      </p>
                      <p className="text-[12px] leading-[18px] text-[#434655] tabular-nums">
                        {formatHours(session.hours, lang)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop & Print Table */}
          <div className="hidden sm:block print:block overflow-x-auto rounded-xl border border-[#c3c6d7]/60">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f2f4f6] border-b border-[#c3c6d7]/60">
                  <th className="py-3.5 px-4 text-[12px] leading-[16px] font-medium text-[#434655]">
                    {t.slipColDate}
                  </th>
                  <th className="py-3.5 px-4 text-[12px] leading-[16px] font-medium text-[#434655]">
                    {t.slipColDayRate}
                  </th>
                  <th className="py-3.5 px-4 text-[12px] leading-[16px] font-medium text-[#434655] text-right">
                    {t.slipColOtHours}
                  </th>
                  <th className="py-3.5 px-4 text-[12px] leading-[16px] font-medium text-[#434655] text-right">
                    {t.slipColAmount}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c3c6d7]/50">
                {sortedSessions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-8 px-4 text-center text-[14px] text-[#434655]"
                    >
                      {t.slipEmptyTable}
                    </td>
                  </tr>
                ) : (
                  sortedSessions.map((session) => {
                    const multiplier = getMultiplier(session.dayType);
                    const amount = calculateSessionAmount(
                      session.hours,
                      staff.hourlyRate,
                      session.dayType
                    );
                    const dayTypeLabel = t.dayTypes[session.dayType].slipLabel;

                    return (
                      <tr
                        key={session.id}
                        className="hover:bg-[#f2f4f6]/50 transition-colors duration-150"
                      >
                        <td className="py-4 px-4 text-[14px] leading-[20px] text-[#191c1e] whitespace-nowrap">
                          {formatSessionDate(session.date, lang, true)}
                        </td>
                        <td className="py-4 px-4 text-[14px] leading-[20px] text-[#434655]">
                          <span className="inline-flex items-center gap-1.5">
                            <span>{dayTypeLabel}</span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[11px] leading-[16px] font-semibold tabular-nums ${
                                session.dayType === 'public'
                                  ? 'bg-[#ffdbcd] text-[#7d2d00]'
                                  : session.dayType === 'rest'
                                    ? 'bg-[#eceef0] text-[#434655]'
                                    : 'bg-[#dbe1ff]/60 text-[#003ea8]'
                              }`}
                            >
                              {multiplier.toFixed(1)}x
                            </span>
                          </span>
                        </td>
                        <td className="py-4 px-4 text-[14px] leading-[20px] text-[#191c1e] text-right tabular-nums whitespace-nowrap">
                          {formatHours(session.hours, lang)}
                        </td>
                        <td className="py-4 px-4 text-[16px] leading-[24px] font-semibold text-[#191c1e] text-right tabular-nums whitespace-nowrap">
                          {formatRM(amount)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Highlighted Total Summary Banner */}
          <div className="mt-5 sm:mt-6 p-4 sm:p-6 rounded-xl bg-[#dbe1ff]/30 border border-[#b4c5ff] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              <p className="text-[12px] leading-[16px] font-medium text-[#003ea8] uppercase tracking-wider">
                {t.slipTotalAllowanceLabel}
              </p>
              <p className="text-[13px] sm:text-[14px] leading-[20px] text-[#434655] mt-1">
                {t.slipAccumulatedPrefix}{' '}
                <span className="font-semibold text-[#191c1e] tabular-nums">
                  {formatHours(totalHours, lang)}
                </span>{' '}
                ({t.slipBaseRateInlinePrefix} RM {staff.hourlyRate.toFixed(2)}{' '}
                {t.formPerHour})
              </p>
            </div>
            <div className="sm:text-right shrink-0">
              <p className="font-display text-[28px] sm:text-[36px] leading-[36px] sm:leading-[44px] font-bold tracking-[-0.02em] text-[#004ac6] tabular-nums whitespace-nowrap">
                {formatRM(totalAmount)}
              </p>
            </div>
          </div>
        </div>

        {/* Official Document Footer */}
        <div className="px-4 sm:px-8 py-4 bg-[#f2f4f6]/60 border-t border-[#c3c6d7]/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-[12px] leading-[18px] text-[#434655]">
            {t.slipFooterAuto}
          </p>
          <p className="font-mono text-[12px] leading-[18px] text-[#434655] tabular-nums">
            {t.slipFooterRef} {staff.referenceNo}
          </p>
        </div>
      </section>
    </main>
  );
}

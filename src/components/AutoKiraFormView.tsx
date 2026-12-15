import { useEffect, useMemo, useState } from 'react';
import {
  Banknote,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileEdit,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import type { DayType, Language, OvertimeSession, StaffMember } from '../types';
import type { Translations } from '../i18n';
import {
  calculateHoursFromRange,
  calculateSessionAmount,
  formatHours,
  formatRM,
  formatSessionDate,
  getMultiplier,
  sortSessionsByDate,
} from '../utils/ot';

interface AutoKiraFormViewProps {
  staffList: StaffMember[];
  initialStaffId: string;
  lang: Language;
  t: Translations;
  onBackToDashboard: () => void;
  onSaveStaffSessions: (staffId: string, sessions: OvertimeSession[]) => void;
  onViewSlip: (staffId: string) => void;
  onNotify: (message: string, tone?: 'info' | 'success') => void;
}

export function AutoKiraFormView({
  staffList,
  initialStaffId,
  lang,
  t,
  onBackToDashboard,
  onSaveStaffSessions,
  onViewSlip,
  onNotify,
}: AutoKiraFormViewProps) {
  const [selectedStaffId, setSelectedStaffId] = useState<string>(
    initialStaffId || staffList[0]?.id || ''
  );

  const selectedStaff = useMemo(
    () => staffList.find((s) => s.id === selectedStaffId) ?? staffList[0],
    [staffList, selectedStaffId]
  );

  const [sessions, setSessions] = useState<OvertimeSession[]>(() =>
    selectedStaff ? sortSessionsByDate(selectedStaff.sessions) : []
  );

  const [inputMode, setInputMode] = useState<'hours' | 'range'>('hours');
  const [dayType, setDayType] = useState<DayType>('weekday');
  const [otDate, setOtDate] = useState('2026-12-18');
  const [otHours, setOtHours] = useState('4.5');
  const [startTime, setStartTime] = useState('18:00');
  const [endTime, setEndTime] = useState('22:30');
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (selectedStaff) {
      setSessions(sortSessionsByDate(selectedStaff.sessions));
      setJustSaved(false);
    }
  }, [selectedStaffId]);

  const handleStaffChange = (newId: string) => {
    setSelectedStaffId(newId);
  };

  const rangeCalculatedHours = useMemo(
    () => calculateHoursFromRange(startTime, endTime),
    [startTime, endTime]
  );

  const totals = useMemo(() => {
    const rate = selectedStaff?.hourlyRate ?? 0;
    let totalHours = 0;
    let totalAmount = 0;
    for (const s of sessions) {
      totalHours += s.hours;
      totalAmount += calculateSessionAmount(s.hours, rate, s.dayType);
    }
    return {
      totalHours: Math.round(totalHours * 10) / 10,
      totalAmount: Math.round(totalAmount * 100) / 100,
    };
  }, [sessions, selectedStaff]);

  const handleAddSession = () => {
    const hours =
      inputMode === 'hours' ? parseFloat(otHours) || 0 : rangeCalculatedHours;

    if (hours <= 0 || hours > 24) {
      onNotify(t.toastInvalidHours, 'info');
      return;
    }

    const newSession: OvertimeSession = {
      id: `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: otDate || '2026-12-18',
      dayType,
      hours: Math.round(hours * 10) / 10,
      ...(inputMode === 'range' ? { startTime, endTime } : {}),
    };

    setSessions((prev) => sortSessionsByDate([...prev, newSession]));
    setJustSaved(false);
    onNotify(t.toastSessionAdded, 'info');
  };

  const handleRemoveSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    setJustSaved(false);
  };

  const handleSave = () => {
    if (!selectedStaff) return;
    if (sessions.length === 0) {
      onNotify(t.toastNeedSession, 'info');
      return;
    }
    onSaveStaffSessions(selectedStaff.id, sessions);
    setJustSaved(true);
    onNotify(t.toastSaved, 'success');
  };

  if (!selectedStaff) return null;

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
      {/* Page Header */}
      <div className="mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="min-w-0">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[#434655] text-[12px] leading-[16px] font-medium mb-1"
          >
            <button
              type="button"
              onClick={onBackToDashboard}
              className="hover:text-[#004ac6] transition-colors cursor-pointer"
            >
              {t.navDashboard}
            </button>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="text-[#004ac6] font-semibold">
              {t.formBreadcrumb}
            </span>
          </nav>
          <h1 className="font-display text-[22px] sm:text-[24px] leading-[30px] sm:leading-[32px] font-semibold tracking-[-0.01em] text-[#191c1e]">
            {t.formTitle}
          </h1>
          <p className="text-[13px] sm:text-[14px] leading-[20px] text-[#434655] mt-1">
            {t.formSubtitle}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-lg border border-[#c3c6d7]/60 self-start sm:self-auto shrink-0">
          <Calendar className="w-4.5 h-4.5 text-[#004ac6]" aria-hidden="true" />
          <span className="text-[13px] sm:text-[14px] leading-[20px] font-medium text-[#191c1e]">
            {t.formPeriodBadge}
          </span>
        </div>
      </div>

      {/* Two-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Left Column: Form Card */}
        <section className="lg:col-span-7 min-w-0 bg-white rounded-xl p-4 sm:p-6 border border-[#c3c6d7]/60 card-shadow">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 sm:mb-6 border-b border-[#c3c6d7]/50">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileEdit className="w-5 h-5 text-[#004ac6] shrink-0" aria-hidden="true" />
              <h2 className="font-display text-[17px] sm:text-[18px] leading-[24px] sm:leading-[26px] font-semibold text-[#191c1e]">
                {t.formCardTitle}
              </h2>
            </div>
            <span className="text-[11px] leading-[16px] font-semibold px-2.5 py-1 rounded-md bg-[#f2f4f6] text-[#434655] shrink-0">
              {t.formLegalBadge}
            </span>
          </div>

          <form
            className="space-y-5 sm:space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              handleAddSession();
            }}
          >
            {/* Staff Dropdown & Hourly Rate Badge */}
            <div>
              <label
                htmlFor="staff-select"
                className="block text-[14px] leading-[20px] font-medium text-[#191c1e] mb-2"
              >
                {t.formStaffLabel}
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
                <div className="relative flex-1 min-w-0">
                  <select
                    id="staff-select"
                    value={selectedStaff.id}
                    onChange={(e) => handleStaffChange(e.target.value)}
                    className="w-full min-w-0 h-10 pl-3 pr-8 rounded-lg border border-[#c3c6d7] bg-white text-[14px] leading-[20px] text-[#191c1e] truncate focus:outline-none focus:border-[#004ac6] focus:ring-2 focus:ring-[#004ac6]/20 transition-colors duration-150"
                  >
                    {staffList.map((staff) => (
                      <option key={staff.id} value={staff.id}>
                        {staff.name} — {staff.role}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3.5 py-2 rounded-lg bg-[#dbe1ff] text-[#003ea8] text-[14px] leading-[20px] font-medium whitespace-nowrap tabular-nums shrink-0 self-start sm:self-auto">
                  <Banknote className="w-4.5 h-4.5" aria-hidden="true" />
                  <span>
                    RM {selectedStaff.hourlyRate.toFixed(2)}
                    {t.formPerHour}
                  </span>
                </div>
              </div>
            </div>

            {/* Two-Mode Tab Switch */}
            <div>
              <span className="block text-[14px] leading-[20px] font-medium text-[#191c1e] mb-2">
                {t.formInputMethodLabel}
              </span>
              <div className="grid grid-cols-2 p-1 rounded-lg bg-[#f2f4f6] border border-[#c3c6d7]/50 gap-1">
                <button
                  type="button"
                  onClick={() => setInputMode('hours')}
                  className={`min-w-0 py-2 px-2 sm:px-3 rounded-md text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px] font-medium transition-all duration-150 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                    inputMode === 'hours'
                      ? 'bg-white text-[#004ac6] shadow-sm'
                      : 'text-[#434655] hover:text-[#191c1e]'
                  }`}
                >
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.formTabHours}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('range')}
                  className={`min-w-0 py-2 px-2 sm:px-3 rounded-md text-[12px] sm:text-[14px] leading-[18px] sm:leading-[20px] font-medium transition-all duration-150 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                    inputMode === 'range'
                      ? 'bg-white text-[#004ac6] shadow-sm'
                      : 'text-[#434655] hover:text-[#191c1e]'
                  }`}
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.formTabRange}</span>
                </button>
              </div>
            </div>

            {/* Day Type Selector */}
            <div>
              <span className="block text-[14px] leading-[20px] font-medium text-[#191c1e] mb-2">
                {t.formDayTypeLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {(
                  [
                    {
                      id: 'weekday' as const,
                      mult: '1.5x',
                      badgeClass: 'bg-[#dbe1ff] text-[#003ea8]',
                    },
                    {
                      id: 'rest' as const,
                      mult: '2.0x',
                      badgeClass: 'bg-[#eceef0] text-[#434655]',
                    },
                    {
                      id: 'public' as const,
                      mult: '3.0x',
                      badgeClass: 'bg-[#ffdbcd] text-[#7d2d00]',
                    },
                  ] as const
                ).map((item) => {
                  const selected = dayType === item.id;
                  const meta = t.dayTypes[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDayType(item.id)}
                      className={`text-left p-3 rounded-lg border transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#004ac6] bg-[#dbe1ff]/40'
                          : 'border-[#c3c6d7] bg-white hover:bg-[#f2f4f6]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] leading-[20px] font-medium text-[#191c1e]">
                          {meta.label}
                        </span>
                        <span
                          className={`text-[11px] leading-[16px] font-semibold px-2 py-0.5 rounded-md tabular-nums ${item.badgeClass}`}
                        >
                          {item.mult}
                        </span>
                      </div>
                      <p className="text-[12px] leading-[18px] text-[#434655] mt-1">
                        {meta.hint}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date & Hours Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="min-w-0">
                <label
                  htmlFor="ot-date"
                  className="block text-[14px] leading-[20px] font-medium text-[#191c1e] mb-2"
                >
                  {t.formDateLabel}
                </label>
                <input
                  id="ot-date"
                  type="date"
                  value={otDate}
                  onChange={(e) => setOtDate(e.target.value)}
                  className="w-full min-w-0 h-10 px-3 rounded-lg border border-[#c3c6d7] bg-white text-[14px] leading-[20px] text-[#191c1e] focus:outline-none focus:border-[#004ac6] focus:ring-2 focus:ring-[#004ac6]/20"
                />
              </div>

              {inputMode === 'hours' ? (
                <div className="min-w-0">
                  <label
                    htmlFor="ot-hours"
                    className="block text-[14px] leading-[20px] font-medium text-[#191c1e] mb-2"
                  >
                    {t.formHoursLabel}
                  </label>
                  <div className="relative">
                    <input
                      id="ot-hours"
                      type="number"
                      min="0.5"
                      max="24"
                      step="0.5"
                      value={otHours}
                      onChange={(e) => setOtHours(e.target.value)}
                      className="w-full min-w-0 h-10 pl-3.5 pr-14 rounded-lg border border-[#c3c6d7] bg-white text-[14px] leading-[20px] text-[#191c1e] tabular-nums focus:outline-none focus:border-[#004ac6] focus:ring-2 focus:ring-[#004ac6]/20"
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12px] leading-[16px] font-medium text-[#434655]">
                      {lang === 'BM' ? 'jam' : 'hrs'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 min-w-0">
                  <div className="min-w-0">
                    <label
                      htmlFor="ot-start"
                      className="block text-[14px] leading-[20px] font-medium text-[#191c1e] mb-2"
                    >
                      {t.formStartLabel}
                    </label>
                    <input
                      id="ot-start"
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full min-w-0 h-10 px-2 rounded-lg border border-[#c3c6d7] bg-white text-[14px] leading-[20px] text-[#191c1e] tabular-nums focus:outline-none focus:border-[#004ac6] focus:ring-2 focus:ring-[#004ac6]/20"
                    />
                  </div>
                  <div className="min-w-0">
                    <label
                      htmlFor="ot-end"
                      className="block text-[14px] leading-[20px] font-medium text-[#191c1e] mb-2"
                    >
                      {t.formEndLabel}
                    </label>
                    <input
                      id="ot-end"
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full min-w-0 h-10 px-2 rounded-lg border border-[#c3c6d7] bg-white text-[14px] leading-[20px] text-[#191c1e] tabular-nums focus:outline-none focus:border-[#004ac6] focus:ring-2 focus:ring-[#004ac6]/20"
                    />
                  </div>
                </div>
              )}
            </div>

            {inputMode === 'range' && (
              <p className="text-[12px] leading-[18px] text-[#434655] tabular-nums">
                {t.formHoursLabel}:{' '}
                <strong className="text-[#191c1e]">
                  {formatHours(rangeCalculatedHours, lang)}
                </strong>
              </p>
            )}

            {/* Add Session Button */}
            <div className="pt-1">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f2f4f6] text-[#191c1e] text-[14px] leading-[20px] font-medium transition-colors duration-150 cursor-pointer"
              >
                <PlusCircle className="w-4.5 h-4.5 text-[#004ac6]" aria-hidden="true" />
                <span>{t.formAddSessionBtn.replace(/^\+\s*/, '')}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Right Column: Live Preview Summary Card */}
        <aside className="lg:col-span-5 min-w-0 bg-white rounded-xl p-4 sm:p-6 border border-[#c3c6d7]/60 card-shadow lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#c3c6d7]/50">
            <div className="min-w-0">
              <h2 className="font-display text-[17px] sm:text-[18px] leading-[24px] sm:leading-[26px] font-semibold text-[#191c1e]">
                {t.formPreviewTitle}
              </h2>
              <p className="text-[12px] leading-[18px] text-[#434655]">
                {t.formPreviewSub}
              </p>
            </div>
            <span className="text-[11px] leading-[16px] font-semibold px-2.5 py-1 rounded-md bg-[#6cf8bb]/50 text-[#00714d] shrink-0">
              {t.formPreviewLive}
            </span>
          </div>

          {/* Added Sessions List */}
          <div className="space-y-3 mb-6 max-h-[360px] overflow-y-auto pr-0.5">
            {sessions.length === 0 ? (
              <div className="p-5 sm:p-6 rounded-lg border border-dashed border-[#c3c6d7] bg-[#f7f9fb] text-center text-[13px] leading-[18px] text-[#434655]">
                {t.formEmptySessions}
              </div>
            ) : (
              sessions.map((session) => {
                const multiplier = getMultiplier(session.dayType);
                const subtotal = calculateSessionAmount(
                  session.hours,
                  selectedStaff.hourlyRate,
                  session.dayType
                );
                const dayLabel = t.dayTypes[session.dayType].label;

                return (
                  <div
                    key={session.id}
                    className="p-3.5 rounded-lg border border-[#c3c6d7]/60 bg-white hover:bg-[#f2f4f6]/50 transition-colors duration-150"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="text-[14px] leading-[20px] font-medium text-[#191c1e]">
                            {formatSessionDate(session.date, lang)}
                          </span>
                          <span className="text-[11px] leading-[16px] font-semibold px-2 py-0.5 rounded-md bg-[#eceef0] text-[#434655]">
                            {dayLabel} {multiplier.toFixed(1)}x
                          </span>
                        </div>
                        <p className="text-[12px] leading-[18px] text-[#434655] mt-1 tabular-nums break-words">
                          {formatHours(session.hours, lang)} × RM{' '}
                          {selectedStaff.hourlyRate.toFixed(2)} ×{' '}
                          {multiplier.toFixed(1)}x ={' '}
                          <strong className="text-[#191c1e]">
                            {formatRM(subtotal)}
                          </strong>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSession(session.id)}
                        title={t.formDeleteSession}
                        aria-label={t.formDeleteSession}
                        className="text-[#434655] hover:text-[#ba1a1a] p-1.5 rounded-md transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4.5 h-4.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Grand Total Box */}
          <div className="p-4 rounded-xl bg-[#f2f4f6] border border-[#c3c6d7]/50 mb-5 sm:mb-6">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[13px] sm:text-[14px] leading-[20px] font-medium text-[#434655]">
                {t.formGrandTotalLabel}
              </span>
              <span className="text-[12px] leading-[16px] font-medium text-[#434655] tabular-nums shrink-0">
                {formatHours(totals.totalHours, lang)}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[12px] leading-[18px] text-[#434655]">
                {t.formGrandTotalSub}
              </span>
              <span className="font-display text-[26px] sm:text-[34px] leading-[34px] sm:leading-[40px] font-bold tracking-[-0.02em] text-[#004ac6] tabular-nums whitespace-nowrap">
                {formatRM(totals.totalAmount)}
              </span>
            </div>
          </div>

          {/* Primary Action Button */}
          <button
            type="button"
            onClick={handleSave}
            className="w-full py-3 px-5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-[14px] leading-[20px] font-medium flex items-center justify-center gap-2 transition-colors duration-150 shadow-sm cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.formSaveBtn}</span>
          </button>

          {/* Inline Save Confirmation + Quick View Slip */}
          {justSaved && (
            <div className="mt-4 p-3.5 rounded-lg bg-[#6cf8bb]/40 border border-[#006c49]/30 text-[#00714d] text-[12px] leading-[18px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
                <span>{t.toastSaved}</span>
              </div>
              <button
                type="button"
                onClick={() => onViewSlip(selectedStaff.id)}
                className="font-semibold underline hover:text-[#005236] whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                {t.formViewSlipAfterSave}
              </button>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
